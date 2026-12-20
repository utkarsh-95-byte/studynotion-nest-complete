# AI persistence and background work

**Proposed · D1–D5.** [ADR-008](../../architecture/adr/008-ai-state.md), ADR-005/011/012/014, `FR-UA-002`, `FR-UA-011`, `FR-MP-012`, `FR-KI-015`, `FR-KI-016`, `FR-KI-019`, `NFR-006`, `NFR-012`, `NFR-021` and `NFR-KI-007`. Private single-host SQLite for AI state only. Nest owns orders, access, approvals, consent, release decisions and business recovery. No shared Mongo credentials or business write queue.

## Proposed schema v1

`ai-server/app/state/migrations/001_initial.sql`. UTC integer milliseconds, opaque text IDs, keyed tags for suppression and request comparison. Store only minimized, validated history and safe references on protected local storage. Bound JSON in application schemas, reject arbitrary serialized objects. Disable guest access at session end and purge guest rows. Enforce foreign keys on **every** connection.

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE schema_version(
  version INTEGER PRIMARY KEY, checksum TEXT NOT NULL, applied_ms INTEGER NOT NULL
) STRICT;
CREATE TABLE thread(
  id TEXT PRIMARY KEY, owner TEXT NOT NULL, guest_until_ms INTEGER,
  title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 100),
  version INTEGER NOT NULL CHECK(version>0), updated_ms INTEGER NOT NULL,
  deleted_ms INTEGER
) STRICT;
CREATE INDEX thread_list ON thread(owner,updated_ms DESC,id) WHERE deleted_ms IS NULL;

CREATE TABLE execution(
  id TEXT PRIMARY KEY, thread_id TEXT NOT NULL REFERENCES thread(id),
  correlation TEXT NOT NULL UNIQUE, purpose TEXT NOT NULL,
  class TEXT NOT NULL CHECK(class IN ('standard','complex')),
  state TEXT NOT NULL CHECK(state IN
    ('queued','running','waiting','interrupted','completed','failed','cancelled')),
  version INTEGER NOT NULL CHECK(version>0), last_seq INTEGER NOT NULL DEFAULT 0,
  wait_kind TEXT CHECK(wait_kind IN ('clarification','approval')), action_ref TEXT,
  budget_json TEXT NOT NULL CHECK(json_valid(budget_json)),
  cancel_ms INTEGER, created_ms INTEGER NOT NULL, updated_ms INTEGER NOT NULL,
  CHECK((state='waiting')=(wait_kind IS NOT NULL)), UNIQUE(thread_id,id)
) STRICT;
CREATE UNIQUE INDEX open_thread ON execution(thread_id)
  WHERE state IN ('queued','running','waiting','interrupted');
CREATE INDEX recovery ON execution(state,updated_ms);
CREATE TABLE command(
  owner TEXT NOT NULL, op TEXT NOT NULL, key TEXT NOT NULL,
  digest TEXT NOT NULL, target TEXT NOT NULL, outcome TEXT NOT NULL,
  created_ms INTEGER NOT NULL, PRIMARY KEY(owner,op,key)
) STRICT;
CREATE TABLE message(
  thread_id TEXT NOT NULL, ordinal INTEGER NOT NULL CHECK(ordinal>0),
  run TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('user','assistant')),
  body TEXT NOT NULL, lineage TEXT NOT NULL CHECK(json_valid(lineage)),
  PRIMARY KEY(thread_id,ordinal),
  FOREIGN KEY(thread_id,run) REFERENCES execution(thread_id,id)
) STRICT;
CREATE INDEX message_run ON message(run,ordinal);
CREATE TABLE feedback(
  run TEXT PRIMARY KEY REFERENCES execution(id),
  rating TEXT NOT NULL CHECK(rating IN ('up','down')), updated_ms INTEGER NOT NULL
) STRICT;
CREATE TABLE checkpoint(
  run TEXT NOT NULL REFERENCES execution(id), rev INTEGER NOT NULL CHECK(rev>0),
  format INTEGER NOT NULL, workflow TEXT NOT NULL, policy_rev INTEGER NOT NULL,
  data TEXT NOT NULL CHECK(json_valid(data)), created_ms INTEGER NOT NULL,
  PRIMARY KEY(run,rev)
) STRICT;
CREATE TABLE event(
  run TEXT NOT NULL REFERENCES execution(id), seq INTEGER NOT NULL CHECK(seq>0),
  kind TEXT NOT NULL, projection TEXT NOT NULL CHECK(json_valid(projection)),
  lineage TEXT NOT NULL CHECK(json_valid(lineage)), created_ms INTEGER NOT NULL,
  PRIMARY KEY(run,seq)
) STRICT;
CREATE UNIQUE INDEX one_terminal ON event(run)
  WHERE kind IN ('completed','failed','cancelled');

