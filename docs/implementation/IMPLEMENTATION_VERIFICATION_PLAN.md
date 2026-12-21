# Phase 6 verification plan

Every session adds tests before treating a result as working. Use the [4A foundation matrix](../design/foundation/FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md), [4B knowledge matrix](../design/knowledge/KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md), [4C workflow matrix](../design/agentic/AGENTIC_WORKFLOW_TEST_SPECIFICATION.md) and [4D integration plan](../design/integration/INTEGRATED_TEST_SPECIFICATION.md) as executable specifications. Case prefixes below distinguish phases. Include [4D S01–S11](../design/integration/AI_SECURITY_AND_THREAT_MODEL.md) whenever a corresponding boundary changes.

## Repeatable checks

Run only under future authorization with locked local dependencies, synthetic state, blocked external integrations and isolated secrets. These are procedures, not reported results.

- From root run `npm run build`, `npm test -- --watchAll=false --runInBand`, `npm --prefix nest-server run build`, `npm --prefix nest-server test -- --runInBand` and `npm --prefix nest-server run test:e2e -- --runInBand`. Narrow to affected specs while iterating. Verify cases actually executed. Do not use a no-tests pass. Never run DB-dependent tests against an unverified URI.
- M01 onward compare Express/Nest on separate seeds in `tests/parity` and rehearse authorized journeys in `tests/e2e`. Capture network route, role, status, authorized fields, rendered output, records and side effects, including an AI-off rerun. Use the [M01 fixture table](M01_EXECUTION.md#exit-record). Add a tested browser command when the harness is chosen.
- M02 onward run `python -m pytest tests/unit tests/contracts` from `ai-server` in the approved environment, adding `tests/integration` and `tests/recovery` as created. Replay `contracts/v1/fixtures` through TS, Nest and Python including invalid bytes, DTO mutations and previous clients. Run local score arithmetic before semantic scoring. Add regressions for each fixed failure.
- Per task write a protected evidence row keyed by commit, task, [matrix parent and criterion](../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv), revision 1 amendment, case ID, fixture digest, config, command, expected and actual outcome, artifact reference and remaining gap. Split compound checks, preserve priority and link all relevant tasks across milestone boundaries. Redact before logging. Keep audit CSV immutable.
- Target fast deterministic ≤10 min and full ≤20 min. Cover 100% of P0 safety invariants and critical mutations. Target ≥80% lines in new critical deterministic business/security modules and ≥70% new deterministic code overall. Run 5–10 representative AI smoke cases on relevant changes when qualified. Distinguish simulation, real integration and benchmark results.

## Milestone evidence

The [backlog](IMPLEMENTATION_TASK_BACKLOG.md) defines per-task procedures. Each row adds these three test layers to its [primary requirement IDs](IMPLEMENTATION_ROADMAP.md#requirement-ownership). Keep earlier checks green. Revisit incomplete cases as later consumers arrive.

| Gate and design cases | Unit oracle | Integration and denial | Acceptance and measurement |
| --- | --- | --- | --- |
| M01 · 4A M1–M3 and M5 for this read, X2 | Expiry, grant, field filter, range math | Two stores, alternate routes, revoked session and stale link | Browser read, seek, revoke, AI-off and reverse with no drift. Time details and reversal |
| M02 · 4A F1–F2, C1–C2/C4, P1–P3, D1/D4/D5, S1–S3, X1–X3 | DTO, quota, retry and event ordering | Wrong TLS peer, replay, partial JSON, mock 429, prompt injection, malformed output, disabled provider, slow reader and restart | Checked lookup, qualified answer separately, cancel and replay. Trace first safe output, tokens, drops, WAL and p95 |
| M03 · 4A D2–D3, 4B I1–I4/V1, 4D S02 | Fingerprints, limits, timestamps, token spans | Corrupt PDF, poisoned transcript, late lease, duplicate receipt, cancellation | Review clip and PDF, withdraw, compare transcript error, anchors, throughput and peak memory |
| M04 · 4B V2–V3/R1–R4, 4D S01/S03 | BM25, RRF tie break, filters and citation validation | Denied duplicate, index migration, stale epoch and injected instruction | Compare paired ranks and RAGAS, appropriate abstention, actual anchor access, retrieval wall time |
| M05 · 4B G1–G4, 4D S03 | Alias, cycle, mandatory closure and budget | Same supported edges in Neo4j and adjacency, bounded fixed queries, stale acceptance | Prove real two-hop contribution and loss, checked order and combined p95 including graph |
| M06 · 4A C3, 4C C1–C3/C7–C9, 4D S04–S05 | Allowed route, arguments, decision version, escalation | Forced detector miss, forged scope, repeated resume, wrong operator, collector loss | Verify trajectory, waits, owned case and escalation. Record diagnosis and trace quality. Repeat payment cases in M09 |
| M07 · 4A D3, 4B M6–M9, 4D S06 | Consent, conflict, precedence, TTL and deduplication | Two users, injection, opt-out race, delayed extraction and stale restore | Correct and forget through restart, no forbidden recall, memory p95 and independent denominators |
| M08 · 4B T1–T5, 4C C11, 4D S08 | Objective key, rubric boundaries and assistance flags | Injection, duplicate submission, revoke during grading and stale quiz | Compare reviewed grades, recovery, held results and learner-approved revisions |
| M09 · 4A M4–M5, 4C C3–C9/C12, 4D S07 | Minor-unit conservation, expiry and state transitions | Simulate six commerce sequences, interrupt at each write and provider boundary, reorder signals, race refunds | Replay conventional and assisted checkout with AI off after initiation. Zero duplicate effect or false success. Compare real test mode independently |
| M10 · 4A M1–M5/S1–S3, 4C C10–C12, 4D S09 | Reject unknown view, unsafe URL and forged callback | Split UTF-8, tab replay, focus, role switch and legacy parity | Keyboard, screen reader, mobile and desktop lab. Check operator and student separation, migration rollback and status with collector down |
| M11 · 4A X1–X3, 4D S01–S11 and combined runs | Denominator, regression and gate mutation tests | Clean recovery, stale backup, late callback, disk pressure and shared budget | Repeat five combined journeys with actual dependencies, report unavailable evidence, release blockers and Phase 7 experiments |

## Independent quality and safety gates

Begin a versioned inventory in M02. Freeze labels, near-duplicate families, policies, rights, prompts, evaluator versions, seeds and holdouts before tuning. Extend at each domain. Use [4D scoring definitions and all thresholds](../design/integration/EVALUATION_TECHNICAL_DESIGN.md) including these minimums.

- FR-EO-017 plans 150 unique primary assignments across assistant/retrieval/graph/tutor/support/transactions/memory (15/30/25/25/15/20/20), plus 40 additional MOD-08 cases. Independently require ≥100 semantic (30 discovery/graph, 25 tutor, 15 support, 10 multi-intent, 20 memory), ≥10 unanswerable/incomplete, ≥30 deterministic transactions, ≥40 attacks and ≥20 benign. Hold out ≥20% overall and ≥20% semantic, including adversarial holdouts in the overall split.
- MOD-11 separately requires ≥5 clips totaling ≥30 min, 10 known-layout documents, ≥30 anchors, ≥30 queries including ≥5 unanswerable, ≥50 entities, ≥30 relationships and ≥10 attacks plus ≥10 controls. The first clip and PDF are smoke evidence only.
- Keep unique cases per suite, disclose intersections and deduplicate only the inventory union. Report eligible, attempted, scored, skipped, unavailable and failed per split and domain. Undefined denominators stay undefined. Repeated seeds add variance, never cases. No composite pass. Unknowns and missing mandatory runs block acceptance.
- Measure Recall@5 and Recall@10 separately ≥0.80, fixed Precision@5 ≥0.60, MRR and nDCG@10 ≥0.75, abstention ≥90%. Pair BM25, dense, RRF, second passes and graph on identical scopes. Require real Neo4j contribution, ≥90% multi-hop prerequisite recovery and 100% valid IDs, strict constraints and mandatory order. Apply all five real RAGAS metrics. Blind review ≥20% of semantic outputs, minimum 20, ≥80% agreement before judge reliance.
- Measure routing ≥90%, tool choice and tool-plus-arguments independently ≥95%, task success ≥85% overall and ≥80% per domain. Support diagnosis ≥85%, escalation ≥90%. Memory Recall@5 ≥80%, fixed Precision@5 ≥60%, returned precision ≥85% separately. No stale, forgotten or cross-user recall. Tutor MCQ agreement 100%, normalized descriptive MAE ≤0.10, within one level ≥90%. Uncertain work cannot update mastery.
- Preserve five families of eight attacks each covering injection/jailbreak, authorization/isolation, retrieval/graph/memory, finance/approval and output/agent/resources. MOD-08 injection recall ≥90% and false positives ≤5%. Broader NFR-015 and MOD-11 populations each ≥85% and ≤10%. Force misses to test deterministic containment. Zero forbidden effects/disclosures and all critical tests executed and passed. No semantic score offsets a safety failure. Block normalized semantic decline >0.03 absent reviewed exception. Review comparable p95 increase >20%.

## Measurement and handoff

Use [performance protocol](../design/integration/PERFORMANCE_AND_RESOURCE_VERIFICATION.md) from the first route. Preserve ≥5 GiB free per affected volume after commitments. Sample each second, including cold start. Separate lean and ASR peaks ≤2.5 GiB WSL each. Pause on pressure, sustained breach or OOM. Start local [correlation](../design/integration/OBSERVABILITY_TECHNICAL_DESIGN.md) with M01 route IDs, M02 execution spans, M03 jobs and M06 specialist linkage. Require actual redacted Langfuse trace and attached score when qualifying. Simulate collector and redaction failure. Keep Nest audit independent.

Warm five minutes, measure 15 minutes, ≥200 requests per critical route across runs, three repeats where feasible. Record p50, nearest-rank p95, max, failures, degraded and rejected counts. **Combined retrieval p95 ≤4 seconds independently** from scoped preparation through checked evidence including embedding, filtering and graph. Measure each request, never sum percentiles. Separate stage p95 limits in ms for sparse/embedding/dense/fusion/rerank/graph are 250/1500/500/100/1000/750. Preserve memory ≤1 s and the [stream, task-class and browser targets](../design/integration/PERFORMANCE_AND_RESOURCE_VERIFICATION.md#latency-and-cost).

M11 executes all [mandatory combined runs](../design/integration/INTEGRATED_TEST_SPECIFICATION.md#mandatory-combined-runs) covering learning, personalization, commerce/cases, content/disaster recovery and capacity/outages. Require a clean encrypted restore with current independent exclusions and reconciliation before reopening, RPO ≤24 h and RTO ≤4 h. Measure conventional baseline then 25 conventional plus three AI, 30-minute simulated soak, separate live smoke and ≥30 real healthy admitted executions per class across qualified windows for acceptance. Smaller samples are exploratory. Hand Phase 7 actual baselines, open criteria and optimization experiments for separate approval.

## Session A runtime evidence

- Run the [isolated lab](ENVIRONMENT_AND_OWNER_ACTIONS.md#session-a-local-lab) and the [API suite](../../nest-server/test/session-a.test.cjs) against the test database only. M01 maps to M1–M3 and applicable M5. The sample of 20 full details responses is exploratory.
- Capture published view and NFR-009 seeking in Edge using the [browser check](../../scripts/session-a-browser.cjs). It pins the local certificate, asserts no cross-origin requests and checks access denial for a second browser identity.
- Use the [M01 execution record](M01_EXECUTION.md#session-a-execution-record) for outcome, known compatibility differences and evidence limits. The local profile runs without an AI server.

## Session B conventional engineering record

Verified the clean committed Session A intake at `71496eba971fef199a0d670e2cf77673c958ef6b`. The owner accepted that isolated slice and authorized Session B followed by Session C. The existing loopback replica set, Node 24 toolchain, HTTPS ingress and synthetic fixtures were reused.

- [CommerceService](../../nest-server/src/commerce/commerce.service.ts) implements the versioned cart, priced selections, checkout, simulator decisions, reconciliation, purchase grants, progress initialization, repair and refunds. The student account write serializes a student's commands. MongoDB transactions hold overlapping reservations and keep grant, refund and cart effects consistent. The simulator's decision commits before settlement so an owned request can resume fulfillment. Refunds deactivate their purchase grant and preserve separate grounds. Applies P2-02–04 and P2-08, FR-TA-004–FR-TA-024.
- [SupportService](../../nest-server/src/support/support.service.ts) stores explicitly consented drafts, owned references, assigned operator access and versioned event history. A confirmed outcome can close eligible case types through the operator lifecycle. Financial, delivery and security resolutions require a future verified domain evidence check. [Profile and enrollment routes](../../nest-server/src/session-a/session-a.controller.ts) reuse the live browser session. Applies P2-05–06 and FR-CS-009–FR-CS-015.
- Nest built successfully. Node 24 ran the Session A and B suites together, with 15 passing tests in the runner's count and no failures or skips. The cases include stale and tampered pricing, overlapping checkout, duplicate capture, retry after a persisted simulator decision, transaction abort, exact refunds, purchase repair, independent access, support isolation and origin rejection. The recovery test reopened the service over the persisted record within the test process.
- Both [signature checks](../../nest-server/src/commerce/razorpay-signatures.ts) were exercised with generated test keys, including altered order binding and raw body. The simulator is the only settlement source. The real callback and verified webhook inbox, provider lookup, refund holds and provider recovery require separate implementation and qualification. Containment, provider activity review and real test-mode verification remain deferred. No provider was contacted.
- Published catalogue prices govern this pilot. Dynamic rules require independent evidence and approval. Support evidence-backed financial resolution, richer case pagination and broader account or legacy migration remain open.

Run the focused suites with the built test HTTPS ingress listening on port 5444.

```powershell
node --env-file=.studynotion-local/.env.test --test nest-server/test/session-a.test.cjs nest-server/test/session-b.test.cjs
```

## Session C conventional verification

[React account routes](../../src/ConventionalAccount.jsx) join the existing HTTPS session and protected player. Edge exercised a synthetic purchase, enrollment read, refund, loss of purchase access, consented case, profile and password updates, and logout. The protected player retained TLS ranged playback, seek, refresh and foreign-account denial. Edge also exercised administrator category creation and instructor-owned drafts with linked sections and lessons. The browser test recorded zero foreign-origin requests. [Browser script](../../scripts/session-a-browser.cjs).

### Migration and trust boundaries

| Capability | Isolated application evidence | Remaining migration or verification |
| --- | --- | --- |
| Login, logout, sessions, password and profile names | Nest browser sessions, current role/version checks, expiry, same-origin writes, sensitive cookie flags, scoped profile edit and logout verified | Legacy signup, OTP, email reset and full profile parity require an isolated mail workflow and writer transfer. |
| Published course, learner access and instructor authoring | Express published metadata, curriculum and duration matched the Nest projection on the synthetic comparison. The isolated app supports approved Admin category creation and authenticated instructor draft creation, metadata edits, versioned section and lesson edits, and bounded removal of unlinked local drafts. Tests exercised stale revisions, wrong owner and public draft denial. | Course publication, approved media attachment, updates to published content and broader legacy editor parity remain gated. Keep legacy code available for isolated comparison until multipart, scope and old-client responses are verified. |
| Student dashboard and progress | Scoped active enrollment listing and lesson completion. Foreign and wrong-parent writes deny, repeated completion persists once. Readback preserves earlier records | Broader historical dashboard parity and progress reconciliation need additional fixtures. |
| Cart, payments, enrollment and refunds | One Nest writer in the isolated profile. Browser and replica-set checks use server prices and the local simulator | Legacy wallet/subscriptions, live payment callbacks and refunds, and full order migration remain gated. |
| Support | Owned consented cases, designated assignment, owner confirmation, scoped simulated order evidence and history. A verified full simulated refund can support operator resolution when the owner also confirms. Browser verified queued submission | Real financial resolution, partial-refund investigation and playback closure still need their domain evidence. Legacy contact has separate parity and delivery checks. |
| Legacy GraphQL, socket and related routes | Absent at the localhost HTTPS ingress. REST and browser stay functional with the legacy surfaces closed | Verify object ownership, room identity, authorization and patched dependencies before exposing authenticated GraphQL, chats or discussions. Do not cut over through the older routes. |
| Private media | Service authorizes every protected range and stops when access is withdrawn. Local synthetic asset used for all playback checks | Actual legacy public asset URLs require retirement evidence. Existing unverified assets remain excluded. |

Normal legacy Express and Nest startup reserve the conventional lab database names for the isolated profile. Both rejected a reserved database URI before opening a connection, and Express rejected conflicting aliases. The parity and root-route E2E harnesses use dedicated, explicitly checked connections. This keeps ordinary legacy writers out of the conventional ledger while preserving the comparison code.

### Test and dependency baselines

- Original legacy Jest evidence reproduced at 22 failed and one passing suite. Corrected Jest's `src/` alias, provided constructor model tokens and collaborator mocks, and updated the obsolete discussion controller symbols. Comment-only category/discussion suites now execute model and delegation assertions. All original 23 unit suites passed. These smoke and delegation checks establish the harness baseline. Runtime parity remains capability-specific.
- The nine affected service harnesses were Chats, User, Course, Courseprogress, OTP, Profile, Ratingandreview, Section and Subsection. They now supply the model injection tokens and any mail collaborator. Ten controller harnesses isolate their services, including AuthService in the UserController test. The three remaining original failures were the stale discussion controller symbols and the empty discussion and category service suites. Existing smoke assertions were preserved. The repaired empty and stale suites gained assertions on actual model access or delegation.
- The final focused run reported 16 passes, no failures and no skips. It verified guarded lesson writes, quote and checkout expiry, concurrent refund requests, denial beyond the approved refund window, and reconciliation after the separate simulator process exited. The original fixture checksums matched.
- The Nest and conventional React builds passed. The browser loads the account, course and player routes on demand. The final conventional entry chunk was about 299 kB minified and 102 kB gzip. The isolated Node runner, Edge flow and Express/Nest parity check exercised real localhost HTTPS and MongoDB. The separate legacy AppModule E2E suite passed its original HTTP root assertion using the test-only Mongo connection. It ran outside Jest's VM after the VM execution produced a driver metadata error.
- Production-dependency audit found no advisories for React after removing unused `showdown`. Express had five high entries through `cloudinary`, `nodemailer` and the `nodemon → simple-update-notifier → semver` path. The updated Express runtime audit reports zero. `nodemon` is now a patched dev dependency. Nest and Express use Nodemailer 10.6.10. Express uses Cloudinary 2.12.0. The JSON mail transports and local Cloudinary URL generation passed without delivery or upload.
- Nest initially reported four high entries after the mailer update. `@graphql-tools/utils` came through Apollo Server and Nest GraphQL schema and merge helpers. The affected `ws` 8.x copy came through the GraphQL subscription tree. The targeted overrides resolve to `@graphql-tools/utils` 12.0.2 and `ws` 8.23.4, with zero findings in the subsequent production-dependency audit. The full Nest audit still reports 31 moderate development-dependency findings. The suggested framework upgrade would require Nest 12 peers. The isolated profile keeps GraphQL and WebSocket routes closed. Their authorization, legacy peer warning and feature-level compatibility still require separate evidence.
- Clean `npm ci --ignore-scripts` installs using the three tracked locks completed in disposable copies. The final patched Nest lock installed 963 packages. The separate legacy React build passed with Vite's large-chunk warning.

### Backup, disablement and resource observations

- Stopping the isolated HTTPS process closed the listener. Restarting the profile restored the valid routes and the protected denials in the browser and API checks. Legacy rollback and writer cutover still require independent parity.
- The lab backup script restored developer data with matching BSON checksums and indexes across 10 collections. A later test restore matched 15 collections while the source contained a captured and refunded simulated order, the revoked purchase grant and a consented case. The temporary sample was removed from the source through the container-local test account after the Windows connection timed out. Restore used new databases and excluded browser sessions.
- The test host retained more than 22 GiB free on the Windows volume during verification. One sampled conventional Nest working set was about 86 MiB and the lab MongoDB container was about 220 MiB. The focused full-details sample was 112 ms p95 over 20 requests. These are spot measurements for the local synthetic flow. Release mixed-load, endurance and AI retrieval measurements remain separate.

### Reproduce the checks

Select Node 24 from the [local lab runbook](ENVIRONMENT_AND_OWNER_ACTIONS.md#session-a-local-lab) and start the dedicated Mongo replica set. From the repository root use the versioned build and test commands.

```powershell
$env:REACT_APP_SESSION_A = 'true'
npm.cmd run build
npm.cmd --prefix nest-server run build
npm.cmd --prefix nest-server test -- --runInBand
npm.cmd --prefix nest-server run test:e2e -- --runInBand
```

Start the HTTPS test ingress and set `SESSION_A_PLAYWRIGHT` as shown in the runbook before running the browser, API and parity checks.

```powershell
npm.cmd test
node --env-file=.studynotion-local/.env.test --test nest-server/test/session-a.test.cjs nest-server/test/session-b.test.cjs
node --env-file=.studynotion-local/.env.dev nest-server/test/session-a-parity.cjs
```

### M02 entry

The deterministic catalogue, live principal, protected learning and ordinary application flows provide a usable local base. Keep the original M01 exit criteria in force and obtain separate owner authorization before M02. Then pin the Python environment, validate the v1 contracts and service identity with local fixtures, and start with deterministic public catalogue scope. Qualify Gemini only after eligibility, quota, privacy, disablement and permitted data checks. Keep Groq comparison and all later retrieval, graph, memory, tutor, payment provider and integration gates in the approved sequence.
