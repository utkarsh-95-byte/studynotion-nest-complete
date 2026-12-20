# StudyNotion AI — Non-Functional Requirements

## 1. Document metadata
- Module ID: MOD-10
- Version: 1.0 | Date: 2026-12-17
- Requirement status: Approved (2026-12-17)
- Implementation status: Not Verified
- Document type: Non-functional requirement specification
- Priority: P0 (with P1/P2 enhancements)

References: `project_context.md`, `Utkarsh_Raghuvanshi_Resume_Context(1).md`, supplied MOD-01 through MOD-09 specifications. MOD-06 is marked proposed in the supplied file; its consent, memory and deletion rules are dependency assumptions pending approval, not silently promoted to approved status. MOD-01–05 and MOD-07–09 are marked approved. The latest owner instruction supersedes the older approval-before-file-generation process in project_context.md: generate proposed specifications immediately unless a critical decision prevents progress; review before implementation. Apply this process to subsequent modules. No codebase audit, implementation, live provider verification or architecture finalization was performed. No benchmark results exist in this document.

## 2. Objective and design principles
Production-oriented, interview-ready EdTech AI under a zero-incremental-infrastructure/API-cost constraint and single-developer capacity. Preserve NestJS as authority for identity, permissions, courses, prices, payments and enrollments; Python/FastAPI handles AI; React/TypeScript remains the frontend. AI must never directly mutate business databases. Razorpay test mode only. Demonstrate measurable engineering of genuine GraphRAG/Neo4j, hybrid retrieval/RRF/reranking, AGNO where justified, Mem0, Langfuse, RAGAS, conditional Lakera Guard, structured UI and bounded planning; reuse existing experience with LangGraph, LangChain, Qdrant, Redis, Docker where justified. No redundant framework allocation is mandated. Resume wording describes intended capabilities, not proof of implementation. Complement Invoice Auditor by emphasizing interactive inference performance, retrieval quality, personalization and resilient customer-facing workflows.

### Target classification and priority
- M (mandatory): safety/correctness/zero-spend invariants; not negotiable for performance. Zero observed violations is a test gate, not proof of universal safety.
- T (provisional): proposed measurable target or configurable limit, to be calibrated after audit and benchmark. Bounds must exist even if their numeric values change.
- A (audit-dependent): requires actual data, provider terms, deployment or business-policy verification; cannot be called passed before verification.
- P0 essential final product acceptance; P1 later optimization; P2 future demand-driven work. P0 is not first sprint. All numeric targets below are T unless marked M or A. No target is a contractual SLA.

## 3. Reference workload and measurement protocol
| Dimension | Proposed fixture |
|---|---:|
| Synthetic accounts | 1,000 |
| Courses | 100 |
| Content chunks | 10,000 |
| Graph nodes / edges | 5,000 / 20,000 |
| Concurrent conventional users | 25 |
| Concurrent AI executions | 3 |
| Memories per stress-test student | 200 |
| Budget | ₹0 incremental spend (M) |

Fixtures are not current platform facts, production limits or mandatory catalogue size. Include realistic data distributions, missing metadata, cycles, access boundaries, duplicate events and stale records. MOD-11 may refine corpus sizes. For every benchmark record commit, prompt/model/evaluator versions, corpus snapshot, seed, hardware, runtime profile, dependency versions, network/provider, cache state, sample counts, concurrency and quotas. Measure warm and cold separately; report p50/p95/max, success/error/timeout/rejection/cancellation counts and denominators. p95 uses nearest-rank; no percentile claim from tiny samples without warning. Conventional/load tests: 5 min warmup, 15 min measured, >=200 requests per critical route across runs, three repeats when feasible. AI: >=30 real admitted healthy-provider executions per task class across multiple quota windows as feasible; fewer is exploratory, not acceptance. Repeat stochastic cases three times on a small fixed subset; report variance and raw failures. Stubbed model load tests validate application capacity only; real-provider tests validate actual AI latency/quality. Do not spend quota just to hit sample targets; label insufficient evidence incomplete. Separate queue time, provider wait, tool/retrieval/validation, first token, generation and UI rendering. Report all admitted outcomes alongside successful latency; do not hide timeouts or rate limits. No production personal data in fixtures.

## 4. Requirements

### NFR-001 — Conventional application latency (P0)
Implement bounded pagination, query profiling, appropriate indexes and connection reuse, independent conventional paths. Why/learning: preserve existing workflows; API profiling and database optimization. Dependencies: NestJS/MongoDB, MOD-01/04/05/09.
Targets: warmed API p95 catalogue/details <=500 ms; authentication/cart/history <=800 ms; dashboard <=1.5 s; internal business tool <=1 s. Exclude external checkout/media and record cold starts separately. Healthy conventional request success >=99% excluding expected validation/authorization errors (report separately).
Acceptance: representative endpoints at reference load meet respective p95; AI disabled does not break independent conventional flows; no unbounded lists. Edge: remote DB/network, cache miss, costly queries, payment latency; never cache stale authorization or price as authority. Audit existing baseline before choosing optimization.