CREATE TABLE job(
  id TEXT PRIMARY KEY, kind TEXT NOT NULL, target_tag TEXT NOT NULL,
  assignment_ref TEXT, parent_job TEXT REFERENCES job(id),
  revision INTEGER NOT NULL, stage TEXT NOT NULL, dedupe TEXT NOT NULL UNIQUE,
  state TEXT NOT NULL CHECK(state IN
    ('queued','leased','retry','paused','reconcile','done','failed','cancelled')),
  heavy INTEGER NOT NULL CHECK(heavy IN (0,1)), due_ms INTEGER NOT NULL,
  attempt INTEGER NOT NULL DEFAULT 0 CHECK(attempt BETWEEN 0 AND 3),
  fence INTEGER NOT NULL DEFAULT 0, worker TEXT, until_ms INTEGER,
  cancel_ms INTEGER, active_ms INTEGER NOT NULL DEFAULT 0 CHECK(active_ms>=0),
  stage_ref TEXT, last_code TEXT, updated_ms INTEGER NOT NULL,
  CHECK((state='leased' AND worker IS NOT NULL AND until_ms IS NOT NULL)
     OR (state<>'leased' AND worker IS NULL AND until_ms IS NULL))
) STRICT;
CREATE INDEX due_work ON job(state,due_ms,id);
CREATE INDEX leases ON job(until_ms) WHERE state='leased';
CREATE INDEX job_source ON job(target_tag,revision);
CREATE UNIQUE INDEX one_heavy ON job(heavy) WHERE heavy=1 AND state='leased';

CREATE TABLE exclusion(
  seq INTEGER PRIMARY KEY, kind TEXT NOT NULL, target_tag TEXT NOT NULL,
  revision INTEGER NOT NULL, recorded_ms INTEGER NOT NULL, purge_ms INTEGER,
  UNIQUE(kind,target_tag,revision)
) STRICT;
CREATE TABLE sync_state(
  feed TEXT PRIMARY KEY, through_seq INTEGER NOT NULL, checked_ms INTEGER NOT NULL
) STRICT;
CREATE TABLE dependency(
  target_tag TEXT NOT NULL, revision INTEGER NOT NULL, artifact_kind TEXT NOT NULL,
  artifact_id TEXT NOT NULL, PRIMARY KEY(target_tag,revision,artifact_kind,artifact_id)
) STRICT;
CREATE INDEX artifact_sources ON dependency(artifact_kind,artifact_id);

