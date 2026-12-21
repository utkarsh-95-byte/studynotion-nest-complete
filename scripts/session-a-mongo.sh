#!/usr/bin/env bash
set -euo pipefail
umask 077

name=studynotion-session-a-mongo
volume=studynotion-session-a-data
state="$HOME/.local/share/studynotion-session-a"
port=27028
image=${STUDYNOTION_MONGO_IMAGE:-mongo:8.0@sha256:409c6c0c62512e19f2b24460e17d5114ed147d555ef4b782d72c902cb816c81c}
label=org.studynotion.session-a
install -d -m 700 "$state"

owned() {
  local field=.Labels
  if [[ "$1" = container ]]; then field=.Config.Labels; fi
  [[ $(docker "$1" inspect "$2" --format "{{index $field \"org.studynotion.session-a\"}}" 2>/dev/null || true) = true ]]
}

start() {
  if docker container inspect "$name" >/dev/null 2>&1; then
    owned container "$name" || { echo "Container name is in use" >&2; exit 1; }
    docker start "$name" >/dev/null
  else
    if docker volume inspect "$volume" >/dev/null 2>&1; then
      owned volume "$volume" || { echo "Volume name is in use" >&2; exit 1; }
    fi
    for mount in "$state" /; do
      [[ $(df -Pk "$mount" | awk 'NR==2 {print $4}') -ge 8388608 ]] || {
        echo "At least 8 GiB free is needed before lab setup" >&2; exit 1;
      }
    done
    [[ -s "$state/keyfile" ]] || openssl rand -base64 48 > "$state/keyfile"
    for account in admin studynotion_dev studynotion_test; do
      [[ -s "$state/$account" ]] || openssl rand -hex 32 > "$state/$account"
    done

    docker volume create --label "$label=true" "$volume" >/dev/null
    docker run -d --name "$name" --label "$label=true" --memory=768m --cpus=1.5 \
      --network host -v "$volume:/data/db" -v "$state:/lab:ro" \
      --entrypoint bash "$image" -ec 'install -o mongodb -g mongodb -m 400 /lab/keyfile /tmp/studynotion-key; exec docker-entrypoint.sh mongod --bind_ip 127.0.0.1 --port 27028 --replSet studynotion --keyFile /tmp/studynotion-key --wiredTigerCacheSizeGB 0.25' >/dev/null
  fi

  for attempt in {1..30}; do
    if docker exec "$name" mongosh --quiet --port "$port" --eval 'db.adminCommand({ ping: 1 }).ok' >/dev/null 2>&1; then
      break
    fi
    [[ $attempt -lt 30 ]] || { echo 'MongoDB did not respond' >&2; exit 1; }
    sleep 1
  done

  docker exec -i "$name" mongosh --nodb --quiet --file /dev/stdin <<'JS'
const fs = require('node:fs');
const admin = new Mongo('mongodb://127.0.0.1:27028/?directConnection=true').getDB('admin');
const password = (name) => fs.readFileSync('/lab/' + name, 'utf8').trim();
let authenticated;
try { authenticated = admin.auth('labAdmin', password('admin')).ok === 1; }
catch (e) { if (e.code !== 18) throw e; }

if (!authenticated) {
  try {
    admin.runCommand({replSetInitiate: {_id: 'studynotion', members: [{_id: 0, host: 'localhost:27028'}]}});
  } catch (e) {
    if (e.codeName !== 'AlreadyInitialized') throw e;
  }
  for (let i = 0; !admin.hello().isWritablePrimary; i++) {
    if (i === 30) throw Error('Replica set did not elect a primary');
    sleep(1000);
  }
  admin.createUser({user: 'labAdmin', pwd: password('admin'), roles: ['root']});
  admin.auth('labAdmin', password('admin'));
}
for (let i = 0; !admin.hello().isWritablePrimary; i++) {
  if (i === 30) throw Error('Replica set did not elect a primary');
  sleep(1000);
}
for (const name of ['studynotion_dev', 'studynotion_test']) {
  const db = admin.getSiblingDB(name);
  if (!db.getUser(name)) db.createUser({user: name, pwd: password(name), roles: [{role: 'readWrite', db: name}]});
}
print('Isolated MongoDB replica set ready');
JS
}

backup_restore() {
  owned container "$name" || { echo "Session A container is unavailable" >&2; exit 1; }
  local source="studynotion_$1"
  local run_id
  run_id=$(date +%s%N)
  local destination="studynotion_restore_$run_id"
  local archive="/tmp/studynotion-$run_id.archive"
  docker exec -i "$name" bash -s -- "$source" "$destination" "$archive" <<'BACKUP'
set -euo pipefail
umask 077
config=$(mktemp)
trap 'rm -f "$config"' EXIT
printf 'uri: "mongodb://labAdmin:%s@localhost:27028/?directConnection=true&authSource=admin"\n' "$(cat /lab/admin)" > "$config"
mongodump --quiet --config "$config" --db "$1" --excludeCollection browser_sessions --archive="$3" --gzip
mongorestore --quiet --config "$config" --archive="$3" --gzip --nsFrom "$1.*" --nsTo "$2.*"
mongo_uri=$(sed -E 's/^uri: "(.*)"$/\1/' "$config")
mongosh "$mongo_uri" --quiet --eval '
const a = db.getSiblingDB("'"$1"'");
const b = db.getSiblingDB("'"$2"'");
const source = a.runCommand({dbHash: 1}).collections;
const restored = b.runCommand({dbHash: 1}).collections;
delete source.browser_sessions;
if (!source || !restored || Object.keys(source).length < 1 ||
    EJSON.stringify(source) !== EJSON.stringify(restored)) {
  throw Error("Restored BSON collection checksums differ");
}
for (const name of Object.keys(source)) {
  if (EJSON.stringify(a[name].getIndexes()) !== EJSON.stringify(b[name].getIndexes())) throw Error("Restored indexes differ");
}
print("MongoDB restore matched data and indexes across " + Object.keys(source).length + " collections");
'
BACKUP
  docker cp "$name:$archive" "$state/$source-$run_id.archive"
  chmod 600 "$state/$source-$run_id.archive"
  docker exec "$name" rm -f "$archive"
  echo "Backup stored in $state and restored to $destination"
}

case "${1:-}" in
  start) start ;;
  stop) owned container "$name" && docker stop "$name" ;;
  inspect) owned container "$name" && docker ps -a --filter "name=^/${name}$" && docker inspect "$name" --format '{{.Config.Image}} {{.HostConfig.NetworkMode}}' ;;
  backup-dev) backup_restore dev ;;
  backup-test) backup_restore test ;;
  *) echo "Usage: $0 {start|stop|inspect|backup-dev|backup-test}" >&2; exit 2 ;;
esac