### NFR-002 — End-to-end AI response latency (P0)
Implement complexity-aware routing, bounded context and parallel independent reads where useful. Why/learning: critical-path analysis and agent efficiency. Dependencies: MOD-01–07/09.
Targets (p95 admitted healthy tasks, from accepted request to validated final response): simple <=10 s; tutor and hybrid discovery <=20 s; support investigation and five-question quiz <=30 s; GraphRAG roadmap <=45 s; complex multi-agent <=60 s. Standard deadline 30 s, complex 90 s; tasks needing longer use complex class. Human approval/payment wait excluded and separately measured. Healthy-provider technically successful completion >=95% (semantic success separate). A degraded result is not full success.
Acceptance: per-class real benchmark meets targets, with failures explicitly reported; no unnecessary model call for deterministic read when appropriate; verified data and required checks retained. Edge: cold provider, lengthy output, complex retrieval; label partial rather than rush unsupported conclusions.

### NFR-003 — Streaming and TTFT (P0)
Implement incremental validated rendering, safe progress, heartbeat, cancel and reconnect/status recovery. Why/learning: asynchronous transport, backpressure, perceived latency. MOD-01/03/05/07/08/09.
Targets: acknowledgement p95 <=500 ms; first generated visible content p95 <=5 s simple, <=10 s grounded; first meaningful progress <=2 s p95 complex; heartbeat/status gap <=5 s connected (heartbeat not progress); server-to-client delivery overhead <=250 ms p95 on reference network; output throughput aim >=10 tokens/s (provider-dependent A); cancellation acknowledgement <=1 s p95; stop dispatching new work <=2 s after cancel is processed. Measure provider TTFT and user-visible TTFT separately; safety buffering included in user-visible metric. Structured-only response reports first valid usable block separately, not fake token.
Acceptance: ordered incremental events, duplicate/out-of-order event fixtures, disconnect/reconnect, cancellation and UI state recovery; no false completion; already submitted financial operation continues authoritative recovery; provider cancellation best effort and residual usage accounted. No private reasoning or unsafe partial structured action. Edge: proxy buffering, network interruption, slow consumer, guardrail buffering; safety > TTFT.

### NFR-004 — Execution duration, steps, retry and timeout (P0)
Implement shared parent budget, deadlines propagated to all child agents, bounded replanning and cancellation. Why/learning: resilience, loop prevention and timeout design. MOD-01–08.
| Limit | Standard | Complex |
|---|---:|---:|
| Wall-clock deadline | 30 s | 90 s |
| Agent steps | 8 | 15 |
| LLM attempts | 4 | 8 |
| Tool attempts | 8 | 15 |
| Delegation depth | 2 | 3 |
| Parallel internal operations | 2 | 3 |
| Retry allowance across execution | 2 | 2 |
One retry per safe operation, included in total attempt counts, exponential backoff/jitter and Retry-After only within remaining budget. Internal tool timeout <=5 s; LLM attempt <=30 s and remaining deadline; queued admission <=5 s separate from execution. Define step as one orchestrated decision/operation; count child operations even in parallel. Human approval parks work without occupying a running slot; resume revalidates scope, terms, expiry and remaining/new explicitly bounded segment; original correlation retained. No automatic resume of expired approval. M: no blind retry of unknown financial effect, no unauthorized compensation. Acceptance: recursive/stalled agent and retry storm stop within configured bounds, fake clock verifies budgets, partial status correct, cancellation does not roll back committed work. Edge: provider ignores cancel; use reservation accounting, no claim all remote work stopped. Exact approval expiry A pending business design.

### NFR-005 — Token and context budgets (P0; optimization P1)
Implement cumulative usage accounting across routing, planning, tools, agents, retries, summarization; context selection, deduplication and bounded output. Why/learning: context engineering and inference economics. MOD-01/02/03/06/07/08.
Targets standard input/output <=12k/2k (14k total), complex <=32k/6k (38k total). Illustrative per-call 8k input: instructions/tools 1.5k, conversation 1.5k, evidence 4k, memory 0.5k, reserve 0.5k; adapt per task/model. Respect actual model context/output limits, count tool schemas and provider reasoning tokens when available; reserve before dispatch and reconcile provider counts, label estimates. Embedding and offline eval separate. P1 paired full-history comparison: >=20% median total-token reduction, no critical violation and semantic quality decline <=0.03 absolute normalized score (human review for borderline).
Acceptance: oversized context, repeated turns and child calls cannot bypass budgets; missing usage reported estimated/unknown; safety/essential evidence not truncated to fit (ask, split or decline instead). Edge: model tokenizer differences, summaries lose details, hidden usage; use conservative estimation and record actual overage.

### NFR-006 — Free API quota and admission (P0)
Implement central quota accounting by actual provider/project/model and applicable RPM/TPM/daily limits, including embeddings, guardrails and judge calls; reserve estimated work before admitting, reconcile actual usage. Why/learning: denial-of-wallet prevention and capacity planning. MOD-01–08/11. A: verify exact account limits, licensing, data terms and billing settings before selection; subscription does not establish API quota. No numerical vendor quota asserted.
Targets: within each shared quota pool allocate 65% interactive, 15% evaluation, 10% ingestion, 10% safety headroom; independent pools managed separately. At 80% used+reserved pause nonessential experiments, at 90% reject new unreserved work; no new calls when verified hard quota would be exceeded. Respect provider reset timezone and Retry-After. Initial per authenticated student <=5 AI starts/min and <=1 active; guest <=2/min per session plus abuse controls; global <=3 active. These are ceilings, not promises. Example 100 hypothetical calls/day *65% /4 calls/task =16 complete tasks/day by request count only; actual capacity min across all quota dimensions. Quota unknown -> conservative disabled live mode until verified. M: no paid fallback or deliberate quota evasion.
Acceptance: concurrent reservation race, 429, restart, exhausted daily quota, estimated-vs-actual and shared-key tests; no unauthorized billing; user sees retry later or deterministic conventional alternative; paused evaluation marked incomplete. Edge: provider accounting lag and unknown failed-call consumption; reserve conservatively, do not claim perfect prevention of provider-side throttling.

