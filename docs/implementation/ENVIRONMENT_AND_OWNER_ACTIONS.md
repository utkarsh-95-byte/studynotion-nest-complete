# Staged setup and owner actions

One adult operating a personal local project, synthetic demonstration accounts and authorized fixtures only. ₹0 incremental cost. No deployment or paid fallback. Hosted generation can serve the local application. Provider and external service checks remain gated. See the [Session A lab](#session-a-local-lab) for local commands.

## Owner checklist

- [ ] **Now, outside the repository.** As Razorpay test-account administrator, review exposure and activity, revoke or rotate any active exposed key, preserve ownership of outstanding test orders and report only containment status and date. Never paste a value or try the committed one. Decide tracked cleanup scope and history/artifact disposition. Any rewrite requires its own authorization. See [remediation](../design/foundation/FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md#credential-remediation).
- [x] **Session A approval.** The owner authorized isolated setup, synthetic fixture use and tracked source cleanup on 2026-12-21. Provider-side Razorpay containment remains open before Session B payment verification.
- [ ] **Before each run or cutover.** Confirm local certificate trust and protected key storage where administrator access is required. Identify any actual routing, legacy clients or pending effects unknown to source. Review exceptions to parity and any change to the designed session policy before switching. No production access. The agent prepares fixtures, locks, local keys, snapshots, tests and reports within approved scope.
- [ ] **M02.** Authorize local Python setup. For a live Gemini test, verify the account and approve the exact synthetic/public use below. Inject a scoped credential outside Git only after eligibility. Repeat independently for Groq. Waiting for either account need not stop offline work.
- [ ] **M03–M05.** Approve one clip and one digital document per purpose, instructor, designated reviewer, allowed previews, review labels, model licenses and storage budget. Review anchors and relevance before scoring, graph provenance before consequential edges and any independent judge before use.
- [ ] **M06.** Designate one demo operator, approve versioned support policies, confirm own display-name field and reauthentication policy before edits. Review the proposed five-minute sensitive approval check. Approve synthetic-only Langfuse account and deletion proof before export.
- [ ] **M07–M08.** Review consent text, deletion/retention and restore evidence, rubrics, accepted answers and assistance policy. Supply or review blind labels. Synthetic students exercise consent and path acceptance directly. Project approval cannot replace a student's decision.
- [ ] **M09.** Separately authorize Razorpay test-mode calls after remediation, specify the test account and deliver fresh server and webhook secrets through protected configuration. Verify capture timestamps, replay/idempotency horizon, cancellation, refunds and checkout limits. Resolve discrepancies personally. Compensation requires separate action-specific approval and policy. No commercial refund policy is implied.
- [ ] **M10–M11.** Decide any named parity exceptions, review accessibility, recovery, full-suite evidence and remaining risks. Approve purpose-specific retention before affected release, including case, assessment and order records. No private export without explicit class/purpose authorization and verified rights. Review any proposed changed threshold separately. Confirm learning and authorize each next milestone independently. A new audience, real data or deployment requires fresh review.

## What blocks what

The 2026-12-21 Phase 5 planning inventory preceded dependency and lab setup. The system Node command then returned 18.20.8 and Windows Python resolved to a Store alias. The conventional lab now uses a portable Node 24.24.0 toolchain and three tracked locks. [Root pin](../../.nvmrc) · [Lab commands](#session-a-local-lab). Python and AI-provider qualification remain future work.

Host inventory approximately 7.8 GiB RAM, eight logical CPUs and 30.9 GiB free on C at inspection. WSL file settings 3 GB, four processors, 2 GB swap. Verify effective limits. Before installs and each job require **≥5 GiB free per affected volume after peak commitments** including old/new generations, WAL, downloads, staging, backups and restore scratch. Full 15 GiB managed data plus 15 GB media would already violate that reserve here. Use one heavy job, scheduled [profiles](../architecture/DEPLOYMENT_AND_RESOURCE_PROFILES.md), and [stop rules](../design/integration/PERFORMANCE_AND_RESOURCE_VERIFICATION.md). Unknown space blocks allocation.

Credential containment and supported isolated execution precede the M01 browser slice. Source-only preparation can proceed within authorization. Python is required before M02 service execution. No AI key, payment account integration, full legacy migration, Docker, Redis, public hosting, external mail or Cloudinary is required for the synthetic lesson. Keep unrelated integrations disabled. If old media URLs still work, exclude those assets. If provider or hardware gates fail, keep approved local mocks or degraded paths labeled, record the missing evidence and seek review before dependent work.

## Setup at first use

Each row is a checklist item. Pin compatible versions and checksums in the relevant environment, verify license and zero incremental cost before download, deny hidden egress, measure disk and peak memory, then run the smoke test. Local rows require no hosted account. Credentials stay outside source, prompts, fixtures and logs.

| First use | Component and preparation | Compatibility, resource and smoke check |
| --- | --- | --- |
| M01 | React 18, Redux, Vite, Express comparison and Nest 11. Use the pinned Node/npm across [SPA](../../package.json), [Nest](../../nest-server/package.json) and [Express](../../server/package.json) | Resolve in isolation, review install scripts and peers, reproduce clean installs and run the [checks](IMPLEMENTATION_VERIFICATION_PLAN.md). |
| M01 | Local Mongo, isolated access credentials, local TLS, separate synthetic signing and backup keys. Private clip on disk | Check Mongoose collection names and indexes, seed two copies and restore. Test HTTPS seek without outbound requests. Require transaction-capable topology before first atomic writer transfer, including M03 and M06 writes and M09 ledgers |
| M02 | Python virtual environment, FastAPI/ASGI, Pydantic, test runner, protected local service certificates and separate suppression key | Pin a supported interpreter and dependency lock, verify clean imports and v1 fixtures. One process, readiness positive, untrusted peer denied |
| M02 | SQLite through selected Python runtime on private local volume | Check library version, foreign keys, WAL, transactional migrations and FTS5 availability. Reopen checkpoint after interruption. Measure WAL growth. Use FTS5 for BM25 at M04 |
| M02 | Gemini API Flash-Lite then Flash candidates. Owner project and restricted server credential only after approval | Mock first, pin allowed capability combinations and quotas. One authorized public question, inspect structured output, usage, timeout and disable switch |
| M02 | Groq GPT-OSS 20B secondary candidate, independent account and key | Same fixture with separate entitlement, model revision and context limits. Compare quality, latency and residual usage. No automatic reroute |
| M03 | FFmpeg and whisper.cpp CPU binaries and authorized English weights. Check builds, codecs, licenses and hashes | Decode bounded clip offline, inspect timestamps and cancellation. Measure temporary audio, peak RAM and real-time factor. No simultaneous heavy graph job |
| M03 | Local BGE-small-en-v1.5 artifact, tokenizer and compatible CPU runtime | Pin prefix, pooling, dimension, normalization and distance. Encode two chunks offline, reject NaN or wrong space, measure batch fit. M04 compares Gemini Embeddings only after separate approval in its own generation |
| M04 | Qdrant local client and persistent single-owner path, SQLite FTS5. MiniLM trial only after baseline | Stage two authorized points, reopen and compare to exact search and scoped BM25. Refuse concurrent owner. Reserve shadow and compaction space |
| M04 | RAGAS pinned to metric classes, local fixtures. Any remote judge requires independent approval and credentials | Check hand-scored supported/unsupported samples, score readback and disabled judge. Budget judge and embedding tokens separately. Full applicable real scoring still required |
| M05 | Neo4j Community, compatible JVM and driver, private local credentials and read-only query identity | Verify version pair, license, heap and page cache. Execute fixed two-hop Cypher on demand and compare SQLite adjacency at the same revision |
| M06 | Agno pinned to Python environment, explicit function steps, telemetry and hidden retry/storage disabled | Check offline call count, dependency bounds and restart after wait with one SQLite authority. Stop for ADR review if another engine is needed |
| M06 | Langfuse SDK and conditional synthetic-only Hobby project with scoped server keys. Local redacted spans from M02 | Verify compatible ingestion, score linkage, readback, masking, deletion, bounded queue and collector loss. No assumed free entitlement or compulsory local stack |
| M07 | Mem0 OSS, explicit local embedder and private isolated store. Inspect defaults before enabling | Block network, verify no implicit provider, test two learners, correction, deletion and restart. Measure store and embedding latency together |
| M09 | Razorpay test-only SDK and checkout, separate test webhook verification material, authorized callback test route | Use simulator first, verify mode and cost controls, then approved test order, raw event, independent capture lookup, duplicate, partial refund and status recovery. No deployment implied |

## Live permit record

Use the [model port](../design/foundation/LLM_PROVIDER_INTERFACE_DESIGN.md), [privacy controls](../design/integration/AI_SECURITY_AND_THREAT_MODEL.md) and [trace qualification](../design/integration/OBSERVABILITY_TECHNICAL_DESIGN.md). Record reviewer, date, expiry, provider/project, revision, SDK, task, combinations, permitted data and destinations. Verify actual age/client eligibility, region, terms, licensing, privacy, training use, retention/deletion, quotas, reset windows, hard free limit, disabled billing and no trial conversion or auto-upgrade. Unknown or changed facts close the route. Apply separately to judges, optional classifiers, embeddings and tracing. No boot probes.

Reserve requests and tokens across all children and retries. Interactive/evaluation/ingestion/safety shares 65/15/10/10%. Pause nonessential experiments at 80% used plus reserved, reject new unreserved calls at 90%. Honor reset and retry instructions. Preserve unknown usage. Never rotate accounts to evade limits. Local profile and actual qualification evidence are independent.

## Session A local lab

Use Windows PowerShell from the repository root. The application uses Vite 8.4.5. The installed Node 24 LTS toolchain is user-local and does not change the default Node version for other projects.

```powershell
$nodeDir = Join-Path $env:LOCALAPPDATA 'StudyNotion/toolchain/node-v24.24.0-win-x64'
$env:Path = "$nodeDir;$env:Path"
node -v
npm.cmd -v
npm.cmd ci --ignore-scripts
npm.cmd --prefix nest-server ci --ignore-scripts
npm.cmd --prefix server ci --ignore-scripts
$repoWsl = (Get-Location).Path.Replace('C:\','/mnt/c/').Replace('\','/')
wsl.exe -d Debian --exec bash "$repoWsl/scripts/session-a-mongo.sh" start
wsl.exe -d Debian --exec bash "$repoWsl/scripts/session-a-mongo.sh" inspect
```

Keep a WSL terminal open while the lab runs, for example with `wsl.exe -d Debian --exec docker wait studynotion-session-a-mongo`. MongoDB 8.0.40 is image-digest pinned, with replica set `studynotion`, persistent volume `studynotion-session-a-data` and authenticated loopback port `27028`. Database usernames match `studynotion_dev` and `studynotion_test`. The generated credentials and replica-set key file live under `~/.local/share/studynotion-session-a` in Debian. If Windows cannot reach the WSL listener, start `node scripts/session-a-mongo-relay.cjs` in a second PowerShell window. The relay binds Windows loopback and connects only to the named lab container.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/session-a-config.ps1 -Database dev
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/session-a-config.ps1 -Database test
$clip = "$repoWsl/.studynotion-local/media/e4f44912-009a-4e34-ae9d-b36f65d4fe26.mp4"
wsl.exe -d Debian --exec ffmpeg -hide_banner -loglevel error -n -f lavfi -i testsrc2=size=640x360:rate=24 -t 12 -vcodec libx264 -threads 2 -pix_fmt yuv420p -preset veryfast -movflags +faststart "$clip"
$env:REACT_APP_SESSION_A = 'true'
npm.cmd run build
npm.cmd --prefix nest-server run build
node --env-file=.studynotion-local/.env.dev nest-server/test/session-a-fixtures.cjs
node --env-file=.studynotion-local/.env.test nest-server/test/session-a-fixtures.cjs
node --env-file=.studynotion-local/.env.dev nest-server/dist/main.js
```

Development uses `https://localhost:5443`. Substitute `.env.test` to serve tests at `https://localhost:5444`. The certificate is generated locally. For a terminal health check, run `curl.exe --cacert .studynotion-local/localhost.pem https://localhost:5443/api/v1/health`. The enrolled fixture email is `enrolled@example.test`. The generated fixture password is stored under `SESSION_A_FIXTURE_PASSWORD` in the corresponding ignored environment file. Enter it locally and keep it out of logs or messages.


Open the development profile in a dedicated Edge window using the generated certificate pin. This does not require administrator access or a certificate-store change.

```powershell
$pin = node --env-file=.studynotion-local/.env.dev -e "const c=require('node:crypto'); const cert=new c.X509Certificate(require('node:fs').readFileSync(process.env.SESSION_A_TLS_CERT)); console.log(c.createHash('sha256').update(cert.publicKey.export({type:'spki',format:'der'})).digest('base64'))"
$edge = Join-Path ${env:ProgramFiles(x86)} 'Microsoft/Edge/Application/msedge.exe'
$edgeProfile = Join-Path (Get-Location) '.studynotion-local/edge-dev'
& $edge "--user-data-dir=$edgeProfile" "--ignore-certificate-errors-spki-list=$pin" 'https://localhost:5443'
```

With the test server running, execute `node --env-file=.studynotion-local/.env.test --test nest-server/test/session-a.test.cjs`. The Edge test uses a certificate pin and a user-local Playwright package.

```powershell
$browserTools = Join-Path $env:LOCALAPPDATA 'StudyNotion/browser-test'
npm.cmd install --prefix $browserTools --ignore-scripts --save-exact playwright-core@1.60.0
$env:SESSION_A_PLAYWRIGHT = Join-Path $browserTools 'node_modules/playwright-core'
npm.cmd test
```

Stop Nest and the optional relay with Ctrl+C. Stop MongoDB with `wsl.exe -d Debian --exec bash "$repoWsl/scripts/session-a-mongo.sh" stop`. Stop the application before backing up or resetting fixtures. `backup-dev` and `backup-test` dump application data and restore into a new timestamped database with matching BSON checksums and indexes. They exclude browser sessions. Archive files remain under the Debian lab directory. Keep the private fixture separately or regenerate it using the FFmpeg command above.

With the test ingress running, compare the Express published read on the development copy using `node --env-file=.studynotion-local/.env.dev nest-server/test/session-a-parity.cjs`. To reset **test fixtures only**, run `node --env-file=.studynotion-local/.env.test nest-server/test/session-a-fixtures.cjs --reset-fixtures`. The script replaces only its tagged rows and fails for conflicting IDs. To reverse the local read cutover, stop the HTTPS ingress and verify the route is closed, leave MongoDB intact, restart the verified profile, and repeat the allowed and denied requests. Legacy cutover requires a secure, independently verified predecessor.

## Conventional environment checklist

Checked the ignored lab files for presence without reading values into logs. Both `.studynotion-local/.env.dev` and `.studynotion-local/.env.test` contain the required lab settings below. Root `.env`, `server/.env` and `nest-server/.env` are absent from this checkout. An existing ignored file takes precedence over a template and should be preserved. Use Node 24.24.0 and npm 11.21.3.

| Exact setting | Consumer and file | Status and timing | Where it comes from |
| --- | --- | --- | --- |
| `REACT_APP_SESSION_A` | Vite, PowerShell for the build or root `.env.local` | Set to `true` for the conventional HTTPS application. Build-scoped. | Local setting. Square with the Nest profile below. |
| `STUDYNOTION_PROFILE` | Nest, `.studynotion-local/.env.dev` and `.studynotion-local/.env.test` | Configured as the lab profile. Required now. | The local config script sets it to `session-a`. |
| `SESSION_A_ORIGIN` | Nest, test and browser scripts, same two lab files | Configured. Required now. | Generated locally. Dev uses `https://localhost:5443`, test uses `https://localhost:5444`. |
| `SESSION_A_MONGO_URI` | Nest, fixtures and parity runner, same two lab files | Configured. Required now. | Local WSL lab account per database, loopback port 27028 and replica set `studynotion`. No hosted account. |
| `JWT_SECRET` | Nest lab, same two lab files. Legacy Express and Nest use their own ignored `server/.env` and `nest-server/.env` | Configured for the lab. Required now for browser sessions. | Generated per lab file by the local script. At least 32 bytes. |
| `SESSION_A_TLS_KEY`, `SESSION_A_TLS_CERT` | Nest HTTPS and TLS clients, same two lab files | Configured. Required now. | Generated locally under `.studynotion-local/localhost.key` and `.studynotion-local/localhost.pem`. |
| `SESSION_A_MEDIA_DIR`, `SESSION_A_CLIENT_DIR` | Nest HTTPS, same two lab files | Configured. Required now. | Generated absolute paths to `.studynotion-local/media` and `build`. Keep media outside the static build. |
| `SESSION_A_FIXTURE_PASSWORD` | Fixture seeding and tests, same two lab files | Configured. Required for the synthetic login fixtures. | Generated locally. |
| `SESSION_A_PLAYWRIGHT` | Edge test, PowerShell process environment | Supplied during the verified run. Required only for browser tests. | Local playwright-core path in the lab instructions. |
| `SESSION_B_SUPPORT_OPERATOR_ID` | Nest SupportService, same two lab files | Unset. Optional, with queued cases as the default. | Obtain the ID of an approved synthetic Admin from the same lab database. Set per database and restart. The service also checks that the active account has the Admin role. |
| `STUDYNOTION_MONGO_IMAGE` | WSL Mongo script, Debian shell environment | Default image digest in `scripts/session-a-mongo.sh` used by the existing lab. Optional override for an independently tested replacement. | Local script default. |
| `MONGODB_URI`, `MONGODB_URL` | Legacy Nest `nest-server/.env`, legacy Express `server/.env` | Unset in these files. Required only for legacy execution. | Use a separate isolated Mongo database. The conventional lab names are reserved by both startup paths. Both accept `MONGODB_URI`. Express accepts its prior `MONGODB_URL` alias and rejects conflicting values. |
| `CLIENT_ORIGIN`, `PORT` | Legacy Express `server/.env`, legacy Nest `nest-server/.env` | Unset in these files. Legacy defaults are client port 3000, Express 4000 and Nest 5000. | Local settings. The isolated profile takes all ingress settings from `SESSION_A_ORIGIN`. |
| `REACT_APP_BASE_URL`, `REACT_APP_SOCKET_URL` | Legacy React build, root `.env.local` or build shell | Unset in the verified build. Later legacy REST or socket comparison only. | Point at an authorized isolated backend with matching origin. |
| `RAZORPAY_ENABLED`, `RAZORPAY_KEY`, `RAZORPAY_SECRET` | Legacy Express `server/.env`, legacy Nest `nest-server/.env`. Lab files set `RAZORPAY_ENABLED=false` | Lab adapters disabled. Legacy credentials absent from the checkout config. Required only after test-provider containment and new owner authorization. | Fresh test-mode values from the owner. Sandbox checkout in the conventional app needs neither key. |
| `REACT_APP_RAZORPAY_TEST_KEY` | Legacy Vite build, root `.env.local` | Unset in the verified build. Later test-provider UI only. | Public test Key ID matching the authorized backend account. Vite embeds this value in the client. |
| `RAZORPAY_WEBHOOK_SECRET` | Proposed future Nest webhook adapter, ignored backend environment | No current reader. Set only after separate authorization for an actual test webhook. | Configure a distinct webhook signing value and store it server-side. |
| `CLOUD_NAME`, `API_KEY`, `API_SECRET`, `FOLDER_NAME` | Cloudinary integrations in legacy Express `server/.env` and Nest `nest-server/.env` | Unset in these files. Later authorized upload comparison only. | Owner provisions a separate test product environment. The folder name is a local test convention. |
| `MAIL_HOST`, `MAIL_USER`, `MAIL_PASS` | Legacy mailer, `server/.env` and `nest-server/.env` | Unset in these files. Later authorized SMTP only. | Owner or approved development SMTP service supplies endpoint and credential. |
| `REDIS_URL` | Legacy Nest CacheService, `nest-server/.env` | Dormant. CacheModule is excluded from the legacy AppModule and the lab. | Optional future loopback Redis connection. `nest-server/docker-compose.yml` is unused and should be reviewed for loopback deployment before enabling. |

PowerShell uses normal `PATH`, `LOCALAPPDATA` and `ProgramFiles(x86)` to find Node, OpenSSL, the local Playwright install and Edge. WSL uses its own user directory for generated Mongo keys and archives. The relay and current Docker lab bind the dedicated loopback port. No provider credential belongs in any `REACT_APP_*` setting.

### Owner setup when an external integration is separately authorized

1. **Razorpay test mode.** Sign into the account that owns the affected test integration. Review activity and revoke or rotate the exposed key if it remains active. Record the date and containment status. In the dashboard's Test Mode, create scoped test credentials. Store the Key ID and Key Secret in the authorized backend's ignored file, and put only the test Key ID in the legacy client setting if that client is explicitly included. A future raw webhook adapter needs its own independently generated signing secret and a separately authorized URL. First run the local signature and simulator tests. Enable a live test only after account, mode, event binding, independent capture lookup and disablement are ready. The approved pilot remains test mode with synthetic records.
2. **Cloudinary.** Sign into an authorized account and select a dedicated test product environment. Copy its cloud name and create an API key in that environment's API keys settings. Save the Key and Secret in only the backend under test and choose a synthetic fixture folder. Verify configuration presence and SDK loading without uploading. Require explicit approval for any future external upload or former asset disablement.
3. **SMTP.** Select a development SMTP inbox or an approved mailbox and retrieve its documented SMTP host and sender login. Generate a dedicated SMTP credential or app password where supported, then store it in the backend file under test. First confirm that the current mail transport supports the provider's required port and TLS policy. Verify rendering with an in-process transport. External delivery requires separate approval.
4. **Mongo and TLS.** Use the lab generator for the two local databases and development certificate. A managed Mongo credential is unnecessary for the conventional application. Verify the lab connection with `scripts/session-a-mongo.sh inspect`, the HTTPS health probe and the transaction suite. Protect the ignored TLS and JWT material. The generator preserves existing local files.
5. **AI later.** A future M02 private Python environment may use proposed names `GEMINI_API_KEY` and later `GROQ_API_KEY` under a future ignored service config. No variable is consumed today. After M02 authorization and the documented eligibility and zero-cost review, create a scoped key in the approved provider project, store it in the server-side secret location, and qualify only the approved synthetic/public capability. Apply the same independent permit process before any hosted embedding, judge or tracing secret.