CREATE TABLE quota_rule(
  pool TEXT NOT NULL, dimension TEXT NOT NULL, rule_rev INTEGER NOT NULL,
  window_ms INTEGER NOT NULL CHECK(window_ms>0), axis TEXT NOT NULL
    CHECK(axis IN ('fixed','rolling')), max_units INTEGER NOT NULL CHECK(max_units>0),
  reset_zone TEXT NOT NULL, valid_until_ms INTEGER NOT NULL,
  PRIMARY KEY(pool,dimension,rule_rev)
) STRICT;
CREATE TABLE reservation(
  id TEXT PRIMARY KEY, task TEXT NOT NULL, attempt_ref TEXT NOT NULL UNIQUE,
  bucket TEXT NOT NULL CHECK(bucket IN ('interactive','evaluation','ingestion','safety')),
  route_rev TEXT NOT NULL, state TEXT NOT NULL CHECK(state IN
    ('held','sent','settled','unknown','released')),
  held_ms INTEGER NOT NULL, send_by_ms INTEGER NOT NULL, sent_ms INTEGER,
  settled_ms INTEGER, usage_basis TEXT CHECK(usage_basis IN ('reported','estimated','unknown'))
) STRICT;
CREATE INDEX held_expiry ON reservation(state,send_by_ms);
CREATE TABLE quota_line(
  reservation_id TEXT NOT NULL REFERENCES reservation(id),
  pool TEXT NOT NULL, dimension TEXT NOT NULL, rule_rev INTEGER NOT NULL,
  reserved INTEGER NOT NULL CHECK(reserved>=0), actual INTEGER CHECK(actual>=0),
  counted_ms INTEGER NOT NULL, expires_ms INTEGER NOT NULL,
  PRIMARY KEY(reservation_id,pool,dimension),
  FOREIGN KEY(pool,dimension,rule_rev) REFERENCES quota_rule(pool,dimension,rule_rev)
) STRICT;
CREATE INDEX pool_window ON quota_line(pool,dimension,expires_ms,counted_ms);
```

## Writes and recovery

Propose SQLite STRICT and JSON support verified at startup, local persistent filesystem, WAL, synchronous FULL, one writer coordinator and short read snapshots. Protect DB, WAL, backups and keys with separate OS access and encrypted storage. No network share. Start with 200 ms busy timeout, one jittered retry on **known** contention within the remaining deadline and retry budget. Otherwise BUSY. On uncertain commit reopen and read by key. No locks through network, model, filesystem processing or human waits. Measure write queue, WAL growth and checkpoint latency. Pause admissions on sustained overload or disk risk.

```python
def accept(owner, command_key, digest, start, budget) -> Run: ...
def advance(run_id, expected_version, checkpoint, events, next_state) -> Run: ...
def claim(worker, now_ms) -> Lease | None: ...
def finish(job_id, worker, fence, revision, stage_result) -> bool: ...
def cancel(target, expected_version=None) -> State: ...
def reserve(task, attempt_ref, lines, send_by_ms) -> Reservation: ...
def apply_exclusions(expected_watermark, deltas) -> int: ...
```

- Use `BEGIN IMMEDIATE` for read-modify-write operations. Within one commit, resolve [command key](SERVICE_INTEGRATION_CONTRACTS.md), verify live owner, version and exclusions, allocate thread ordinal, persist input, execution, capacity and required holds, update thread version and append `accepted`. Replays project current authorized state, never a cached body. Thread owner is immutable. Enforce per-owner active limit by joining thread inside the serialized transaction. A guest owner is a unique session reference. Use stable sanitized titles and include messages in source suppression.
- `queued → running → waiting | interrupted | terminal`. Waiting or recoverable interruption returns to queued only under fresh validation. Allow cancellation or failure from any open state. Compare `id,version,state,cancel_ms IS NULL`, require one changed row. Increment version on state transitions and wait changes. Serialize event increments with `last_seq`, append contiguous rows and commit checkpoints and assistant history together at safe boundaries. No append after terminal. Keep partial output explicitly partial. Publish only committed projections. [Replay contract](STREAMING_PROTOCOL_DESIGN.md).
- Example checkpoint data `{"step":"await_input","completed":["read_0001"],"refs":["lesson_02"],"remainingMs":17400,"lastSeq":4}`. Require monotone revision, exact format/workflow compatibility, matching budget ledger, scope and source lineage. Never store hidden reasoning, full prompts, payment credentials or approval tokens. After crash mark unconfirmed active runs interrupted. Reload committed boundary, verify current Nest outcome, consent and exclusions, then resume once if safe. Unknown effect, incompatible format or missing evidence blocks automatic continuation.
- Cancellation writes the flag, version, terminal event and safe state atomically, clearing wait fields. A losing resume sees conflict. If resume won first, cancel reloads and fences the new open version. Workers check before every dispatch and commit. A previously committed terminal remains stable. Track outstanding remote consumption independently.

## Shared job lifecycle

`dedupe` identifies kind, target, revision and requested operation generation, with one row per bounded run. Stage identity `(job,stage,revision)` survives retry. Store only the opaque Nest assignment reference for submitted work. Require it for any operation beyond local housekeeping. A retry run links to `parent_job`. Admission checks current assignment, resource reserve and queue cap in the same serialized write. Keep ≤10 queued including retry and paused work, one heavy lease. Ack only after commit. For authorized cleanup denied a slot, retain suppression and a durable pending marker until admitted.

```sql
BEGIN IMMEDIATE;
UPDATE job SET state='leased', worker=:worker, until_ms=:now+15000,
  fence=fence+1, attempt=attempt+1, updated_ms=:now