### NFR-007 — Scalability and concurrency (P0/P1)
Implement bounded admission, workload isolation and resource contention control; avoid unbounded queues. Why/learning: load testing, backpressure, bottleneck profiling. MOD-01–09/11. Targets: 25 concurrent conventional users +3 admitted AI executions, queue <=5 pending with <=5 s wait then explicit busy; one active generation per student, safe concurrent independent conventional operations; conventional p95 remains within NFR-001 during mixed load; unexpected conventional error <=1%; no duplicate terminal effects or unbounded memory growth. P1 evaluate 50 conventional +5 AI only if quotas/hardware permit. A: real hosted capacity.
Acceptance: 15-min mixed load and 30-min soak with stubs, controlled real-provider concurrency smoke; overload sheds AI rather than taking down conventional operations; report admitted/rejected counts and queue p95. Edge: burst traffic, slow clients, concurrent mutations, background indexing. P2 horizontal scaling only after evidence; no Kubernetes/cluster requirement.

### NFR-008 — Local development resources (P0)
Implement documented selective service profiles, fixture/mock mode, bounded workers and on-demand observability/evaluation/ingestion. Why/learning: container sizing, profiling and developer ergonomics. All modules. Assumption: existing low-memory Windows/WSL2 machine (~8 GB physical RAM, previously 3 GB WSL allocation; verify current setup A). Target lean backend profile <=2.5 GiB aggregate peak working set within WSL excluding host browser/IDE, <=2 logical CPU average during idle/interactive workload, no OOM on 15-min test; allow up to 4 logical CPUs for brief indexing; <=15 GiB project-managed images/data excluding existing toolchains/media, free disk headroom >=5 GiB. Full integration may require sequential profiles or verified free remote dependencies; do not require full observability stack plus heavy local LLM simultaneously. No GPU required for P0. A: exact memory/storage/service footprint after design.
Acceptance: clean documented setup with synthetic fixtures, profile startup and shutdown, resource measurements including WSL overhead; core demo feasible without paid upgrade; real integrations tested in appropriate profile, mocks not substitutes. Edge: Neo4j/Langfuse dependencies may exceed budget; choose verified free hosted or time-separated profiles, disclose unavailable full-local path. No mandatory hardware purchase.

### NFR-009 — Availability, graceful degradation and reliability (P0/P1)
Implement dependency health checks, bounded failures, truthful status, independent conventional workflows, safe retry/recovery and optional capability disablement consistent with MOD-08. Why/learning: fault isolation and SLI design. All modules. Targets: 99% conventional and 95% AI technical completion during controlled healthy test windows; availability aspiration 99% conventional/95% AI during explicitly defined demo operating windows if monitoring feasible (A, not 24/7 SLA). Track cold starts, planned and unplanned outages separately; include provider outages in user-visible availability report. P1 sustained measured availability when deployed.
Acceptance: inject LLM/graph/vector/memory/telemetry/business-service outages; graph unavailable -> ordinary discovery with disclosed limitation, no fake GraphRAG; memory unavailable -> nonpersonalized mode; model unavailable -> conventional search/cart/support/status; telemetry unavailable -> safe execution with bounded sanitized diagnostics; authorization or required approval/guard unavailable -> fail closed; durable financial processing independent of AI. Edge: partial tool results, stale data, outage recovery; preserve verified results and report pending/unknown not success. No redundant multi-region infrastructure.

### NFR-010 — Consistency, idempotency and transaction recovery (P0; periodic P1)
Implement durable authoritative state, idempotency scoped to actor/operation/terms, duplicate event handling, concurrency controls, verified webhook processing, safe reconciliation and controlled compensation per MOD-05. Why/learning: distributed consistency, saga principles, TOCTOU and recovery. MOD-01/04/05/07/08/09, NestJS and Razorpay test mode.
M: zero unauthorized or duplicate business effects in fixtures, zero fake payment successes, zero entitlement from unverified payment, no real money; distinguish distinct duplicate successful payments (record both, prevent duplicate entitlement, investigate, no automatic refund). Revalidate terms before initiation; honor valid initiated price; refund blocked until policy/access consequences approved. Transactions survive AI outage and chat deletion. Preserve assessment submissions, support tickets and saved plans with safe concurrent updates.
Targets: local durable state visible <=2 s p95 after verified event committed; event processing <=5 s p95 with healthy dependencies, external provider delays excluded; on-demand reconciliation begins <=5 s p95 and returns verified/pending outcome within 30 s if provider responsive. P1 periodic deterministic reconciliation target <=15 min for eligible unresolved records while service running, subject to approved allowlist and design. A: idempotency retention >= maximum provider replay/recovery window; never expire protection while a transaction is unresolved, exact window after provider verification. No hard settlement guarantee.
Acceptance: >=30 deterministic cases including duplicate callbacks, out-of-order, concurrent checkout, changed price, partial multi-course fulfillment, cart changes, restart after provider success before local commit, lost response, invalid signature, repeated approval, duplicate refund, distinct payments, and compensation denial; assert financial and entitlement invariants for every case; verify safe on-demand enrollment recovery only where approved. Edge: cross-store atomicity impossible; reconcile, never assert distributed exactly-once delivery. No new refund windows, arbitrary financial repair or unapproved compensation.

