# Phase 6 task backlog

Proposed sessions only. Each ID begins with its parent milestone number. S = small local change, M = medium bounded integration, L = large cross-boundary or recovery work. Split an L at its test seam if necessary, retaining its parent gate. Execute top to bottom unless the [dependency rules](IMPLEMENTATION_DEPENDENCIES.md) permit overlap. Prerequisites are direct task IDs, in addition to milestone inputs, owner gates and authorization. Each last row collects all branch evidence. A dash is the graph root.

Use the [roadmap](IMPLEMENTATION_ROADMAP.md) for requirement ownership, files and demos, [specification key](IMPLEMENTATION_DEPENDENCIES.md#specification-key) for design names and [verification plan](IMPLEMENTATION_VERIFICATION_PLAN.md) for commands. Each row requires implementation, its corresponding automated tests and the stated observation on isolated fixtures. Add adjacent failure, isolation, redaction and resource assertions. Record open external checks separately. A disabled adapter can pass a denial test only.

## M01 · Course access

Session A's isolated result is accepted. The owner authorized conventional Sessions B and C sequentially. [M01 execution](M01_EXECUTION.md#session-a-execution-record) · [B and C evidence](IMPLEMENTATION_VERIFICATION_PLAN.md#session-b-conventional-engineering-record). Independent M01 exit gates stay open.

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 01.01 | M | — | Migration, Threats | After cleanup authorization remove tracked provider and signing defaults, scrub diagnostics and compose disabled integrations | Redacted scan and import review find no usable defaults. Prepare missing-key and rotation tests for isolated execution in 01.02 |
| 01.02 | M | 01.01 | Migration, Fit | Align Node and locks, isolate stores, inventory routes and capture parity fixtures plus secure rollback copy | Reproduce builds, reports and two seeded restores. Run 01.01 tests for denied old credentials and zero startup egress. Fence unknown writers |
| 01.03 | L | 01.02 | Migration | Bind live principal, explicit policy and grant service to session, client and route manifest | Expiry equality, logout, changed role, wrong owner, conflicting identities and undeclared paths deny |
| 01.04 | M | 01.03 | Migration, Scope | Constrain public/full course, category, nested projections and scoped progress reads in Nest | Compare allowed fields to synthetic oracle. Foreign, draft and revoked records reveal no private data |
| 01.05 | M | 01.03 | Migration, Threats | Add private asset mapping, current checks per range and delivery abort | HEAD, GET, seek, reconnect, old URL and mid-read revoke produce expected bytes or denial |
| 01.06 | L | 01.04, 01.05 | Migration, Runs | Wire codecs and player, reject bypasses, run staged read switch and reversal | [M01 exit](M01_EXECUTION.md#exit-record) passes twice including AI-off, rollback and unchanged records |

## M02 · First assistant turn

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 02.01 | M | 01.06 | API, Python | Pin Python, add private health, v1 DTOs and shared fixtures for catalogue Start, events and errors | TS, Nest and Python decode identical positives and reject skew, unknown fields and malformed input |
| 02.02 | L | 02.01 | API, Python, Scope, Traces | Bind Nest assistant to private app with mutual TLS, one-use grants, bounded budgets and local spans | One terminal lookup of Nest-approved public course IDs works. Wrong peer, expired grant, recursive call and overload fail closed |
| 02.03 | L | 02.02 | State, API | Add minimal SQLite migrations, threads, execution claims, checkpoints, events, exclusion and restart | Race duplicate starts and cancellation. One run, current replay only, deleted thread absent after stale restore |
| 02.04 | M | 02.02 | Models, Threats | Implement generation port and Gemini/Groq mock adapters with schema and output checks | Mock bad schema, injection, partial stream, timeout and throttling. No unsafe unit, hidden retry or fallback |
| 02.05 | M | 02.03 | Stream, Views | Wire deterministic public read to Nest relay and React panel, history, inspectable progress and controls | Split frames, drop connection, resume and cancel. One terminal projection or honest outage with working course page |
| 02.06 | L | 02.04, 02.05 | Models, State, Scores | Add quota reservations, approved prompt versions, redaction, regression manifest and synthetic answer mode | Race last permit, unknown usage and forced detector miss. Verify conserved budget, checked claims and zero unapproved export |
| 02.07 | M | 02.06 | Models, Traces | Add per-revision enablement and conformance probes, Gemini first and independent Groq comparison | Record real qualified public answer and usage per enabled route, refusal and kill switch. Otherwise show blocked route and deterministic demo, leave live gate open |

## M03 · Reviewed source

Reuse the isolated instructor draft and category editor from Session C. Preserve 03.01 verification for publication, approved multipart media, parent linkage, rights and legacy writer parity.

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 03.01 | L | 02.07 | Migration, Intake | Secure instructor CRUD, multipart and parent linkage including legacy subsection delete. Add rights and private upload records | Foreign parent, shared child, oversized file and unknown purpose fail. Legacy success shape and player survive |
| 03.02 | L | 03.01 | State, Intake | Add assignments, lease and stage fences, space admission, status/cancel UI and receipt retry | Interrupt after artifact write and lose receipt. One claim wins, restart skips valid work, stale publish denied |
| 03.03 | M | 03.02 | Intake | Add contained PDF/text parser, page anchors and quarantine | Known layout maps positions and pages. Oversize expansion, active and poisoned inputs cannot publish |
| 03.04 | M | 03.02 | Intake, Fit | Add isolated FFmpeg and whisper.cpp runner with timed segments, correction and cleanup | Compare approved clip to transcript, measure timing and cancel. Orphan audio removed or tracked |
| 03.05 | L | 03.03, 03.04 | Intake, Vectors | Chunk with lineage, encode local BGE, stage immutable inventory and reviewer preview, invalidate on withdrawal | Rebuild unchanged source with zero repeated model work. Reject mixed space, old fence and withdrawn preview. Search activation awaits M04 |

## M04 · Grounded answers

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 04.01 | M | 03.05 | Scope, Search | Add authorized query interpretation, strict filters and scoped FTS5 BM25 partitions | Exact terms, C++ and forbidden duplicate fixture match expected visible ranks without influence from denied rows |
| 04.02 | M | 03.05 | Vectors | Stage local Qdrant parts with one owner, metadata filters and generation rollback | Compare exact neighbors and independently qualified Gemini Embeddings vs BGE on the same permitted subset in separate generations. Reject second owner and mismatched dimensions, reopen previous compatible generation |
| 04.03 | L | 04.01, 04.02 | Scope, Search | Add reviewed conditional activation, paired snapshot, stable RRF and feature rerank. Keep graph claims disabled until M05 | Replay five-hit fixture and crash at switch. No mixed revision, stale result or double-counted hit |
| 04.04 | M | 04.03 | Search, Views | Bind checked claims to pages and timestamps, reauthorize navigation and stream | Ask answerable and unsupported questions. Deny forged quote and revoke during release. Open correct permitted anchor |
| 04.05 | M | 04.04 | Scores, Fit | Add paired baseline, optional MiniLM and RAGAS harness with per-stage timers | Compare sparse, dense, fusion and second passes. Retain simple pass unless measured class gain fits. Report missing judge evidence |

## M05 · Discovery and graph

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 05.01 | M | 04.05 | Cypher, Intake | Resolve concepts and reviewed contributions under one publisher | Ambiguous aliases held, unsupported prerequisites excluded, independent support survives withdrawal |
| 05.02 | L | 05.01 | Cypher, Graph | Project identical sealed revision into Neo4j and indexed SQLite adjacency, cap fixed queries | Compare allowed paths and query plans at and above traversal limits. Denied edge cannot change evidence |
| 05.03 | L | 05.02 | Graph, Search | Merge verified multi-hop evidence with ranked context, implement recommendation, comparison and gap reasoning | Real two-hop evidence changes answer versus hybrid alone. Withdrawal removes proof. Strict filters and owned courses respected |
| 05.04 | M | 05.03 | Graph, Views | Add Nest saved plans, versioned acceptance and React course, graph and roadmap views | Race two revisions, reject cycle and infeasible budget. Only accepted plan advances, no enrollment effect |
| 05.05 | M | 05.04 | Scores, Fit | Add graph ablations, fallbacks and combined timer | Report contribution, quality, paired p95 and graph-off label. Fail full mode on missing Neo4j proof |

## M06 · Orchestration and support

Reuse the conventional case service for 06.05. Consent, scoped order evidence, assigned operator access and versioned history have local evidence. Retain policy, domain postcondition, severity, handoff and integration acceptance.

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 06.01 | M | 05.05 | Workflow, State | Bind pinned Agno function steps to the sole run checkpoint and shared counters | Kill at clarification, resume twice. One continuation, no hidden store, retry or telemetry |
| 06.02 | L | 06.01 | Tools, API | Register fixed callbacks, discovery and support handlers, scoped evidence and bounded replanning | Compare multi-intent trajectory to oracle. Reject forged actor, unregistered tools and dependency violations |
| 06.03 | L | 06.02 | Decisions, Migration | Add Nest action ledger, exact terms and direct decision control. Gate verified own display-name write | Reject stale, replayed and model-supplied decisions. One eligible edit or explicit disabled contract |
| 06.04 | M | 06.02 | Support, Search | Add reviewed policy lookup and owned access, progress, playback and service diagnostics | Reproduce conflicting policy and missing payment evidence. Give supported steps or escalate, never infer settlement |
| 06.05 | M | 06.04 | Support, Views | Add consented cases, evidence, severity, assigned dashboard, closure and reopening | Duplicate submission creates one case. Foreign student and unassigned operator denied. Queued stays visible |
| 06.06 | M | 06.03, 06.05 | Workflow, Traces | Connect safe wait/resume, case status, trajectory scores and optional qualified trace sink | Interrupt after decision, restart and verify result once. Collector loss leaves audit intact. Financial diagnosis stays provisional until M09 |

## M07 · Personalization

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 07.01 | M | 06.06 | Memory, State | Add consent versions, exclusions, owner controls and default-off policy | Guest and disabled sessions make zero persistent memory calls. Normal context and progress work |
| 07.02 | L | 07.01 | Memory, Vectors | Bind private Mem0 OSS with explicit local dependencies, fact provenance, pre-ranking owner filters and deduplication | Read back add, search, get, update and delete after restart. Isolate identical facts across actors. Deny poisoning, hidden network and late writes |
| 07.03 | M | 07.02 | Memory, Tools | Add bounded selective recall, task overrides, corrections and cross-specialist context | Current instruction wins. Stale or irrelevant fact absent. Compare exact preference baseline to measured recall |
| 07.04 | L | 07.03 | Memory, Runs | Implement forget, clear, expiry and lineage cleanup through restore | Disable mid-turn and load stale backup. No resurfacing, progress preserved, physical cleanup tracked separately |

## M08 · Tutor

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 08.01 | M | 06.06 | Tutor, Tools | Register tutor, bind authorized player context and scoped explanations to anchors | Wrong lesson denied, unsupported explanation labeled, playback position survives |
| 08.02 | L | 06.06 | Tutor, API | Add reviewed item validation, private keys, immutable quiz/attempt records and assistance log | Reject invalid items. Duplicate submit preserves one response against original rubric after revision |
| 08.03 | L | 08.02 | Tutor, Scores | Implement deterministic MCQ and variant scoring, checked rubric proposals, hold and reassessment | Compare to blinded grades. Injection cannot reveal key. Uncertain result changes no mastery |
| 08.04 | M | 08.01, 08.03 | Tutor, Graph | Add evidence history, prerequisite hypotheses, revision advice and accepted path changes | Assisted success and video completion alone confer no mastery. Reject stale path acceptance |
| 08.05 | M | 08.04 | Tutor, Views | Connect quiz recovery, feedback and protected history, compare memory-off and optionally 07.04 | Revoke mid-grade and reopen. Restricted payload absent, permitted score remains. No forced lesson lock |

## M09 · Test commerce

Reuse the conventional cart, reservation, pricing, grant, refund and simulator services for 09.01–09.06. Preserve the remaining durable provider inbox and capture/refund lookup, uncertain effects, approval and provider qualification checks.

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 09.01 | L | 06.06 | Migration, Commerce | Inventory coupled writes, introduce additive Mongo indexes, cart revisions, operation ledger, audit and fences | Prove transaction rollback, conflict handling, one writer, snapshot reconciliation and closed writes on audit failure |
| 09.02 | M | 09.01 | Commerce, Decisions | Implement explicit versioned cart edits, whole-selection validation, exact allocations, strict budget and direct approval | Reject partial eligibility, tampered amount and pre-initiation drift. Same command recovers same terms |
| 09.03 | L | 09.02 | Commerce, API | Implement durable initiation, simulated test checkout, verified callback, raw webhook and independent status lookup | Replay out of order, mismatched account, amount and course IDs. Only verified captured lines create obligations |
| 09.04 | L | 09.03 | Commerce, Migration | Apply line grants, progress, cart cleanup, postconditions and deduplicated notifications | Crash after each write. Preserve concurrent additions, one grant per ground, distinct duplicate flagged |
| 09.05 | L | 09.04 | Commerce, Decisions | Implement on-demand reconciliation, expiry, cancellation, late signals and confirmed exact repair | Ambiguous dispatch cannot repeat. Restore one verified missing line only with required checks and confirmation |
| 09.06 | L | 09.05 | Commerce, Scope | Apply purchase policy to synthetic lines through 168 elapsed hours from verified capture, no usage deduction. Reserve paid less returned and held. Confirm directly | Test before/at/after cutoff and races. Whole order requires all remaining paid lines eligible. Preserve pending access, revoke refunded ground only on verified completion |
| 09.07 | L | 09.06 | Tools, Support, Views | Connect transaction specialist and support reads to shared conventional controls, status and recovery | Compare both channels. Model cannot approve. Delete chat and stop AI. Student can recover actual status |
| 09.08 | M | 09.07 | Commerce, Runs | Add separately authorized Razorpay test adapter checks and rehearse guarded transfer | Confirm 15-minute approval-to-initiation and 30-minute checkout support, independent facts and test-only recovery on provider evidence. Keep simulator labeled and switch closed if unavailable |

## M10 · Integrated experience

Extend the ordinary React application with the later AI views. Carry forward the isolated profile's session, enrollment, course progress, checkout, account and support evidence. Legacy writer transfer and full parity remain part of 10.03 and 10.04.

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 10.01 | M | 07.04, 08.05, 09.08 | Views, Stream | Consolidate panel, full workspace and player on one normalized run and closed component registry | Move midstream, reconnect old tab, switch account. No duplicate dispatch, stale content or active markup |
| 10.02 | M | 10.01 | Views, Fit | Complete keyboard, focus, screen-reader, responsive and status handling across domain cards | Run browser lab with slow input and outages. All actions reachable and source links rechecked |
| 10.03 | L | 07.04, 08.05, 09.08 | Migration, Threats | Close remaining account, authoring, rating, discussion, chat, GraphQL, contact, wallet and subscription parity and access gaps per group | Compare isolated copies, foreign rooms, field permissions, expiry and old clients. Freeze unsafe paths, record every unresolved delta |
| 10.04 | L | 10.02, 10.03 | Migration, Runs | Rehearse compatible group transfers and backout, join multi-intent views and direct status lookup | Preserve ledger and conventional views when stream dies. Each switched group has parity or explicit exception and tested reversal |

## M11 · Integrated proof

| ID | Size | Needs | Spec | Change | Verify and finish when |
| --- | --- | --- | --- | --- | --- |
| 11.01 | M | 10.04 | Scores, Threats | Freeze evidence join, regression gates, suite denominators and attack/control reports | Seed decline, prohibited tool and duplicate event. All block, skips never pass |
| 11.02 | L | 11.01 | Runs, Traces | Automate combined learning and personalization journeys with real evidence links | Prove withdrawal, real graph contribution, Mem0 deletion, RAGAS scores and Langfuse readback plus collector loss |
| 11.03 | L | 11.01 | Runs, Commerce | Run commerce/cases and content disaster drills on clean isolated storage | Restore current exclusions, no repeated effect, check failed backup alerts, measured RPO/RTO |
| 11.04 | L | 11.02, 11.03 | Fit, Runs | Measure mixed load, soak, failures, live smoke where permitted and independent retrieval timing | Report paired distributions, resource peaks and no unsafe fallback. Every miss gets a reproducible case |
| 11.05 | M | 11.04 | Scores, Runs | Assemble reproducible setup, rollback and evidence report with open gaps by criterion | Clean rerun reconciles counts and failures. Issue go or blocked recommendation for owner review only |