WHERE id=(
  SELECT id FROM job AS j
  WHERE state IN ('queued','retry') AND due_ms<=:now AND cancel_ms IS NULL
    AND attempt<3 AND active_ms<7200000
    AND (heavy=0 OR NOT EXISTS
      (SELECT 1 FROM job WHERE heavy=1 AND state='leased'))
    AND NOT EXISTS (SELECT 1 FROM exclusion AS e
      WHERE e.target_tag=j.target_tag AND e.revision>=j.revision
        AND e.kind='source' AND j.kind<>'cleanup')
  ORDER BY due_ms,id LIMIT 1
) RETURNING id,stage,revision,fence,attempt,until_ms;
COMMIT;
```

Drain RETURNING before COMMIT. Empty result means idle. Changing clock or missed heartbeats require lease reconciliation. SQL prefilter alone grants no authority.

1. Reauthorize assignment, stage, revision and intended use with Nest before work. No user token in queue. Heartbeat ≤5 s, extend 15 s lease only if worker, fence, stage and revision still match, state is leased, expiry strictly future and no cancellation. Charge elapsed active time at heartbeat and release. Enforce ≤2 h active across stages, including conservatively charged crash intervals. Stop dispatch within 2 s of cancellation and acknowledge within 1 s. Recheck at shorter intervals than heartbeat.
2. Stage artifacts privately under job, stage and fence. Recheck authorization and commit result reference only with the heartbeat predicates and current exclusion check. Zero changes discards the stale result. On success clear lease and atomically advance to next queued stage with attempt reset or mark done. No stage grants publication. Any external owner must independently guard revision and idempotency at acceptance.
3. For a retryable failure clear the lease and set retry due at `now + max(Retry-After, jitter(0,min(60 s,2^attempt seconds)))`. Maximum three attempts per stage including first. Pause quota-blocked work without holding a worker. Do not spin or reset attempts on resume. Fail permanent input, quarantine unsafe content, stop on deadline. A reviewed operator retry creates a linked new bounded run with a distinct operation generation.
4. On cancellation increment fence, clear lease, cancel queued or leased work and signal child termination. On expiry or restart fence old workers and move uncertain work to reconcile. Confirm prior result, rights, quota and child exit before requeue. Ensure no overlapping heavy process even after lease loss. Make uncertain external outcomes visible and reconcile without redispatch. Cleanup is independently retryable and cannot reverse authoritative effects.

## Quota transactions

For [provider admission](LLM_PROVIDER_INTERFACE_DESIGN.md) keep one reservation per possible send, one line per applicable pool and dimension. Each line represents units, such as one request or worst-case tokens. Before run admission hold the bounded anticipated attempts. Increase only with fresh checks. Distinguish per-run counters from provider windows.

1. In one immediate transaction resolve the verified rules, existing attempt, current time and class limits. Sum unexpired lines across revisions by actual shared pool and dimension. Count held, sent and unknown at reserved upper bound, settled at reported actual, released at zero. Include uncertain charges beyond nominal expiry until proven outside the window. Reject the entire set on any failed dimension or threshold. Insert all holds or none.
2. For fixed windows compute reset by verified provider zone and schedule, for rolling windows use conservative latest charge time plus duration. Bound held validity by the earliest reset and task deadline. Revalidate all windows, active holds, parent budget and cancellation at dispatch. CAS held to sent with timestamp and refresh charge boundaries **before** I/O. A crash here is uncertain even if no bytes left the host.
3. Settle all lines once from authoritative usage in one transaction. Repeated identical settlement is a no-op. Conflicts or overage freeze the route for review and record the larger observed use. Estimates cannot release uncertain capacity. Release only provably unsent holds. On restart retain sent as unknown, reconcile via authorized evidence or verified latest possible charge plus complete window expiry. If unbounded, keep disabled. Never clear by rotating keys or restarting.

## Suppression, migrations and restore

Nest records the current denial and a durable monotonic exclusion feed. Match kind, scoped opaque tag and affected revisions. Link every derivative to its inputs via `dependency`. Actor-grant tags include the actor, shared source tags do not. Apply contiguous deltas, invalidate affected material and advance watermark in one commit. Ignore exact repeats, stop on gaps or conflicts. Fresh per-use Nest checks still govern. Forget blocks recall, replay and re-extraction. Disable prevents persistent use while retaining records. Delete thread hides messages and invalidates solely derived facts except independent explicit saves. No forgotten payload in markers.

Purge dependent rows and private artifacts under controlled cleanup, preserving necessary suppression and unresolved obligations. Target healthy active-copy cleanup ≤24 h and encrypted backup expiry ≤30 days. Keep tags through longest relevant backup/replay horizon. Report residual copies and external deletion separately.

Apply ordered checksum-pinned migrations offline with lock, verified encrypted pre-change backup and version check. Use transactional additive changes, validate integrity, foreign keys, counts and representative predicates before enabling writes. On incompatibility keep access closed, use a compatible build or tested forward repair. Take consistent daily online backups during operation including committed WAL via SQLite backup API. Restore isolated, apply independently current suppression, rights and quota evidence, reconcile external results, invalidate stale jobs, rebuild only eligible data and prove two-user isolation before reopening. Missing fresh evidence blocks affected paths. [Recovery tests](FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md) cover RPO ≤24 h and RTO ≤4 h.