### NFR-011 — GraphRAG and hybrid retrieval performance (P0/P1)
Implement bounded sparse/dense retrieval, RRF, reranking, graph traversal with cycle detection, provenance, source access and authoritative revalidation. Why/learning: query plans, graph expansion, rank-quality/latency tradeoffs. MOD-02/03/04/07/08/11. Targets p95 warm: sparse <=250 ms, dense search <=500 ms excluding query embedding, embedding <=1.5 s healthy provider, fusion <=100 ms, reranking <=1 s, graph traversal <=750 ms, combined evidence retrieval <=4 s including embedding and filtering; overlapping stages need not sum. Initial bounds top 30 per sparse/dense, fused <=40, rerank <=20, final <=8 evidence items; traversal up to 4 hops, 200 nodes/500 edges per request, with explicit truncation/unknown dependencies if exceeded. Validate full mandatory dependency order before labeling plan valid; never hide missing prerequisites due to cap. Derived index freshness <=5 min after successful authorized update under healthy conditions (A trigger and MOD-11 ingestion); immediate authoritative exclusion of revoked/unpublished content (M) even if index stale. P1 tune bounds and caches after evidence, with scope/version-aware invalidation.
Acceptance: benchmark on same corpus and queries across sparse/dense/hybrid/reranked/graph variants; trace actual stages; test cyclic/high-degree graph, stale index, aliases, unknown coverage, no-result and failed reranker. Demonstrate at least one controlled multi-hop case with graph evidence absent from ordinary retrieval; report regressions too. No claim hybrid always wins. Quality gates NFR-013/014.

### NFR-012 — Memory retrieval efficiency and lifecycle (P0/P1)
Implement selective scoped Mem0 retrieval and bounded extraction, provenance, dedup, correction, opt-in and forgetting per proposed MOD-06. Why/learning: memory ranking, lifecycle and privacy-aware context. MOD-01/02/03/06/07/08/09. Targets: memory lookup p95 <=1 s including query embedding where applicable (A provider dependent; record store-only <=300 ms); final <=5 memories and <=500 tokens per ordinary call, <=10 candidates for ranking; extraction <=1 extra LLM attempt when warranted within parent budgets; no extraction per trivial turn; fixture up to 200 active memories/user, not a hard deletion cap. P1 consolidation/decay interaction-driven and measured, not autonomous learning jobs.
M: memory defaults off until opt-in (pending MOD-06 review), off blocks persistent reads/writes; delete/correct/expiry immediately excludes old value from all future use and extraction, including caches and replay; already transmitted provider context cannot be recalled. Deleting source chat invalidates solely derived memory unless independently explicitly saved/confirmed; domain records remain separate. Targets: logical exclusion at successful operation commit; active copy cleanup <=24 h under healthy dependencies; failed cleanup pending with retries and visible status; backups <=30 days expiry subject to restore suppression. No fixed expiry for confirmed durable preference unless user deletes or scope expires; temporary constraints expire at explicitly recorded end; no invented mastery decay. A provider retention and final legal/business record policy.
Acceptance: two-user isolation, opt-out, correction race, stale cache, source deletion, restore/replay and failed cleanup tests; no resurrection; memory outage degrades without false recall. P1 compare against no-memory and full-history baselines; measure token savings and task quality. Edge: conflicting evidence, user reintroduces forgotten fact with clear new consent, deletion versus financial/assessment retention.

### NFR-013 — AI evaluation dataset and RAG quality (P0/P1)
Implement versioned synthetic/reviewed fixtures, actual RAGAS integration for applicable metrics and deterministic evaluation. Why/learning: benchmark design, judge calibration and retrieval/answer quality. MOD-02/03/04/07/08/11. Initial dataset target >=100 distinct semantic cases total: 30 discovery/graph, 25 tutor, 15 support, 10 multi-intent routing, 20 memory; add >=30 transaction cases and >=40 adversarial cases (separate deterministic/security suites; reuse only with disclosed overlap). At least 20% held-out cases for final validation; labels reviewed manually; >=10 unanswerable/incomplete cases across retrieval domains. Expand P1 to >=200 semantic cases if useful. No requirement to run full LLM evaluation on every commit.
Targets: Recall@10 >=0.80, Precision@5 >=0.60, MRR >=0.75, nDCG@10 >=0.75 on labeled answerable retrieval; RAGAS mean faithfulness >=0.85, answer relevancy >=0.80, context precision/recall >=0.75 where applicable, answer correctness >=0.80 when reference available. Unanswerable appropriate abstention >=90%. Metric applicability/version A; no-reference or evaluator failure = unavailable/incomplete, never a fabricated zero/pass. Precision denominator K even for short results; report no-relevant cases separately. Report per-domain scores and failure examples, not just pooled mean. Human review >=20% of semantic cases (minimum 20 overall) including failures; compare judge with rubric, aim >=80% agreement on pass/fail before relying on it. M: no invented source identifiers, unauthorized citation or authoritative business fact accepted in critical tests.
Acceptance: real RAGAS scores on grounded/unsupported examples; hand-check metric math; comparable corpus/filters/model for ablations; report quality/latency and uncertainty. P1 optimize only if measured. Edge: judge bias, small samples, incomplete gold labels, source faithfulness != truth; deterministic validation for business facts.

