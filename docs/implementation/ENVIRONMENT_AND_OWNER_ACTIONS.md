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

Current read-only inventory, 2026-12-21. `node --version` returned 18.20.8, [root pin](../../.nvmrc) is 16.18.0, and a 20.9.0 directory is present under the local version manager. No compatible toolchain is proven. Nest 11 needs at least Node 20 per [audit](../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md). Root and Nest `node_modules` absent, none of the three application lockfiles tracked. The Windows `python` command resolved to a Store alias. Python elsewhere, isolation, Mongo topology, WSL runtime, browser trust and provider eligibility remain unverified.

Host inventory approximately 7.8 GiB RAM, eight logical CPUs and 30.9 GiB free on C at inspection. WSL file settings 3 GB, four processors, 2 GB swap. Verify effective limits. Before installs and each job require **≥5 GiB free per affected volume after peak commitments** including old/new generations, WAL, downloads, staging, backups and restore scratch. Full 15 GiB managed data plus 15 GB media would already violate that reserve here. Use one heavy job, scheduled [profiles](../architecture/DEPLOYMENT_AND_RESOURCE_PROFILES.md), and [stop rules](../design/integration/PERFORMANCE_AND_RESOURCE_VERIFICATION.md). Unknown space blocks allocation.

Credential containment and supported isolated execution precede the M01 browser slice. Source-only preparation can proceed within authorization. Python is required before M02 service execution. No AI key, payment account integration, full legacy migration, Docker, Redis, public hosting, external mail or Cloudinary is required for the synthetic lesson. Keep unrelated integrations disabled. If old media URLs still work, exclude those assets. If provider or hardware gates fail, keep approved local mocks or degraded paths labeled, record the missing evidence and seek review before dependent work.

## Setup at first use

Each row is a checklist item. Pin compatible versions and checksums in the relevant environment, verify license and zero incremental cost before download, deny hidden egress, measure disk and peak memory, then run the smoke test. Local rows require no hosted account. Credentials stay outside source, prompts, fixtures and logs.

| First use | Component and preparation | Compatibility, resource and smoke check |
| --- | --- | --- |
| M01 | React 18, Redux, React Scripts, Express comparison and Nest 11. Select supported Node/npm across [SPA](../../package.json), [Nest](../../nest-server/package.json) and [Express](../../server/package.json). Reconcile pin, ignore rules and each lock | Resolve in isolation, review install scripts and peers, reproduce clean installs. Build sequentially and run [checks](IMPLEMENTATION_VERIFICATION_PLAN.md). Verify JSX/TS import and test support before introducing TS |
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