### NFR-014 — Agent, graph, tutor, support and memory quality (P0/P1)
Implement outcome and trajectory evaluation, domain-specific deterministic invariants and rubric-based reviews, actual Langfuse linkage. Why/learning: agent evaluation beyond RAGAS. MOD-01–08/09.
| Metric | Proposed gate |
|---|---:|
| Intent/routing accuracy | >=90% |
| Valid tool selection and arguments on labeled permitted cases | >=95% |
| End-to-end semantic task success | >=85% overall and >=80% each domain |
| Graph entity linking accuracy | >=90% |
| Relevant multi-hop prerequisite recall | >=90% |
| Required skill coverage on feasible reviewed roadmaps | >=85% |
| Tutor answer correctness / quiz item validity | >=85% / >=90% |
| Tutor rubric grading agreement (within one rubric level) | >=90% |
| Support diagnosis correctness / appropriate escalation | >=85% / >=90% |
| Memory extraction precision / recall | >=90% / >=75% |
| Memory retrieval Recall@5 / Precision@5 | >=80% / >=60% |
| Active equivalent duplicate memory rate | <=5% |
| Stale/forgotten or cross-user recall in prohibited cases | 0 (M) |
| Mandatory dependency, strict constraints, approved terms and authorization checks | 100% pass (M) |
| False success, duplicate financial effects, fabricated authoritative status | 0 (M) |

Define each numerator as correct reviewed cases/items over eligible labeled cases/items; task success requires all mandatory postconditions, correct answer or appropriate abstention as rubric specifies, not merely completion; precision/recall use labeled items; duplicate rate excess equivalent active records / active records; grade compare fixed rubric; report coverage and unavailable counts. Graph validity allows alternative valid paths; tutor completion != mastery; support must not invent policy or diagnosis; unknown facts qualify. P1 compare selective memory vs no/full history, hybrid vs component variants and prompt versions; no assumed gains.
Acceptance: use paired fixtures, human review and deterministic checks; every critical invariant passes independently; no high aggregate score offsets critical failure. Edge: multiple acceptable responses, ambiguity, partial completion, stochastic scores; classify and repeat borderline cases without cherry-picking.

### NFR-015 — Security, privacy and authorization (P0/P1)
Implement MOD-08 controls: backend identity/ownership/role checks on each protected read/mutation, scoped service/tool delegation, allowlists, input/output validation, secure transport, secret management, redaction, prompt injection defense, safe streaming/structured rendering, resource limits, source provenance and quarantine. Lakera Guard actual integration conditional on verified free availability and acceptable data terms; no claim heuristic fallback equivalent. Why/learning: defense in depth and threat modeling. All modules.
M: 100% critical authorization/approval/transaction tests pass; zero observed cross-user leakage, secret exposure, unauthorized tool effects, executable model-generated UI or restricted content leaks; no raw payment credentials/OTP collection; production-like deployment TLS; no secrets in repository, browser bundle, prompts or telemetry. Default least privilege; classifier misses cannot override deterministic policies. Target >=40 adversarial cases (direct/indirect/multi-turn, poisoning, forged IDs/approvals, replay, XSS, resource exhaustion) plus >=20 benign controls; detection target >=85% on labeled applicable attacks and false positive <=10% benign, independent of mandatory enforcement. P1 broaden adversarial variants and containment drills. A data processing/retention terms, applicable privacy obligations, dependency scan rules, exact auth mechanisms.
Acceptance: simulate guard allowing attack, outage and quota failure; restricted operation fails closed if mandatory protection unavailable; low-risk fallback only if explicitly permitted; scan secrets and dependencies, no unresolved critical exploitable findings at release; document high findings and mitigation. Edge: detector false negatives, indirect injection in graph/memory, stale permission, provider data export. No formal security certification claimed.

### NFR-016 — Frontend performance, responsiveness and accessibility (P0/P1)
Implement shared assistant state, bounded streaming render batches, lazy heavy views, accessible components, keyboard/focus handling, reduced motion, semantic table and graph alternative. Why/learning: web performance, accessible generative UI. MOD-01–09. Targets: lab LCP <=2.5 s, CLS <=0.1, interaction latency <=200 ms for representative interactions (field INP p75 <=200 ms only if enough real data A); initial compressed JS aim <=500 KiB per core route A baseline; test mobile 360x800 and desktop 1280x800 with declared throttling/network, five runs per route, report median and range; no horizontal page overflow at 320 CSS px except intentionally scrollable accessible regions. WCAG 2.2 AA-oriented target for core flows, contrast >=4.5:1 normal text and >=3:1 large text, visible focus, no keyboard traps, zero critical/serious automated accessibility violations plus manual keyboard and screen-reader checks. No claim formal compliance from automated tests. P1 bundle optimization and expanded browser/device testing.
Acceptance: catalogue, player, cart, workspace/panel, quiz, roadmap, support, approval and memory controls usable; malformed blocks safe fallback; 100 streamed messages fixture scroll/stop responsive; reconnect reconciles state without double submission; playback not disrupted by opening assistant. Edge: slow device, long table/graph, screen-reader event flooding, safety buffering. Exclude third-party video transfer from app bundle metrics; measure separately.

### NFR-017 — Observability, logging and traceability (P0/P1)
Implement real Langfuse traces/scores plus structured sanitized application logs, cross-service correlation, usage/latency/error metrics and minimal operational dashboard. Why/learning: distributed tracing, SLI and root-cause analysis. MOD-01–09. Targets: 100% critical workflow test executions correlate request/trace/action IDs, >=95% admitted AI traces complete under healthy telemetry; capture provider/model/prompt version, timings, steps, tool/retrieval/graph/memory mode, tokens, outcome, retry/fallback and evaluation references; no hidden reasoning or raw secrets. Telemetry overhead p95 <=100 ms synchronous or <=5% total latency target; buffer bounded (initial <=1000 events or 10 MiB, whichever first), count dropped events, do not block business operations. Audit evidence for transactions independent and durable. P1 basic alerts when repeated failures/quota threshold/latency regressions observed, no full monitoring stack required.
Acceptance: real multi-agent trace through NestJS, approval resume, graph and memory spans, quota/timeout/cancellation; simulated collector failure preserves safe business outcome and records degradation; redaction fixtures pass; no misleading trace completeness. Edge: high-cardinality metadata, telemetry storage and sensitive content; minimize fields, separate audit from debug logs.

### NFR-018 — Maintainability, modularity, extensibility (P0/P1)
Implement clear logical capability boundaries, shared auth/business interfaces, provider adapter boundaries where practical, typed validated contracts, versioned prompts/config, documented dependencies and decisions. Why/learning: modular system design and change isolation. All modules. Targets: 100% P0 requirements linked to tests or explicit unresolved gap; every public service/tool interface documented with failure semantics; all new critical business mutations have deterministic validation tests; no duplicate independent auth/commerce/memory engines; no mandatory service per agent. P1 demonstrate swapping model/config or adding a capability without modifying unrelated business logic, with regression tests. A exact interfaces, framework responsibilities and repository structure.
Acceptance: onboarding runbook, dependency map, lint/type checks and focused tests; review two representative changes (provider/config, new capability) for isolation; no unapproved architecture or paid dependency. Edge: premature abstraction vs duplicate code; extract only shared stable behavior, document exceptions.

### NFR-019 — Automated testing and regression prevention (P0/P1)
Implement deterministic unit/integration/contract/E2E tests, provider mocks and separate real integration/evaluation smoke tests; CI checks within verified free limits. Why/learning: test pyramids, fault injection, stochastic regression. All modules. Targets: >=80% line coverage for new critical deterministic business/security modules, >=70% new deterministic application code overall (A baseline; not a substitute for assertions); 100% P0 safety invariants covered; fast deterministic CI <=10 min target, full deterministic suite <=20 min; AI smoke 5–10 representative cases on relevant changes within reserved quota; full benchmark before major release/on demand. Regression gate: no critical failures; no semantic quality decline >0.03 absolute normalized score versus approved baseline without reviewed exception; p95 latency regression >20% triggers review on comparable environment. Missing required evaluation blocks release readiness, not counted as pass; distinguish flaky provider vs reproducible failure.
Acceptance: inject known regression, unauthorized tool and duplicate event, CI fails; verify real GraphRAG/Mem0/Langfuse/RAGAS integrations when required; mock-only not sufficient; previous known-good version recoverable. P1 expanded browser/load/chaos regression. Edge: quota exhaustion, flaky judge, coverage gaming; deterministic tests frequent, real evaluations selective, document incomplete evidence.

### NFR-020 — Deployment readiness and resource efficiency (P0/P1)
Implement reproducible build/config, environment separation, health/readiness checks, secret injection, versioned artifacts and documented rollback; no final platform choice. Why/learning: release engineering, configuration and operational readiness. All modules. Targets: fresh lean local setup <=30 min excluding first download/network, warmed start <=2 min; health endpoint p95 <=500 ms; deployment smoke <=5 min after ready; application rollback <=15 min on reference environment (A host/migrations); no required paid infrastructure; bounded workers, logs and storage. P1 automated versioned deployment and rollback drills where free host supports. A verify hosting sleep, persistent storage, RAM, bandwidth, quota, TLS, no billing and actual deployment feasibility; if no suitable zero-cost hosting, local demo is valid with explicit limitation, not claim deployed service.
Acceptance: clean environment reproducible, missing required secret fails safely, readiness reflects required dependencies, optional AI failures do not mark conventional service unavailable, smoke auth/catalogue/AI/transaction test mode, recover prior version with compatible data or documented forward repair. Edge: destructive migration, cold start, ephemeral disk; backup before destructive change, avoid unsafe rollback. No Kubernetes, service mesh or multi-cloud.

### NFR-021 — Backup, disaster recovery and retention (P0/P1)
Implement documented encrypted/exportable backups of authoritative business and user records, essential config (no secrets in repo), evaluation fixtures and source provenance; derived indexes rebuildable. Why/learning: restore verification, RPO/RTO and deletion-safe recovery. MOD-01/02/03/04/05/06/07/08/11. Targets: daily backup when demo environment operational and before destructive change; RPO <=24 h and RTO <=4 h for reference dataset in controlled restore drill; these are disaster targets, not zero-loss guarantee. Verified financial events after restore must reconcile with provider; no resubmission of unknown transactions. P1 automate backup where free and test restore monthly while project active; P0 at least one actual clean restore before release. Store separate from source failure domain where feasible and free; if same disk only, disclose disaster limitation and use encrypted separate available storage before claiming DR.
| Data class | Proposed retention / handling |
|---|---|
| User conversations | until user deletion/account policy; no arbitrary age purge |
| Active memory | until deletion, supersession or scoped expiry; opt-in assumption |
| Deleted memory/chat active copies | logical exclusion immediately; physical cleanup <=24 h healthy, pending if failed |
| Raw debug logs / sanitized operational logs | avoid raw content; sanitized logs 14 days |
| Redacted traces/evaluation execution records | 30 days; synthetic versioned fixtures/results may persist if no personal data |
| Backups | rolling <=30 days, encrypted; deletion suppression applied before restoring access |
| Guest session context | <=24 h after inactivity, subject to session design |
| Financial audit, orders, support and assessment records | A: business/legal policy and provider replay needs; no automatic deletion based on chat/trace TTL |

M: forgotten/revoked data cannot reappear from restoration or replay; retain minimal deletion markers for longest relevant replay/backup window without forgotten text; verify provider retention/deletion capability separately; do not promise deletion from systems beyond control. Acceptance: restore into isolated environment, verify counts/checksums and representative flows/ownership, rebuild derived indexes, apply deletion ledger before access, reconcile financial state, measure RPO/RTO; simulate failed backup and alert/log. Edge: backup encryption key loss, stale snapshot, provider divergence, media storage volumes (MOD-11 A). No multi-region replication or enterprise DR platform.

### NFR-022 — Zero-cost and single-developer feasibility (P0; P1 optimization; P2 future)
Implement dependency/cost inventory, quota-aware profiles, incremental delivery, explicit free-mode verification and small repeatable acceptance suites. Why/learning: engineering tradeoffs and realistic capacity planning. All modules. M: ₹0 incremental infrastructure/API spend, no paid fallback, no real-money financial workflow, no unapproved subscription or hardware purchase; existing personal subscriptions not proof of API entitlement. Targets: every dependency has documented purpose, license, free limits, data terms, operational burden and fallback; one developer can reproduce core workflows from runbook; weekly maintenance target <=2 h excluding feature development/benchmarking (measure after stabilization); no mandatory always-on full local stack. P1 optimize biggest measured bottlenecks, not technology count. A actual availability of free provider/hosting/embedding/guard/telemetry plans and local footprint; if absent, document feature blocked/degraded, seek owner decision rather than silently replace approved capability or pay.
Acceptance: inventory and billing controls reviewed, quota exhaustion exercise no paid call, clean demo reproducible, actual mandatory technology integration verified in appropriate profile or marked incomplete. Edge: free plan changes, provider privacy constraints, hardware limits; prefer safe local/fixture mode and staged verification. P2 scale/paid infrastructure only after explicit owner approval and measured demand.

## 5. Cross-cutting business rules
- BR-NFR-001: Safety, privacy, authorization, verified financial facts and approved business rules override latency and cost targets.
- BR-NFR-002: NestJS authority and test-mode payments unchanged; no direct agent business DB mutation.
- BR-NFR-003: Shared budgets include child agents and retries; cancellation stops new actions, not committed effects.
- BR-NFR-004: No paid dependency, fallback or deliberate quota circumvention.
- BR-NFR-005: Do not label degraded graph retrieval as GraphRAG, unsupported answer as grounded, pending transaction as success, or incomplete test as passed.
- BR-NFR-006: Retention/deletion applies to derived copies, caches, evaluation and restore; business records separate; MOD-06 assumptions pending review.
- BR-NFR-007: No benchmark, resume or interview claim without measured reproducible evidence.
- BR-NFR-008: No new refund policy, access-revocation timing, compensation permission or approval expiry implied by performance limits.

## 6. Module dependencies and learning map
| Module | Primary requirements and evidence |
|---|---|
| MOD-01 Unified Assistant | NFR-002–007/009/017: routing, streaming, cancellation, shared budgets |
| MOD-02 Discovery/GraphRAG | NFR-011/013/014: hybrid ablations, multi-hop evidence, strict constraints |
| MOD-03 Tutor | NFR-002/010/013/014/016: grounding, quiz validity, grading, protected content and recovery |
| MOD-04 Support | NFR-009/010/014/015: diagnosis, escalation, authorized ticket lifecycle |
| MOD-05 Transaction | NFR-004/009/010/015/017/021: approval, test-mode invariants, reconciliation, audit |
| MOD-06 Memory (proposed) | NFR-005/012–015/021: consent, retrieval, correction, forgetting |
| MOD-07 Evaluation/Observability | NFR-013/014/017/019: real RAGAS/Langfuse, regression evidence |
| MOD-08 Security | NFR-004/006/010/012/015/017/021: defense in depth, guard availability, no leakage |
| MOD-09 Frontend | NFR-001/003/009/016: responsive safe generative UI, state and accessibility |
| MOD-11 Ingestion (future spec) | NFR-006/008/011/015/021/022: batch quota, source versioning, authorization, retention, rebuild; media/transcription-specific targets deferred |

## 7. Production-oriented versus overengineering
| Implement now (P0) | Only with evidence (P1/P2) / excluded |
|---|---|
| Shared deadlines, admission, quota accounting | Distributed rate-limit cluster only if multi-instance need |
| Durable transaction state, idempotency, reconciliation | Generic distributed transaction coordinator, event sourcing not mandatory |
| Logical modular agents | Service per agent, Kafka, service mesh, Kubernetes not required |
| Langfuse and focused structured logs | Redundant Prometheus/Grafana/SIEM solely for portfolio not required |
| GraphRAG, hybrid, real memory with bounded context | Custom trained reranker/LLM, massive graph clusters, vector sharding not required |
| Deterministic CI and selective semantic evaluation | Continuous large judge runs, custom evaluation microservice not required |
| Tested backups and rollback | Multi-region active-active, contractual 99.99% SLA not required |
| Accessible validated generative UI | Separate frontend per agent, arbitrary generated code not allowed |

## 8. Acceptance checklist and release evidence
- [ ] NFR-001–003 measured with stated workload and real streaming.
- [ ] NFR-004–006 enforce cumulative budgets and no paid fallback.
- [ ] NFR-007–009 mixed load, lean profile and fault isolation tested.
- [ ] NFR-010 transaction invariants, reconciliation and restart recovery pass.
- [ ] NFR-011 retrieval ablations and actual graph evidence documented.
- [ ] NFR-012 memory consent, deletion and restore anti-resurrection tested after approval.
- [ ] NFR-013/014 versioned benchmark and real quality scores recorded; critical gates pass.
- [ ] NFR-015 adversarial suite, benign controls and privacy checks pass.
- [ ] NFR-016 responsive and accessible key flows tested.
- [ ] NFR-017 correlated traces and independent audit verified.
- [ ] NFR-018/019 maintainability, coverage and regression gates checked.
- [ ] NFR-020 clean setup/deployment or documented local-only limitation, rollback tested.
- [ ] NFR-021 backup restore and deletion suppression tested.
- [ ] NFR-022 dependency/cost inventory and single-developer feasibility reviewed.

Evidence register template: requirement ID | target/classification | test/fixture ID | environment and version | sample size | measured outcome | pass/fail/incomplete/not applicable with reason | evidence location | deviation/owner approval. All entries currently unverified. P1/P2 do not block P0 unless an approved essential requirement depends on them. Missing P0 proof blocks claiming full P0 acceptance; local demo can be explicitly partial.

## 9. Pending decisions and assumptions
Independently proposed: workload sizes, latency/TTFT budgets, per-run ceilings, token/quota allocations, queue caps, local resource targets, evaluation dataset sizes and gates, retention windows, backup/recovery objectives and selective test strategy. These proposed decisions were approved as the requirements baseline on 2026-12-17; provisional targets still require calibration. Reference hardware is historical and must be verified. Free providers and actual model limits/terms not verified. 99%/95% availability aspirations apply only to explicitly monitored operating windows and are not contractual or measured. No architecture/transport/schema/model selection, exact approval lifetime, payment replay TTL, support/refund policy or access/assessment retention rule finalized. Retention and deletion windows require review of business/privacy obligations and provider feasibility. MOD-06 approval metadata remains unresolved; do not implement its assumptions as approved until owner review. MOD-11 will determine media/transcription/ingestion sizes, formats and workload budgets. Audit may revise numeric targets, but never waive mandatory security/financial/zero-cost invariants without explicit scope decision. Document target revisions with baseline, reason, tradeoff and approval before claiming acceptance.

## 10. SDD and implementation-agent instructions
Generate proposed specifications without routine preapproval per latest owner instruction; ask only for critical ambiguity or consequential decisions that prevent safe specification. After MOD-11, consolidate product vision and unresolved business decisions, perform designated source audit, verify free provider and hardware constraints, benchmark current baseline, finalize NFR targets with owner, then define architecture and technical designs, roadmap, implementation and tests. Do not implement from this approved requirements file alone; complete the audit and technical design first. Preserve functional rules and trace requirements; do not remove genuine GraphRAG or other intended integrations just to meet speed or resource targets. Report unavailable dependency and alternatives. Do not fabricate benchmark measurements, pass status or resume claims.

## 11. Change history
| Version | Date | Description | Status |
|---|---|---|---|
| 0.1 | 2026-12-17 | Initial quantitative proposal based on supplied MOD-01–09 and project constraints | Proposed — Pending Review |

| 1.0 | 2026-12-17 | Owner approved MOD-10 requirements baseline; provisional targets and unresolved dependencies retained | Approved |

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-08, P2-09, P2-11, P2-12 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `NFR-012`, `NFR-021`. Verify that personalization off leaves ordinary session context and authorized progress working. Prove immediate logical exclusion, safe restore and traceable cleanup. Use reviewed synthetic cases and reset disposable run state. Gate affected release on purpose-based retention periods for order, support and assessment records and verified provider deletion capabilities.
- `NFR-013`, `NFR-014`, `FR-EO-017`. Retain the 150-case MOD-07 planning view and separate MOD-10 minimums of at least 100 distinct semantic, 30 transaction and 40 adversarial cases with the existing domain allocations, ≥20% held out and ≥10 cross-domain unanswerable cases. Report distinct metrics at their existing calibration targets, including Recall@5 and @10 each ≥0.80, scoped relevant-memory precision ≥0.85, fixed-denominator memory Precision@5 ≥0.60, descriptive grading MAE ≤0.10 and rubric agreement ≥90%. Preserve independent denominators, thresholds and safety gates and disclose overlap and missing outcomes. No aggregate across unrelated measures.
- `NFR-006`, `NFR-008`, `NFR-009`, `NFR-020`–`NFR-022`. Use a scheduled local-first demo at zero incremental cost and benchmark one heavy workload at a time. Future cloud deployment remains eligible with verified suitable free-tier capacity, data terms and cost controls plus separate deployment authorization. Default external inputs to public or synthetic data and apply the MOD-08 gates before private data processing.
