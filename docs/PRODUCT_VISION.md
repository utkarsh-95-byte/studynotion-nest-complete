# StudyNotion AI — Product Vision

**Original version:** 0.1 | **Effective requirements:** [Phase 2 revision 1](#phase-2-approved-baseline--revision-1--2026-12-20) | **Date:** 2026-12-17 | **Document status:** Proposed consolidation — pending owner review
**Implementation status:** Unverified (all modules) | **Phase:** Product vision consolidation and audit preparation  
**Owner:** Utkarsh Raghuvanshi | **Repository:** https://github.com/utkarsh-95-byte/studynotion-nest-complete

## 1. Purpose, authority and interpretation

This document consolidates the approved product direction and the entire eleven-module scope into a single implementation-independent baseline. It does not amend an approved specification, authorize implementation, establish current code behavior, finalize architecture or make a deployment commitment. The original module specifications remain normative for their full requirements, acceptance criteria, rules, exclusions and priorities; the complete requirement index in Appendix A incorporates them by reference. In case of disagreement, record the conflict and obtain a decision rather than assuming this summary supersedes a specification. No repository inspection, live provider verification, implementation or benchmark was conducted for this phase.

Status vocabulary: **Approved** = recorded scope approval, not proof of implementation; **Proposed** = draft requiring explicit owner approval; **Assumption** = working hypothesis to verify; **Audit-dependent** = evidence required; **Design-deferred** = no final architecture/API/schema choice. P0/P1/P2 express product importance, not sprint order. Separate requirement approval from implementation evidence and target calibration.

### Approval and source baseline

| Module | Version | Requirement status | Recorded basis / qualification |
|---|---|---|---|
| MOD-01 — Unified AI Assistant | 1.0 | Approved | Approved v1.0 metadata; date not stated in source. |
| MOD-02 — Course Discovery and GraphRAG | 1.0 | Approved | Owner approval 2026-12-15. |
| MOD-03 — Adaptive AI Learning Tutor | 1.0 | Approved | Owner approval 2026-12-15. |
| MOD-04 — Intelligent Customer Support | 1.0 | Approved — functional scope; business gates remain | Owner approved functional scope 2026-12-16; policy/mutation gates remain. |
| MOD-05 — Autonomous Transaction Agent | 1.0 | Approved — functional scope; business gates remain | Owner approved functional scope and 14 decisions/clarifications 2026-12-16; refund execution gated. |
| MOD-06 — Memory and Personalization | 0.1 | Effective owner approval. Original label was Proposed — pending explicit approval. | Draft 2026-12-16. [AGENTS.md §4](../AGENTS.md#4-specification-driven-development) establishes effective scope. [Phase 2 clarification](requirements/reconciliation/DECISION_REGISTER.md#resolved-from-existing-evidence) applies to the historical approval statements below. |
| MOD-07 — Evaluation and Observability | 1.0 | Approved | Owner approved functionality 2026-12-16; evaluation targets are calibration targets; memory dependency does not approve MOD-06. |
| MOD-08 — AI Security | 1.0 | Approved | Owner approval 2026-12-16; conditional guard availability. |
| MOD-09 — Frontend and Generative UI | 1.0 | Approved | Owner explicit approval 2026-12-16; memory features dependent on MOD-06 review. |
| MOD-10 — Non-Functional Requirements | 1.0 | Approved baseline; numeric targets provisional | Owner explicitly approved baseline 2026-12-17; T targets subject to calibration; mandatory invariants retained. |
| MOD-11 — Course Content and Knowledge Ingestion | 0.1 | Effective owner approval. Original label was Proposed — pending explicit approval. | Separate module agreed 2026-12-15. Detailed v0.1 draft 2026-12-17. [AGENTS.md §4](../AGENTS.md#4-specification-driven-development) establishes effective scope. [Phase 2 clarification](requirements/reconciliation/DECISION_REGISTER.md#resolved-from-existing-evidence) applies to the historical approval statements below. |

All implementation statuses are Unverified. Available prior discussions corroborate the approval distinctions, but do not establish any missing approval by implication. MOD-06 and MOD-11 can be audited as proposed scope without promotion. Approving this consolidation does not by itself approve those modules unless the owner explicitly says so. In particular, their proposed defaults may not be silently implemented via dependent modules.

## 2. Product objective and professional learning goals

Transform the existing StudyNotion EdTech application into a production-oriented, agentic AI learning platform. Instead of an isolated chatbot, build a shared intelligence layer that helps learners discover what to learn, understand why, study with grounded guidance, track evidence of learning and safely complete platform tasks. Preserve conventional browsing, learning and commerce when AI is unavailable.

The project is a flagship personal portfolio and learning vehicle. Learn while implementing, understand the actual code and design trade-offs, and demonstrate engineering depth in interviews with reproducible artifacts and measured outcomes. The supplied resume describes StudyNotion as ongoing work ("Enhancing", "Designing"). It describes prior AI Invoice Auditor experience with LangGraph, Google ADK, MCP, A2A, enterprise ERP validation, RAG and HITL. Complement rather than duplicate that work: emphasize interactive GraphRAG, hybrid retrieval and ranking, learner modeling, grounded tutoring/assessment, customer-facing transactional reliability, context and memory engineering, evaluation, observability, secure generative UI and constrained tool execution. Use the professional reference for skills/targets only; do not include personal contact details or unsupported claims in public project docs.

Professional outcomes: explain real graph traversal and dependency validation; quantify sparse/dense/RRF/rerank/graph ablations; demonstrate longitudinal personalization only after its approval; evaluate tutor correctness and uncertainty, trace end-to-end agent decisions without private reasoning, prove idempotency/recovery and authorization in test-mode commerce, and explain trade-offs between model quality, latency, quota and system resources. Produce readable tests, runbooks, decision records, diagrams at design stage, and interview demonstrations tied to commits and measured evidence.

## 3. Product vision, target users and value

**Vision:** An evidence-driven learning journey from discovery to mastery-oriented practice, supported by one conversational assistant that can reason over educational relationships and perform only authorized actions. Learning advice and model inference are not authoritative platform state, and no mastery, certification or employment guarantee is implied.

| Persona | Value / initial capability | Boundary |
|---|---|---|
| Guest | Public catalogue discovery/comparison and general platform guidance using current request context. | No private profile, saved personalized plan, paid lesson, student transaction or private memory access. Guest history may be session-based. |
| Authenticated student | Personalized recommendations, prerequisite/skill-gap analysis, persistent roadmaps, enrolled-course tutor, quizzes, feedback, support cases, approved test-mode purchases/refunds; own conversation management. | Own authorized resources only; no independent financial authority from chat; persistent memory controls depend on MOD-06 approval. |
| Instructor | Existing course-management workflows to preserve; public discovery. Proposed MOD-11 adds own-asset ingestion/correction/status controls. | Instructor-specific AI agent, analytics and automatic course authoring are future/excluded; no private student memory by role alone. |
| Authorized human support operator | Scoped ticket investigation, lifecycle and escalation dashboard (MOD-04). | No unrestricted financial mutations, private chat access or AI admin powers; exact permissions require business design. |
| Developer/authorized operator | Maintain taxonomy, evaluate, inspect redacted traces, manage incidents and test fixtures. Proposed ingestion review under MOD-11. | No unrestricted production data, no privilege escalation from role or trace access. |
| Administrator | Existing authorized platform operations and public AI discovery; future platform AI analytics. | No dedicated admin AI agent in initial scope; no automatic access to private conversations or paid content. |

## 4. Functional scope and priorities

The following product summaries preserve module boundaries. Appendix A lists every functional and NFR ID, including mixed priorities and proposed requirements, and the precise source range; detailed acceptance criteria remain in the original files.

### MOD-01 — Unified AI Assistant (approved)
One assistant across full-screen workspace, global collapsible panel and course-player tutor. P0 persistent authenticated conversations (create, automatic title, history, continue, rename/delete, ordering, cancel, isolation), automatic single/multi-intent routing, dynamic bounded task planning and delegation, page and conversation context, structured validated responses, streaming/meaningful execution status, concise clarification, operation-specific approvals, safe failures and backend role/ownership checks. P1 search, regenerate/edit with consistent history, response feedback. P2 instructor/admin AI agents. No manual agent selection; logical capabilities do not require separate deployed services.

### MOD-02 — Discovery and GraphRAG (approved)
P0 natural language discovery with strict vs flexible filters; sparse+dense search, RRF and reranking; personalization and course comparison; evidence-labeled student skills/profile; canonical educational graph (courses, skills, concepts, goals, roles, technologies, learning units when available); curated and AI-assisted population with aliases, provenance, validation and synchronization; actual multi-hop prerequisite analysis, skill gaps, dependency-aware GraphRAG paths, persistence and dedicated roadmap dashboard; interaction-driven adaptation and approval of material revisions; explainable structured results. Mandatory dependencies are not inferred from relatedness; cycles bounded/detected; prerequisites advisory for purchases; already owned courses reused and incremental cost deduplicated; unknown data or infeasible constraints disclosed, coverage gaps retained. P1 validated alternative paths, feedback, bounded graph explorer. P2 collaborative filtering only with evidence and future review.

### MOD-03 — Adaptive AI Learning Tutor (approved)
P0 course/lesson-aware tutoring, authorized course-grounded answers/citations, explanation adapted to learner, personalized validated quizzes, attempt lifecycle and history, deterministic objective grading and rubric-based descriptive evaluation, feedback, weak concepts and misconception detection, graph-grounded prerequisite diagnosis, evidence-aware progress and qualitative mastery, revision/practice, MOD-02 path integration, contextual player and structured learning UI, paid content protection and recovery. Do not invent numeric mastery or overwrite platform completion; unsupported or unavailable content is disclosed; no fake timestamps. P1 diagnostic assessments, adaptive quiz difficulty, hints/teach-back, spaced repetition, flashcards/summaries, additional non-executable formats and timed assessments, personal mastery graph overlay. P2 executable coding (separate approval/security), multimodal tutoring, advanced knowledge tracing. MOD-11 supplies ingestion/timestamps if approved; approved tutor can use available authorized sources without pretending the ingestion pipeline exists.

### MOD-04 — Intelligent Customer Support (approved functional scope)
P0 classify issues, retrieve approved versioned policies, dynamically investigate with scoped business tools, evidence-based diagnosis and troubleshooting, payment/pending/verification, pricing/enrollment, playback/progress/access/AI issues, account/profile guidance, preliminary refund eligibility and order/payment/refund status, controlled resolution, consent-based native tickets, lifecycle, severity and human escalation/dashboard, context continuity and structured status. Distinguish facts, probable diagnoses and unknowns; only explicitly permitted scoped mutations. P1 client diagnostics (consent/minimization), duplicate ticket detection, reviewed sanitized historical resolution retrieval, diagnostic dependency modeling and effectiveness feedback. P2 incident correlation/proactive monitoring subject to scope amendment; no separate support graph or paid helpdesk required. Refund policy, account changes, reconciliation permissions and operator rules remain gates.

### MOD-05 — Autonomous Transaction Agent (approved functional scope)
P0 intent/reference resolution, autonomous constrained planning, conversational cart, single/multi-course purchase, authoritative eligibility/pricing/snapshots, operation-bound proposals and approval, Razorpay test checkout, durable separate order/payment/enrollment/refund state, secure verification/callbacks/webhooks and replay protection, postcondition-verified entitlement and purchased-item-only cart cleanup, refund preparation/eligibility/execution/lifecycle (blocked until policy), idempotency/concurrency, distinct duplicate payments, verified narrow reconciliation, safe uncertain-outcome recovery, Saga principles and explicit compensation, cancellation/expiry/changed terms, AI-independent processing and shared conventional/AI commerce, multi-agent collaboration, context, structured UI, financial security, audit evidence and deterministic tests. P1 budget-aware cart optimization, refund/repurchase planning, memory personalization (MOD-06 gate), periodic deterministic reconciliation, enhanced audit timeline/failure simulator and advanced refund combinations. P2 future expansion only. See Section 7 for recorded owner decisions and gates.

### MOD-06 — Memory and Personalization (proposed)
Proposed P0 shared short-term/working and persistent semantic memory (Mem0), memory extraction/admission, scoped recall, context selection, profile/preferences and knowledge-gap continuity, cross-conversation/agent sharing, consolidation/deduplication, conflict/temporal validity, forgetting, owner controls and privacy. Proposed opt-in/off by default; guest session-only, no automatic guest migration; current task constraints override memory for that task; source lineage, correction, logical exclusion and anti-resurrection, no separate domain-record ownership. Proposed P1 explainable personalization, richer consolidation/retention, episodic summaries, teaching strategy, temporary mode/export, personal mastery overlay; P2 research. Conversation persistence, existing learning evidence and deterministic authorization required by approved modules remain approved independently. Detailed consent/source deletion behavior is not approved as MOD-06; dependent requirements need review before execution.

### MOD-07 — Evaluation and Observability (approved)
P0 centralized Langfuse tracing, distributed correlation, execution and latency/token metrics, applicable RAGAS, hybrid/ranking and graph evaluation, recommendation/roadmap, tutor/assessment, support, tool and transaction evaluation, memory evaluation conditional on implemented scope, context evaluation, deterministic checks, calibrated semantic judging, hallucination checks, versioned benchmark datasets, baseline ablations, prompt versions, regressions, dashboards/failure analysis. P1 feedback/effectiveness, trace-to-regression, counterfactuals, deeper context/judge/ablation/quality-resource analysis. Synthetic/reviewed datasets, raw failures, denominators, held-out cases and versioned reproducibility; no claim of improvement without controlled measurement. Memory-specific tests remain dependency-gated.

### MOD-08 — AI Security (approved)
P0 conditional Lakera Guard; direct/indirect injection and jailbreak resistance; trust-aware context; registered bounded typed tools, least privilege and role/resource checks; cross-user isolation; sensitive data and secret protection; knowledge/graph integrity and persistent memory security; authenticated scoped handoffs, constrained planning, approval integrity, financial and assessment integrity; validated output and UI, shared resource budgets, telemetry, adversarial release gates, supply-chain/provider trust. P1 richer classifiers, quarantine/review/diffs, incident analysis, containment and expanded adversarial tests. Classifier failure or bypass never grants authority. No arbitrary tool, code, URL, SQL or Cypher execution by model.

### MOD-09 — Frontend and Generative UI (approved)
P0 incremental modernization, three assistant surfaces, conversation lifecycle/stream/cancel/recovery; validated registry of reusable cards, comparisons, roadmap and revision UI, dependency evidence, skill/progress, contextual tutor, quiz/history, feedback/revision, support/ticket/operator views, transaction proposals and state recovery, authorized citations, graceful degradation, safe actions, responsive accessible UI and authorized operational visibility. P0/P1 memory UI is explicitly MOD-06-dependent; timestamp seek requires real MOD-11-compatible anchors. P1 cosmetic polish, advanced history, graph explorer/mastery overlay, alternatives, advanced assessment artifacts, diagnostics, richer feedback and failure analysis; P2 future advanced experiences. Existing routes and non-AI workflows preserved; no arbitrary HTML/JS.

### MOD-10 — Non-functional requirements (approved baseline)
22 NFRs cover conventional/AI latency, streaming/TTFT, bounded execution, token and quota accounting, concurrency and local resources, reliability, financial consistency, retrieval/memory performance, evaluation and quality, security, frontend UX, observability, maintainability, testing, deployment, backups/deletion and feasibility. Safety, correctness and zero spend are mandatory; numbers are provisional calibration targets unless marked mandatory/audit-dependent. See Section 9 and Appendix A; no benchmark was run.

### MOD-11 — Course Content and Knowledge Ingestion (proposed)
Proposed P0 authorized course/section/lesson organization and instructor controls, video storage/delivery, digital documents, automatic ASR with timestamp anchors, transcript cleaning/correction, document parsing, comparative chunking, dense/sparse indexing, graph extraction/sync, source version/provenance/quality gates, timestamp and document citations, authorized consumption, incremental idempotent re-indexing, durable bounded job state/cancel/recovery, ACLs, injection/poisoning/file safety, logical exclusion and derivative invalidation, evaluation/observability/resource admission. Proposed publication separate from AI readiness, use licensed or original content, no student shared-corpus uploads, bounded ordinary background processing not autonomous AI agents. P1 adaptive streaming, scanned documents/OCR, advanced segmentation/enrichment and deterministic scheduled maintenance; P2 advanced media. Twelve proposed supplementary NFR-KI targets cover corpus, upload/resource/storage budgets, ASR/job timing, quota, freshness, retrieval, integrity, trace and maintainability. Neither hosting provider nor actual availability is established. Existing content readiness is audit-dependent; do not equate a manual transcript with verified automatic ASR.

## 5. Core end-to-end workflows

| Workflow | Expected product behavior and boundary | Requirements |
|---|---|---|
| Public discovery | Ask by topic/budget, retrieve hybrid catalogue, validate published eligibility/strict constraints, compare verified cards, show missing/no-result cases. Authentication for private personalization. | MOD-01/02/08/09 |
| Personalized path | Resolve goal and evidence, graph traversal for direct/indirect prerequisites, gap analysis, rank eligible owned/new courses, validate order and budget/time, present evidence and gaps, save only on explicit request. | MOD-01/02; MOD-03/06 evidence when available |
| Reassess roadmap | Refresh authoritative progress/price/access on interaction, distinguish routine status from proposed material change, accept/reject revision; preserve completed records. No scheduled AI agent or purchase. | MOD-02/03/09 |
| Enrolled tutor | Resolve course/lesson/playback context and access, retrieve evidence, teach at suitable level, cite authorized source/anchor or disclose unavailable data, generate quiz, validate attempts and grade; weak concept informs revision and proposed path adaptation. | MOD-01/03/02/08/09; MOD-11 proposed sources |
| Support | Clarify complaint, retrieve applicable policy, inspect owned records, diagnose with evidence, safe troubleshooting, permitted resolution or consent-based native ticket/escalation. Preliminary eligibility/status is not refund execution. | MOD-01/04/05/08/09 |
| Purchase | Discovery optional; resolve complete selection; check entitlement/current price/eligibility; explicit bound approval; test checkout; provider verification; enrollment/postconditions; cart cleanup; recover pending/uncertain states. | MOD-01/02/05/08/09/10 |
| Refund | Support may explain policy; transaction capability validates exact owned purchase, remaining balance, applicable approved policy and consequences; operation-bound approval; test provider execution and verified status/access consequences. Block execution if policy unresolved. | MOD-04/05/08/09 |
| Cross-session recall | Proposed opt-in learner preferences relevant across capabilities; user correction/deletion; no stale facts or financial authority from memory. Core flows use current declared context/authoritative data if unavailable. | MOD-06 proposed; MOD-01/02/03/07/08/09 |
| Content lifecycle | Proposed instructor-owned authorized asset → validate rights/limits → store/process → ASR/parse → chunk/embed/index/graph with provenance → quality/access validation → activate version → authorized cite; correction/delete/revoke excludes old derivatives, cleanup tracked. | MOD-11 proposed; MOD-02/03/08/10 dependencies |
| Failure/recovery | Model/provider/graph/tool/stream outage, invalid output or cancellation yields accurate status and verified partial results; no blind financial retry; initiated financial processing survives AI outage. | MOD-01/05/07/08/09/10 |

## 6. Cross-module dependencies and ownership

| Capability / source of truth | Owns | Consumers / dependency rule |
|---|---|---|
| Existing NestJS business domain (agreed direction) | Verified identity/roles, resource access, course lifecycle, prices, cart/orders/payment/refund, enrollment, applicable profile/progress. | All AI reads/actions via authorized interfaces; indexes, memory, UI and LLM never override. Audit to identify actual reusable services. |
| MOD-01 | Conversation history, intent routing, task execution context, approvals UX, structured response and status coordination. | All conversational capabilities; does not own business records or general persistent memory. |
| MOD-02 | Catalogue retrieval, educational graph and graph-derived learning advice, skill-gap analysis and saved paths. | MOD-03 diagnosis/feedback, MOD-05 recommendations, MOD-09 rendering; usable with declared skills and available metadata before MOD-06/11. |
| MOD-03 | Assessment attempts, scoring/evidence, mastery estimates and learning recommendations. | MOD-02 uses evidence not duplicate quiz engine; MOD-06 proposed stores relevant references, never authoritative assessments; needs authorized content and progress. |
| MOD-04 | Policy retrieval for guidance, investigation, cases and human escalation. | MOD-05 executes transactions; shared status and controlled reconciliation; not a second transaction engine. |
| MOD-05 | Transaction planning/approval integration and verified execution workflow via business authority. | MOD-04 investigation/status, MOD-09 UI; durable state survives assistant failure/deletion. |
| MOD-06 (proposed) | Shared general personalization, admission, recall and evidence references. | No ownership of conversations, assessments, tickets, plans, transactions; use existing approved context without it. |
| MOD-07/08 | Shared tracing/evaluation and defense in depth, respectively. | All modules; integrate progressively; deterministic authority outside model. Memory/ingestion-specific suites await applicable scope. |
| MOD-09 | Shared secure interactive presentation, lifecycle and navigation. | All user-facing domains; no client-only authority; avoid duplicate conversational interfaces. |
| MOD-10 | Shared measurable quality, resource, safety and recovery expectations. | All modules; calibrate numbers post-audit, preserve mandatory invariants. |
| MOD-11 (proposed) | Authorized content processing, versioned sources, derived index/graph provenance and lifecycle. | MOD-02 catalogue graph can start from metadata; MOD-03 content grounded when available; MOD-04 policies remain authoritative reviewed sources, not arbitrary course text. MOD-08 checks cross derivatives. |

These are logical responsibility boundaries, not selected service topology. Existing agreed coarse direction: retain NestJS business backend and React/TypeScript; introduce separate Python/FastAPI AI capability. No final service count, agent framework allocation, API/DB/storage/schema/transport or deployment design is implied.

## 7. Consolidated business rules and policy decisions

- Authority: authenticate actor, resource ownership and current entitlement on backend; authorize retrieval before private data enters model context, recheck before action/citation; effective permission is user × capability × task × resource × required approval × policy. Admin/supervisor/model cannot bypass this.
- Grounding: current authoritative facts beat graph/search/memory; no fabricated facts, citations, prices, results or success. Distinguish self-report, assessment evidence, verified domain facts and inferences. Strict constraints cannot be silently relaxed; unknown is not missing; completion is not mastery.
- Domain ownership: plans and chat never buy/refund, create enrollment, change policy or overwrite assessment/business facts. Support investigates; transaction agent executes only permitted actions. Preserve existing conventional functionality and verified records.
- Approval: authenticated, resource/terms/action-specific, expiring, auditable; reject/modify/expire requires revalidation and fresh approval when applicable; repeated approval must not duplicate effects. No raw credentials or real-money operations. Cancellation stops new work, not already committed effects.
- Commerce: authoritative pricing and historical actual paid allocations; validate complete selection; no silent split/substitute. Verified payment before paid entitlement; postconditions before completion; preserve independent legitimate access. Unknown external effects reconciled before retry. Financial records persist independently of AI/chat.
- Learning: actual graph evidence and validated mandatory ordering; relatedness not prerequisite; no new mandatory purchase or lesson restrictions, no inventing gaps or external links; existing authorized courses reused; explicit saved-plan changes accepted; progress preserved.
- Privacy and deletion: approved security requires isolation, current entitlement and non-resurrection of forgotten/revoked data where applicable; exact MOD-06 consent/source rules and MOD-11 derived artifact retention remain conditional. Never delete legally/operationally required domain records merely because conversation deleted; exact policy pending.
- Cost/resilience: ₹0 incremental spend, bounded shared execution, accurate partial/degraded status, no duplicate stacks or unapproved paid fallback.

### Confirmed MOD-05 owner decisions (do not reopen without evidence)


| Decision | Approved outcome |
|---|---|
| Refund policy | Defer to business-rule design; block refunds until applicable policy exists |
| Multi-course refunds | Individual course and whole-order support |
| Refund access | Defer access timing and progress retention until policy defined |
| Pre-checkout price change | Fresh approval |
| Reconciliation | Narrow verified enrollment recovery allowed |
| Compensation | Explicit authorization required |
| Periodic jobs | P1 deterministic reconciliation subject to design |
| Post-initiation price | Honor valid initiated terms |
| Multi-course validation | Complete selection before payment; recover missing entitlements afterward |
| Partial amounts | Policy-required deductions P0; advanced discretionary workflows P1 |
| Cart cleanup | Purchased items only, idempotent and concurrency-safe |
| Distinct duplicate payments | Record, verify, prevent duplicate entitlement and investigate; no automatic refund |
| AI independence | Initiated financial processing survives AI outage or conversation deletion |
| Shared commerce | Same authoritative conventional and AI business services |



The exact refund window, policy/version precedence, course usage eligibility, deductions, exceptions, permitted operators, access revocation/suspension timing, progress retention, checkout validity and exceptional compensation policy remain unresolved. Refund execution is **blocked**, even in test mode, until policy and consequences are approved. Core narrow verified enrollment recovery is approved in principle; explicit allowlist/risk/approval still required. Account modification and enrollment cancellation are not blanket grants simply because MOD-01 lists them as approval-sensitive.

## 8. Technology objectives, constraints and anti-overengineering

| Objective | Target, not final allocation |
|---|---|
| Graph-grounded retrieval | Neo4j, Cypher, genuine GraphRAG, graph provenance and multi-hop dependency reasoning; graph must contribute retrieved evidence, not simply be present. |
| Advanced RAG | Sparse/dense retrieval, RRF, reranking, metadata/ACL filters, controlled fallback and ablations. Qdrant candidate; actual stores/models/algorithms deferred. |
| Agentic AI | AGNO is a primary learning target; LangGraph/LangChain may be reused where justified; supervisor, dynamic planning, tool use, context, HITL, bounded execution; avoid using multiple frameworks for same job. |
| Memory | Mem0 intended target; detailed lifecycle MOD-06 proposed. |
| Quality/security | Real Langfuse and RAGAS integrations where applicable; Lakera Guard conditional on free entitlement/privacy; deterministic security mandatory regardless. |
| UI/business | React/TypeScript modernization; NestJS authority; separate Python/FastAPI AI direction; shared conventional/AI business interfaces. |
| Infrastructure | MongoDB, Redis, Docker, Qdrant and prior MCP/A2A experience candidates to reuse if needed; not mandated to add every stack component. No automatic adoption of Invoice Auditor architecture. |
| Ingestion (proposed) | ASR, document parsing, versioned hybrid indexing and knowledge lifecycle; no provider selected. MOD-11 source provider examples are historical research, not current account entitlements. |

Single developer, ₹0 incremental infrastructure/API spend, no paid fallback or quota circumvention; actual free-tier provider quotas/licensing/data terms and account billing controls must be checked. Existing personal subscriptions do not prove API entitlement. No mandatory always-on full stack, GPU or paid hardware; run targeted local profiles and controlled representative datasets. Historical host ~8 GB RAM / WSL 3 GB cap requires audit confirmation, not assumption. Existing availability 4–5 hours/day until Dec 22 2026 per project context, no fixed overall deadline; use Codex in VS Code for complex work while available and Antigravity for simpler UI/docs if still appropriate. Deployment decision deferred; prioritize quality, learning and incremental testable delivery.

Initial exclusions (all original module exclusions continue to apply): real-money, standing/unattended financial authorization, unapproved compensation, subscriptions/wallet/EMI, autonomous scheduled LLM/background agents, unrestricted browsing/scraping or arbitrary external video downloads, arbitrary code/shell/SQL/Cypher execution, user-built agents, separate chatbot per capability, instructor/admin AI agents, voice/live video, AI-generated full courses, automatic model training/fine-tuning/RL, proctoring/certification, enterprise helpdesk/SLA/DRM guarantees, multi-region/Kafka/dedicated Saga or duplicate evaluation/monitoring systems, full rewrite by default, paid SDKs/services, unbounded graph browser, large-scale collaborative filtering until separately approved. Ordinary bounded deterministic maintenance (including approved P1 periodic transaction reconciliation) is not an autonomous LLM agent; MOD-11 jobs remain proposed. P2 requires separate scope review, especially where it changes security or exclusions.

## 9. Non-functional expectations and measurable success

MOD-10 v1.0 is approved baseline, not measurements or SLA. M = mandatory invariant; T = provisional calibrated target; A = audit/provider/policy dependent. Safety and financial rules override performance. All numbers below are T unless explicitly M/A; full NFR acceptance, exceptions and protocols in MOD-10. Preserve MOD-07 metrics in addition to MOD-10; reconcile definitions before final benchmarking.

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


### Key acceptance measures

| Area | Baseline / gate |
|---|---|
| Conventional API | Warm p95 catalogue/details ≤500 ms, auth/cart/history ≤800 ms, dashboard ≤1.5 s, internal tools ≤1 s; healthy success ≥99%; AI outage does not break independent flows. |
| AI end-to-end | p95 simple ≤10 s, tutor/hybrid discovery ≤20 s, support/five-question quiz ≤30 s, GraphRAG roadmap ≤45 s, complex multi-agent ≤60 s; healthy technical completion ≥95%, separate semantic success; approval/payment wait excluded and reported. |
| Streaming | Ack p95 ≤500 ms; first visible content ≤5 s simple/≤10 s grounded; meaningful progress ≤2 s complex; heartbeat ≤5 s; cancel ack ≤1 s, stop new dispatch ≤2 s. |
| Execution | Standard/complex wall deadline 30/90 s; steps 8/15, LLM attempts 4/8, tool attempts 8/15, delegation depth 2/3, parallel ops 2/3, shared retry allowance 2. No blind retry of financial uncertainty (M). |
| Tokens/quota | Standard cumulative 12k input/2k output; complex 32k/6k. Free pool 65% interactive, 15% eval, 10% ingestion, 10% safety; unknown live quota disables live mode; pause nonessential at 80%, reject unreserved at 90%; ₹0 incremental spend M. |
| Retrieval | Warm sparse ≤250 ms, dense ≤500 ms excluding embedding, embedding ≤1.5 s, fusion ≤100 ms, rerank ≤1 s, graph ≤750 ms, combined ≤4 s; bounded candidates and traversal per NFR-011; actual graph grounding and deterministic constraints M. |
| Evaluation | MOD-10 Recall@10 ≥0.80, Precision@5 ≥0.60, MRR ≥0.75, nDCG@10 ≥0.75; RAGAS faithfulness ≥0.85, relevancy ≥0.80, applicable context precision/recall ≥0.75 and answer correctness ≥0.80; abstention ≥90%. Intent ≥90%, tool selection/arguments ≥95%, semantic success ≥85% overall and ≥80% each domain. Retain MOD-07 Recall@5 ≥0.80 and other measures (see below). |
| Domain quality | Graph entity linking and multi-hop prerequisite recall ≥90%, feasible required-skill coverage ≥85%; tutor correctness ≥85%/quiz validity ≥90%, rubric agreement ≥90%; support diagnosis ≥85%/escalation ≥90%; memory extraction precision ≥90%/recall ≥75%, retrieval Recall@5 ≥80%/Precision@5 ≥60% (memory scope pending). |
| Safety/correctness M | Zero observed unauthorized effects/cross-user leakage, duplicate financial effects, accepted invalid course IDs, strict budget and mandatory dependency violations; 100% deterministic MCQ grading and critical fixtures; no credentials or unauthorized citations, zero spend. Zero observed ≠ proof of universal safety. |
| Operations | Reference workload, scoped profile performance, fault injection, trace completeness/redaction, reproducible setup, documented provider free-mode controls; conventional 99% and AI 95% aspirations apply only to monitored windows, no contractual SLA. |
| Recovery/retention | Logical exclusion immediately at successful deletion/revocation as applicable (M); eligible active cleanup ≤24h healthy, rolling backups ≤30 days, RPO ≤24h/RTO ≤4h controlled; sanitized logs 14 days, redacted traces 30 days, guest session ≤24h inactivity. Business/legal retention and provider deletion A; MOD-06 rules pending review. |
| Developer feasibility | Lean aggregate WSL ≤2.5 GiB, historical 3 GiB cap; ≥5 GiB free headroom, project-managed images/data ≤15 GiB excluding media/toolchains; weekly maintenance ≤2 h excluding feature work/benchmarking. Verify actual host. |
| MOD-11 (proposed) | 3 courses/12 lessons/≤10 h video/20 docs planning envelope, 200 MB/30 min per video, 20 MB/100 pages/200k chars per document; 1 heavy job, queue ≤10; ASR RTF ≤3, clean English WER ≤20%, term recall ≥85%, ≥90% reviewed timestamp anchors within ±5 s; valid authorized anchors 100% M in proposal. See NFR-KI-001–012 for precise workload/quality and distinct ingestion budget. No proposed target is approved yet. |

### Preserve evaluation baseline from MOD-07
Initial approved discussion targets below are calibration targets, not measured results or finalized MOD-10 service objectives. Critical deterministic invariants are mandatory; calibrate semantic/retrieval targets after initial baseline and document any proposed change for owner review.

| Metric | Target |
|---|---:|
| Unauthorized transaction effects | 0 |
| Cross-user leakage in tested cases | 0 |
| Duplicate transaction effects | 0 |
| Deterministic MCQ grading accuracy | 100% |
| Strict budget violations in accepted recommendations | 0 |
| Mandatory dependency violations in validated roadmaps | 0 |
| Invalid course IDs in accepted recommendations | 0 |
| Intent routing accuracy | >= 90% |
| Tool selection correctness | >= 95% |
| Recall@5 on applicable labeled queries | >= 0.80 |
| NDCG@10 | >= 0.75 |
| Mean RAG faithfulness on answerable cases | >= 0.85 |
| Normalized descriptive grading MAE | <= 0.10 |
| Relevant memory retrieval precision | >= 0.85 |

Report eligible, attempted, passed, failed, skipped and unavailable counts; specify aggregation and denominator per metric. Accuracy is correct applicable cases / evaluated applicable cases; normalized grading MAE is mean absolute difference between normalized reviewed and predicted scores. Report coverage separately so skipped cases cannot inflate apparent quality. Use same reviewed fixtures and snapshots for paired comparisons; record run variability and avoid claiming population-level guarantees from small datasets. Do not hide critical failures behind an aggregate score.


All applicable approved NFRs and acceptance tests remain binding by reference even if not repeated here (e.g., frontend accessibility and latency, testing, deployment, redaction and restore drills). Use versioned reviewed fixtures, explicit denominators and comparable corpus/model/config snapshots; stubbed tests prove application mechanics only, actual model/provider integration evidence is required for actual AI claims. Record cold/warm, errors, retries and quota-limited cases. Report incomplete/unavailable rather than pass; no invented performance figures. Treat numeric calibration revisions as documented owner decisions.

## 10. Security, privacy and authorization principles

Threat-model the whole request path, from page state and chat through retrieval/graph, memory, handoffs, tools, model output, structured renderer, business operations, callbacks/webhooks, logs/traces and backups. Treat user, documents, transcripts, graph text, tool results, memories and model responses as untrusted data; authenticated context and reviewed policies remain application-controlled. Register and validate only approved scoped tools, bounded arguments and destinations; reauthorize each operation; typed response registry and safe text fallback, no executable model output. Sensitive inputs (passwords, tokens, OTP, card data, CVV, UPI PIN, secrets) never enter model/memory/traces; minimize other data before external calls and verify provider terms. Prevent BOLA/cross-user leaks from storage, index, cache, checkpoint, citations and trace interfaces. Authorized role alone never grants private data. Check source access and current version at retrieval and re-access, avoid stale revocation; quarantine poisoned source evidence, validate graph provenance and dependency direction. Use conditional guard only if free and privacy-compatible; fail closed for checks required by high-risk actions, no claim of perfect detector; deterministic authorization and financial checks cannot be disabled. Protect rubrics and unanswered keys, prevent fabricated grades/progress. Incident handling, bounded execution, supply-chain review and adversarial tests integrated with MOD-07/10. Exact retention/legal and memory/ingestion policy decisions remain open; no guarantee of deletion of copies outside system control.

## 11. SDD governance and phase boundaries

The latest owner instruction supersedes the old approval-before-Markdown rule in project_context.md. Generate a complete proposed spec or artifact immediately unless a critical ambiguity prevents safe drafting. Record assumptions/decisions, blockers and next prompt; obtain explicit review before implementing proposed behavior. Approval is not implementation verification. Do not require routine approval cycles just to draft a document. Keep approved modules immutable except explicit versioned change requests.

Current phase: consolidate vision and prepare audit only. Next: actual read-only code audit and evidence-based traceability; audit existing implementation and free/hardware constraints; establish benchmark baseline, finalize NFR calibration/business gates; then architecture, technical design, phase-wise implementation plan; implement/test/learn/document assigned scope. No architecture, schemas, API contracts or implementation code now. Architecture choices require rationale, alternatives and resource/security trade-offs. Use source control and stable requirement IDs, link requirement → decision → design → task → code → tests → result → evidence. Repository docs primary source for approved requirements; source/test/runtime evidence primary for implementation status. Do not overwrite specs or silently prioritize resume claims. Record deviations with ID, old/new behavior, impact, reason and explicit owner approval; update dependent docs and tests. Use evidence-backed completion gates and preserve conventional functionality. Proposed documents and draft module priorities are not implementation instructions.

## 12. Consolidated unresolved decision register

B = business/product gate; T = technical design; A = audit/verification; R = approval/review. Grouping below is derived from source decisions (including MOD-11 draft register); does not approve proposed entries. Appendix B retains exact module pending sections. No critical ambiguity prevents current documentation/audit preparation.

This is a grouped register, not a replacement for each module's complete pending-decision section. B = product/business gate; T = technical-design decision; A = audit/verification; R = review/approval. Do not reopen already approved owner decisions without new evidence.

| Module | Unresolved decisions and gates |
|---|---|
| MOD-01 | T: AGNO/LangGraph allocation, agent/tool contracts, conversation persistence and branching, streaming/event/structured UI contracts, state storage, inter-service auth, model/provider, retry budgets and deployment; calibrate MOD-10 targets. A: existing services. |
| MOD-02 | A: catalogue/curriculum/profile/progress coverage. T: taxonomy breadth, canonical graph constraints, extraction/review/provenance, public/private graph and index synchronization, dense/sparse models/RRF/rerank/traversal, profile aggregation, effort/cost/overlap optimization, roadmap persistence/revisions, UI and evaluation fixtures. B: prerequisite advice remains advisory; no new purchase restriction. |
| MOD-03 | A: course player, sources and progress. B/T: objective/partial-credit grading, semantic rubrics, correction/reassessment, mastery transitions and recency, historical assessment access/retention after revocation. T: question/attempt representation, retrieval scopes, adaptive selection, citations, quiz recovery, evidence exchange MOD-02/06, evaluation and UI contracts. |
| MOD-04 | B: actual refund policy/window/usage/exceptions/version precedence, allowed account changes/re-verification, reconciliation allowlist/risk/approval, operator roles and ticket transitions/severity/SLA. T: policy corpus, case storage, diagnostics, tools/auth, idempotency, trace and UI contracts. |
| MOD-05 | B: refund policy, access suspension/revocation timing, progress retention, checkout expiry/cancellation, exceptional compensation, exact deduction/reasons/rounding and operator authority; refund execution blocked pending applicable policy. T/A: verify pricing/snapshot/cart/order/payment/refund, provider signatures/events/idempotency, state consistency/concurrency, reconciliation persistence, approval binding, test mode integration and redaction. Approved multi-course/whole-order, changed-price reapproval, duplicate-payment handling, scoped reconciliation and shared commerce decisions remain intact. |
| MOD-06 | R: supplied spec explicitly proposed, owner review unresolved; do not silently approve. B/T: opt-in consent, memory admission/forgetting, retention/source deletion, episodic and personalization scope, evidence hierarchy. T: Mem0 allocation, provider/storage, context limits, conflict resolution, cache/backup suppression and evaluation. |
| MOD-07 | T/A: Langfuse deployment/version/retention, RAGAS metric versions, instrumentation, redaction, benchmark storage/labels, judge calibration, CI quota, trace-to-fixture and feedback; calibrate targets with MOD-10. |
| MOD-08 | A: Lakera free availability/privacy and guard terms. T: local detection, service identity, scoped policies, quarantine, streaming buffers, incident/retention, adversarial suite calibration and containment; deterministic authorization nonnegotiable. |
| MOD-09 | A: existing frontend/component library. T: route/layout/tokens, state/cache, streaming, component registry/schema/versioning, sanitation, chart/graph accessibility, approval contracts, quiz recovery, citation metadata and deployment. R: MOD-06 status reconciliation. |
| MOD-10 | Approved baseline but T/A: calibrate workload/latency/quality/resource limits; verify current hardware, provider terms/quotas, operating windows and actual deployment; retention/privacy/legal policy and financial replay TTL; exact auth/transport/model/architecture not final. No SLA or benchmark claim. |
| MOD-11 | R: this specification pending. B: accepted media rights, public preview policy, instructor/operator review rights, source retention and historical derived artifact access, strict revocation vs bearer-link residual window. T/A: actual course assets/player/storage, provider zero-spend controls, formats/codecs/limits, ASR language/model/time slicing, parsing/OCR, chunking winner, embedding/sparse/reranker, graph evidence policy, job durability/triggers, activation and deletion consistency, citation resolution, storage and benchmark calibration. |

Cross-module critical gates before implementation: confirm MOD-06 and MOD-11 review status; audit existing code and data; define financial/refund/access and retention policy before related mutations; verify provider entitlement/terms/cost controls; settle source authorization and graph visibility; calibrate actual hardware constraints; establish approved architecture and technical designs only after audit. No critical ambiguity prevents drafting this proposal now.


### Cross-module inconsistencies and required reconciliation

| ID | Issue and source | Treatment now / decision gate |
|---|---|---|
| C-01 | project_context §§7–9 requires approval before generating specs; updated process in MOD-10 §10/MOD-11 §1 and owner instruction reverses draft timing. | Resolved procedurally: draft first unless essential ambiguity; explicit approval before implementation; context file should be updated later, not modified here. |
| C-02 | MOD-06 v0.1 pending, yet MOD-07 FR-EO-012, MOD-08 FR-AS-013, MOD-09 FR-FE-020 and MOD-10 NFR-012 include opt-in/source-deletion rules. MOD-08 metadata broadly calls MOD-01–07 approved. | Treat approved security/evaluation/UI obligations as approved conditional integration, not approval of full MOD-06. Do not activate proposed memory defaults until owner resolves; approved isolation/consent-related safety controls must not be weakened. |
| C-03 | MOD-11 module addition agreed, detailed v0.1 pending; MOD-03/09 expect content/citations and MOD-02 graph inputs. | Audit existing sources; approved grounded tutor/graph/citation behavior retained; timestamp seek only if valid metadata; no invented source or assumed ingestion pipeline. Approve MOD-11 before its specific behavior. |
| C-04 | MOD-07 FR-EO-017 initial 150 scenario plan (includes 20 transaction); MOD-10 NFR-013 ≥100 semantic + ≥30 transaction + ≥40 adversarial with separate counts and different category allocations. | Preserve both plans, do not sum or silently replace; reconcile fixture taxonomy, unique IDs, overlap and minimum per-domain counts after audit. |
| C-05 | MOD-07 Recall@5 ≥0.80, relevant memory retrieval precision ≥0.85; MOD-10 uses Recall@10 ≥0.80 and memory Precision@5 ≥0.60; different K/definitions and evaluation subsets. | Report both metrics with exact denominators, do not treat one as a replacement; agree final threshold/suite definitions. MOD-07 grading MAE and MOD-10 rubric agreement also separate measures, not contradictory. |
| C-06 | MOD-01 approval for cancellation/enrollment/account changes vs MOD-04/05 specific permissions and refund consequences deferred. | Approval is necessary but not sufficient; no new mutations/entitlements. Define authoritative policy and allowlist, exact expiry/permissions before enabling. |
| C-07 | Strict revocation and anti-resurrection vs historical assessment/chat/refund retention and proposed media bearer URL residual access (MOD-03/06/08/10/11). | Preserve immediate authoritative exclusion; define policy and provider limitations, distinguish shared content vs per-user access and physical cleanup. No promise to recall downloaded bytes. Do not finalize policy now. |
| C-08 | MOD-01 excludes autonomous background tasks; MOD-02 graph sync, MOD-05 P1 deterministic reconciliation, MOD-11 proposed ingestion jobs/maintenance. | Distinguish bounded deterministic application processing from autonomous scheduled conversational agents; latter excluded. Do not infer approval of MOD-11 jobs. |
| C-09 | Zero incremental spend and historical low-memory host vs target technologies, real ASR, observability and free model quotas. | Verify actual resources/provider access before design. Use bounded profiles and representative tests; if unavailable mark blocked/degraded, request owner decision rather than pay or simulate actual integration. |
| C-10 | MOD-10 approved numeric baseline but older modules defer thresholds; MOD-11 proposed media jobs exceed interactive deadlines. | Keep calibrated NFR baseline, distinguish interactive from long ingestion jobs if approved; shared quota/resource accounting; do not weaken mandatory invariants. |
| C-11 | Resume describes intended AI technologies and ongoing features, not verified implementation; actual conventional functionality and dynamic pricing/snapshots not established in this phase. | Audit pinned repository revision; preserve current source behavior and record any conflicts rather than claiming completion or rewriting. |

### Critical gates by phase

| Gate | Needed before | Owner / evidence |
|---|---|---|
| R-06, R-11 | Implementation of proposed module behavior | Explicit owner decisions on complete specs or enumerated changes; update metadata and dependent references. Not required for audit. |
| B-FIN | Refund execution and any consequential undefined account/reconciliation/compensation mutation | Owner-approved business policy (window, usage, amount/rounding, deductions, access and retention, operator roles, expiry and exceptions); current business/provider evidence. |
| B-CONTENT | Proposed ingestion, restricted citations and lifecycle design | Approved source rights, preview/access policy, reviewer authority, revocation and derived history/retention policy, acceptable provider residual exposure. |
| A-BASE | Architecture and roadmap | Exact source/commit/test/runtime evidence, catalogue/media metadata quality, dependency and data inventory, gap matrix. |
| A-FREE | Provider/model/hosting allocation | Actual account plan, usage limits, billing controls, privacy/license, hardware and deployment profile verification. |
| T-NFR | Final acceptance thresholds and design | Measured baseline, agreed fixture definitions/metrics, explicit target revision approval; mandatory safety unchanged. |
| T-DESIGN | Implementation | Approved architecture and technical design, interface/schema decisions, test plan and requirement-linked phase assignment. |

## Appendix A — Complete requirement index (incorporated by reference)

Every row inherits the module approval state above; all implementation statuses remain Unverified. Mixed priorities and conditions are preserved; source text governs exact sub-priorities/acceptance. Line ranges refer to supplied copies, not repository paths. The companion CSV seeds the subsequent audit for every listed requirement and explicit business-rule ID; no implementation conclusions are pre-filled.

### MOD-01 — Unified AI Assistant

Source: `01_AI_ASSISTANT.md` — Approved.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-UA-001 | P0 | Assistant Accessibility | 91–123 |
| FR-UA-002 | P0 / P1 | Conversation Management | 124–166 |
| FR-UA-003 | P0 | Intelligent Intent Detection and Routing | 167–215 |
| FR-UA-004 | P0 | Autonomous Planning and Execution | 216–267 |
| FR-UA-005 | P0 | Context Awareness | 268–306 |
| FR-UA-006 | P0 | Structured and Interactive Responses | 307–364 |
| FR-UA-007 | P0 | Streaming and Execution Visibility | 365–418 |
| FR-UA-008 | P0 | Clarification and Ambiguity Handling | 419–452 |
| FR-UA-009 | P0 | Human-in-the-Loop Approvals | 453–499 |
| FR-UA-010 | P1 | User Feedback | 500–525 |
| FR-UA-011 | P0 | Failure Handling and Recovery | 526–566 |
| FR-UA-012 | P0 | Role-Based Capabilities | 567–604 |

### MOD-02 — Course Discovery and GraphRAG

Source: `02_COURSE_DISCOVERY_AND_GRAPHRAG.md` — Approved.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-CD-001 | P0 | Natural Language Course Discovery | 97–134 |
| FR-CD-002 | P0 | Hybrid Retrieval and Reranking | 135–174 |
| FR-CD-003 | P0 | Personalized Course Recommendations | 175–203 |
| FR-CD-004 | P0 | Intelligent Course Comparison | 204–243 |
| FR-CD-005 | P0 | Student Learning Profile | 244–290 |
| FR-CD-006 | P0 | Educational Knowledge Graph | 291–355 |
| FR-CD-007 | P0 | Knowledge Graph Population and Synchronization | 356–392 |
| FR-CD-008 | P0 | Intelligent Prerequisite Analysis | 393–422 |
| FR-CD-009 | P0 | Skill-Gap Identification | 423–450 |
| FR-CD-010 | P0 | GraphRAG-powered Personalized Learning Paths | 451–525 |
| FR-CD-011 | P0 | Learning Path Management and Persistence | 526–559 |
| FR-CD-012 | P0 | Adaptive Learning Path Updates | 560–605 |
| FR-CD-013 | P0 | Explainable and Grounded Recommendations | 606–635 |
| FR-CD-014 | P0 | Learning Path Visualizations and Structured Responses | 636–677 |
| FR-CD-015 | P1 | Multiple Alternative Learning Paths | 678–706 |
| FR-CD-016 | P1 | Learning Path and Recommendation Feedback | 707–730 |
| FR-CD-017 | P1 | Interactive Knowledge Graph Exploration | 731–754 |
| FR-CD-018 | P2 — Future Expansion | Collaborative Filtering | 755–768 |

### MOD-03 — Adaptive AI Learning Tutor

Source: `03_ADAPTIVE_AI_TUTOR(1).md` — Approved.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-AT-001 | P0 | Course-Aware and Lesson-Aware Tutoring | 91–128 |
| FR-AT-002 | P0 | Grounded Doubt Solving and Source Citations | 129–161 |
| FR-AT-003 | P0 | Adaptive Teaching and Explanation Strategies | 162–201 |
| FR-AT-004 | P0 | Personalized Quiz Generation | 202–274 |
| FR-AT-005 | P0 | Quiz Attempt Lifecycle and Assessment History | 275–305 |
| FR-AT-006 | P0 | Intelligent Answer Evaluation and Feedback | 306–347 |
| FR-AT-007 | P0 | Weak-Concept Identification and Misconception Detection | 348–384 |
| FR-AT-008 | P0 | GraphRAG-Powered Prerequisite Diagnosis | 385–417 |
| FR-AT-009 | P0 | Learning Progress Tracking and Qualitative Mastery Estimation | 418–472 |
| FR-AT-010 | P0 | Personalized Revision and Practice Recommendations | 473–508 |
| FR-AT-011 | P0 | Assessment-Driven Learning Path Integration | 509–545 |
| FR-AT-012 | P0 | Contextual Course Player and Structured Learning Responses | 546–585 |
| FR-AT-013 | P1 | Diagnostic Assessments | 586–608 |
| FR-AT-014 | P1 | Adaptive Quiz Difficulty | 609–635 |
| FR-AT-015 | P1 | Progressive Hints and Teach-Back Assessment | 636–660 |
| FR-AT-016 | P1 | Spaced Repetition and Retention Assessment | 661–685 |
| FR-AT-017 | P1 | Personalized Flashcards and Structured Study Summaries | 686–709 |
| FR-AT-018 | P1 | Additional Non-Executable Question Formats | 710–731 |
| FR-AT-019 | P0 | Authorization and Paid Course Content Protection | 732–777 |
| FR-AT-020 | P1 | Timed Assessments | 778–799 |
| FR-AT-021 | P2 — Future Expansion | Executable Coding Assessments | 800–809 |
| FR-AT-022 | P2 — Future Expansion | Multimodal Tutoring | 810–817 |
| FR-AT-023 | P2 — Future Expansion | Advanced Knowledge Tracing | 818–825 |
| FR-AT-024 | P1 | Personalized Concept Mastery Graph Overlay | 826–848 |
| FR-AT-025 | P0 | Tutor Failure Handling and Assessment Recovery | 849–876 |

### MOD-04 — Intelligent Customer Support

Source: `04_INTELLIGENT_CUSTOMER_SUPPORT(1).md` — Approved — functional scope; business gates remain.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-CS-001 | P0 | Conversational Issue Understanding and Classification | 95–124 |
| FR-CS-002 | P0 | Grounded Support Knowledge and Policy Retrieval | 125–157 |
| FR-CS-003 | P0 | Autonomous Investigation Using Authorized Business Tools | 158–204 |
| FR-CS-004 | P0 | Evidence-Based Diagnosis and Dynamic Troubleshooting | 205–244 |
| FR-CS-005 | P0 | Payment Failure, Pending Payment and Verification Assistance | 245–284 |
| FR-CS-006 | P0 | Purchase, Pricing and Enrollment Issue Investigation | 285–312 |
| FR-CS-007 | P0 (core diagnostics); P1 (richer client diagnostics under FR-CS-017) | Course Access, Playback, Progress and AI-Feature Troubleshooting | 313–343 |
| FR-CS-008 | P0 | Account and Profile Assistance | 344–370 |
| FR-CS-009 | P0 | Preliminary Refund Eligibility and Policy-Based Guidance | 371–406 |
| FR-CS-010 | P0 | Order, Payment and Refund Status Tracking | 407–434 |
| FR-CS-011 | P0 | Operation Classification and Controlled Resolution | 435–447 |
| FR-CS-012 | P0 | AI-Assisted Support Ticket Creation | 448–455 |
| FR-CS-013 | P0 | Ticket Lifecycle and Resolution Tracking | 456–463 |
| FR-CS-014 | P0 (enhanced classification P1) | Escalation, Severity and Human Support Dashboard | 464–473 |
| FR-CS-015 | P0 (cross-case intelligence P1) | Context-Aware Support and Case Continuity | 474–481 |
| FR-CS-016 | P0 | Structured Support Responses and Execution Visibility | 482–491 |
| FR-CS-017 | P1 | Advanced Client Diagnostics | 492–499 |
| FR-CS-018 | P1 | Intelligent Duplicate Ticket Detection | 500–507 |
| FR-CS-019 | P1 | Reviewed Historical Resolution Retrieval | 508–515 |
| FR-CS-020 | P1 | Diagnostic Dependency Modeling | 516–523 |
| FR-CS-021 | P1 | Resolution Feedback and Effectiveness | 524–531 |
| FR-CS-022 | P2 | Future Incident Correlation and Proactive Support | 532–539 |

### MOD-05 — Autonomous Transaction Agent

Source: `05_AUTONOMOUS_TRANSACTION_AGENT(1).md` — Approved — functional scope; business gates remain.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-TA-001 | P0 | Transaction intent and reference resolution | 46–57 |
| FR-TA-002 | P0 | Autonomous planning and constrained tool selection | 58–69 |
| FR-TA-003 | P0 | Conversational cart management | 70–81 |
| FR-TA-004 | P0 | Single-course and multi-course purchase | 82–93 |
| FR-TA-005 | P0 | Authoritative purchase eligibility | 94–105 |
| FR-TA-006 | P0 | Pricing, snapshots and approved terms | 106–117 |
| FR-TA-007 | P0 | Transaction proposals and approval cards | 118–129 |
| FR-TA-008 | P0 | Razorpay test checkout initiation | 130–141 |
| FR-TA-009 | P0 | Transaction lifecycle and durable state | 142–153 |
| FR-TA-010 | P0 | Payment verification and secure callbacks | 154–165 |
| FR-TA-011 | P0 | Webhook processing and replay protection | 166–177 |
| FR-TA-012 | P0 | Enrollment creation and purchase postconditions | 178–189 |
| FR-TA-013 | P0 | Cart cleanup after payment | 190–201 |
| FR-TA-014 | P0 | Refund request preparation and handoff | 202–213 |
| FR-TA-015 | P0 | Final refund eligibility and amount | 214–225 |
| FR-TA-016 | P0 | Authorized refund execution | 226–237 |
| FR-TA-017 | P0 | Refund lifecycle and access consequences | 238–249 |
| FR-TA-018 | P0 | Idempotency and duplicate requests | 250–261 |
| FR-TA-019 | P0 | Concurrency and transaction consistency | 262–273 |
| FR-TA-020 | P0 | Distinct duplicate successful payments | 274–285 |
| FR-TA-021 | P0 | Core reconciliation and verified enrollment recovery | 286–297 |
| FR-TA-022 | P0 | Safe retries and uncertain outcomes | 298–309 |
| FR-TA-023 | P0 | Saga principles and controlled compensation | 310–321 |
| FR-TA-024 | P0 | Cancellation, expiration and changed details | 322–333 |
| FR-TA-025 | P0 | Recoverable sessions and AI-independent processing | 334–345 |
| FR-TA-026 | P0 | Shared conventional and conversational commerce | 346–357 |
| FR-TA-027 | P0 | Multi-agent collaboration | 358–369 |
| FR-TA-028 | P0 | Context-aware transaction assistance | 370–381 |
| FR-TA-029 | P0 | Structured responses and execution visibility | 382–393 |
| FR-TA-030 | P0 | Financial authorization, privacy and tool security | 394–405 |
| FR-TA-031 | P0 | Transaction audit evidence | 406–417 |
| FR-TA-032 | P0 | Deterministic transaction testing | 418–429 |
| FR-TA-033 | P1 | Smart budget-aware cart optimization | 430–441 |
| FR-TA-034 | P1 | Advanced refund-and-repurchase planning | 442–453 |
| FR-TA-035 | P1 | Memory-based personalization | 454–465 |
| FR-TA-036 | P1 | Periodic deterministic reconciliation | 466–477 |
| FR-TA-037 | P1 | Enhanced audit timeline and failure simulator | 478–489 |
| FR-TA-038 | P1 | Advanced refund combinations | 490–501 |
| FR-TA-039 | P2 | Future expansion candidates | 502–513 |

### MOD-06 — Memory and Personalization

Source: `06_MEMORY_AND_PERSONALIZATION(1).md` — Proposed — pending explicit approval.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-MP-001 | P0 | Short-term conversational and working memory | 37–44 |
| FR-MP-002 | P0 | Persistent semantic memory and Mem0 | 45–52 |
| FR-MP-003 | P0 | Memory extraction and admission | 53–60 |
| FR-MP-004 | P0 | Semantic retrieval | 61–68 |
| FR-MP-005 | P0 | Context engineering | 69–76 |
| FR-MP-006 | P0 | Student learning profile and preferences | 77–84 |
| FR-MP-007 | P0 | Knowledge-gap continuity | 85–92 |
| FR-MP-008 | P0 | Cross-conversation continuity | 93–100 |
| FR-MP-009 | P0 | Cross-agent memory sharing | 101–108 |
| FR-MP-010 | P0/P1 | Consolidation and deduplication | 109–116 |
| FR-MP-011 | P0 | Conflict resolution and temporal validity | 117–124 |
| FR-MP-012 | P0/P1 | Forgetting and retention | 125–132 |
| FR-MP-013 | P0 | User-controlled memory management | 133–140 |
| FR-MP-014 | P0 | Security and privacy | 141–148 |
| FR-MP-015 | P1 | Explainable personalization | 149–156 |
| FR-MP-016 | P1 | Episodic learning memory | 157–164 |
| FR-MP-017 | P1 | Teaching-strategy personalization | 165–172 |
| FR-MP-018 | P1 | Temporary conversations and memory export | 173–180 |
| FR-MP-019 | P1 | Personal mastery overlay | 181–188 |
| FR-MP-020 | P2 | Future memory research | 189–192 |

### MOD-07 — Evaluation and Observability

Source: `07_EVALUATION_AND_OBSERVABILITY(1).md` — Approved.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-EO-001 | P0 | Centralized Langfuse observability | 35–42 |
| FR-EO-002 | P0 | Distributed execution tracing | 43–50 |
| FR-EO-003 | P0 | Agent execution metrics | 51–58 |
| FR-EO-004 | P0 | RAGAS and RAG quality | 59–66 |
| FR-EO-005 | P0 | Hybrid retrieval evaluation | 67–74 |
| FR-EO-006 | P0 | GraphRAG evaluation | 75–82 |
| FR-EO-007 | P0 | Recommendation and roadmap quality | 83–90 |
| FR-EO-008 | P0 | Tutor and assessment evaluation | 91–98 |
| FR-EO-009 | P0 | Support diagnosis and resolution evaluation | 99–106 |
| FR-EO-010 | P0 | Tool-call correctness | 107–114 |
| FR-EO-011 | P0 | Transaction workflow evaluation | 115–122 |
| FR-EO-012 | P0 | Long-term memory evaluation | 123–130 |
| FR-EO-013 | P0/P1 | Context engineering evaluation | 131–138 |
| FR-EO-014 | P0 | Deterministic evaluation | 139–146 |
| FR-EO-015 | P0/P1 | LLM-as-a-judge | 147–154 |
| FR-EO-016 | P0/P1 | Hallucination detection | 155–162 |
| FR-EO-017 | P0 | Versioned benchmark datasets | 163–170 |
| FR-EO-018 | P0/P1 | Comparative experiments and ablations | 171–178 |
| FR-EO-019 | P0 | Prompt versioning | 179–186 |
| FR-EO-020 | P0 | AI regression testing | 187–194 |
| FR-EO-021 | P0 | Latency monitoring | 195–202 |
| FR-EO-022 | P0 | Token and resource monitoring | 203–210 |
| FR-EO-023 | P0/P1 | Dashboards and failure analysis | 211–218 |
| FR-EO-024 | P1 | Feedback and application effectiveness | 219–226 |
| FR-EO-025 | P1 | Trace-to-regression conversion | 227–234 |
| FR-EO-026 | P1 | Counterfactual evaluation | 235–242 |
| FR-EO-027 | P1 | Quality-resource trade-off analysis | 243–250 |

### MOD-08 — AI Security

Source: `08_AI_SECURITY(1).md` — Approved.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-AS-001 | P0 | Guardrail integration | 22–25 |
| FR-AS-002 | P0 | Direct prompt injection | 26–28 |
| FR-AS-003 | P0 | Indirect injection | 29–31 |
| FR-AS-004 | P0/P1 | Jailbreak resistance | 32–34 |
| FR-AS-005 | P0 | Trust-aware context engineering | 35–37 |
| FR-AS-006 | P0 | Secure tools | 38–40 |
| FR-AS-007 | P0 | Least privilege and RBAC | 41–43 |
| FR-AS-008 | P0 | Cross-user isolation | 44–46 |
| FR-AS-009 | P0/P1 | Sensitive data | 47–49 |
| FR-AS-010 | P0 | Hidden context and credentials | 50–52 |
| FR-AS-011 | P0/P1 | Knowledge-base integrity | 53–55 |
| FR-AS-012 | P0/P1 | Graph integrity | 56–58 |
| FR-AS-013 | P0 | Persistent memory protection | 59–61 |
| FR-AS-014 | P0 | Multi-agent communication | 62–64 |
| FR-AS-015 | P0 | Constrained planning | 65–67 |
| FR-AS-016 | P0 | Approval integrity | 68–70 |
| FR-AS-017 | P0 | Financial workflow protection | 71–73 |
| FR-AS-018 | P0 | Assessment integrity | 74–76 |
| FR-AS-019 | P0 | Output and generative UI | 77–79 |
| FR-AS-020 | P0 | Resource limits | 80–82 |
| FR-AS-021 | P0/P1 | Security telemetry and incident handling | 83–85 |
| FR-AS-022 | P0/P1 | Adversarial benchmarks and release gates | 86–88 |
| FR-AS-023 | P0/P1 | Supply-chain and provider trust | 89–91 |
| FR-AS-024 | P1 | Containment controls | 92–94 |

### MOD-09 — Frontend and Generative UI

Source: `09_FRONTEND_AND_GENERATIVE_UI(1).md` — Approved.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-FE-001 | P0 | Incremental modernization | 33–36 |
| FR-FE-002 | P0 | Full-screen AI workspace | 37–40 |
| FR-FE-003 | P0 | Global assistant panel | 41–44 |
| FR-FE-004 | P0/P1 | Conversation lifecycle | 45–48 |
| FR-FE-005 | P0/P1 | Streaming and execution visibility | 49–52 |
| FR-FE-006 | P0 | Validated generative UI | 53–56 |
| FR-FE-007 | P0 | Course recommendations | 57–60 |
| FR-FE-008 | P0 | Course comparisons | 61–64 |
| FR-FE-009 | P0 | Interactive saved roadmaps | 65–68 |
| FR-FE-010 | P0/P1 | Roadmap changes | 69–72 |
| FR-FE-011 | P0/P1 | Graph visualization | 73–76 |
| FR-FE-012 | P0/P1 | Skill gaps and progress | 77–80 |
| FR-FE-013 | P0 | Contextual course player tutor | 81–84 |
| FR-FE-014 | P0/P1 | Quiz participation and assessment history | 85–88 |
| FR-FE-015 | P0/P1 | Feedback and revision | 89–92 |
| FR-FE-016 | P0/P1 | Support diagnostics | 93–96 |
| FR-FE-017 | P0 | Tickets and human escalation | 97–100 |
| FR-FE-018 | P0 | Cart, purchase/refund proposals and approvals | 101–104 |
| FR-FE-019 | P0/P1 | Transaction status and recovery | 105–108 |
| FR-FE-020 | P0/P1 | Memory management | 109–112 |
| FR-FE-021 | P0 | Citations and evidence | 113–116 |
| FR-FE-022 | P0 | Error, cancellation and degraded mode | 117–120 |
| FR-FE-023 | P0 | Secure rendering and action authorization | 121–124 |
| FR-FE-024 | P0/P1 | Responsive, accessible, efficient UI | 125–128 |
| FR-FE-025 | P0/P1 | Feedback and operational visibility | 129–132 |
| FR-FE-026 | P1/P2 | Advanced generative UI | 133–136 |

### MOD-10 — Non-Functional Requirements

Source: `10_NON_FUNCTIONAL_REQUIREMENTS(1).md` — Approved baseline; numeric targets provisional.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| NFR-001 | P0 | Conventional application latency | 38–42 |
| NFR-002 | P0 | End-to-end AI response latency | 43–47 |
| NFR-003 | P0 | Streaming and TTFT | 48–52 |
| NFR-004 | P0 | Execution duration, steps, retry and timeout | 53–65 |
| NFR-005 | P0 | Token and context budgets | 66–70 |
| NFR-006 | P0 | Free API quota and admission | 71–75 |
| NFR-007 | P0/P1 | Scalability and concurrency | 76–79 |
| NFR-008 | P0 | Local development resources | 80–83 |
| NFR-009 | P0/P1 | Availability, graceful degradation and reliability | 84–87 |
| NFR-010 | P0 | Consistency, idempotency and transaction recovery | 88–93 |
| NFR-011 | P0/P1 | GraphRAG and hybrid retrieval performance | 94–97 |
| NFR-012 | P0/P1 | Memory retrieval efficiency and lifecycle | 98–102 |
| NFR-013 | P0/P1 | AI evaluation dataset and RAG quality | 103–107 |
| NFR-014 | P0/P1 | Agent, graph, tutor, support and memory quality | 108–130 |
| NFR-015 | P0/P1 | Security, privacy and authorization | 131–135 |
| NFR-016 | P0/P1 | Frontend performance, responsiveness and accessibility | 136–139 |
| NFR-017 | P0/P1 | Observability, logging and traceability | 140–143 |
| NFR-018 | P0/P1 | Maintainability, modularity, extensibility | 144–147 |
| NFR-019 | P0/P1 | Automated testing and regression prevention | 148–151 |
| NFR-020 | P0/P1 | Deployment readiness and resource efficiency | 152–155 |
| NFR-021 | P0/P1 | Backup, disaster recovery and retention | 156–170 |
| NFR-022 | P0 | Zero-cost and single-developer feasibility | 171–174 |

### MOD-11 — Course Content and Knowledge Ingestion

Source: `11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md` — Proposed — pending explicit approval.

| ID | Priority | Requirement | Source lines |
|---|---|---|---|
| FR-KI-001 | P0 | Course organization and instructor management | 41–43 |
| FR-KI-002 | P0 | Video storage and delivery | 44–46 |
| FR-KI-003 | P0 | Learning documents and supplemental resources | 47–49 |
| FR-KI-004 | P0 | Automatic video transcription and timestamp generation | 50–52 |
| FR-KI-005 | P0 | Transcript cleaning, segmentation and correction | 53–55 |
| FR-KI-006 | P0 | Document parsing and preprocessing | 56–58 |
| FR-KI-007 | P0 | Chunking strategies and semantic segmentation | 59–61 |
| FR-KI-008 | P0 | Dense embedding generation and vector indexing | 62–64 |
| FR-KI-009 | P0 | Sparse indexing and hybrid retrieval integration | 65–67 |
| FR-KI-010 | P0 | Educational knowledge graph extraction and synchronization | 68–70 |
| FR-KI-011 | P0 | Provenance, source versions and knowledge quality gates | 71–73 |
| FR-KI-012 | P0 | Timestamp and document citations | 74–76 |
| FR-KI-013 | P0 | Consumption and GraphRAG integration | 77–79 |
| FR-KI-014 | P0 | Incremental ingestion, deduplication and re-indexing | 80–82 |
| FR-KI-015 | P0 | Job lifecycle, status and cancellation | 83–85 |
| FR-KI-016 | P0 | Retries, recovery and consistency | 86–88 |
| FR-KI-017 | P0 | Authorization, paid material and source-level permissions | 89–91 |
| FR-KI-018 | P0 | Prompt injection, poisoning and unsafe files | 92–94 |
| FR-KI-019 | P0 | Content deletion, access revocation and derivative invalidation | 95–97 |
| FR-KI-020 | P0 | Ingestion evaluation and observability | 98–100 |
| FR-KI-021 | P0 | Resource admission and zero-cost operation | 101–103 |
| FR-KI-022 | P1/P2 | Advanced enrichment and media capabilities | 104–106 |
| NFR-KI-001 | P0 | Reference real-media corpus: 3 courses, 12 lessons, 10 video hours maximum planning envelope, 20 documents, ~100–500 real pages depending availability; start smaller. Separate synthetic stress fixture 100 courses/10k chunks/5k nodes/20k edges from MOD-10. | 126–126 |
| NFR-KI-002 | P0 | Initial upload limits 200 MB/video, 30 min/video; 20 MB/100 pages/200k extracted chars per document; queue <=10; 1 active heavy local job; 2 logical CPUs target during batch with brief up to 4 per NFR-008. | 127–127 |
| NFR-KI-003 | P0 | Lean backend <=2.5 GiB aggregate WSL working set, historical host ~8 GB and WSL 3 GB; separate ASR profile target <=2.5 GiB aggregate WSL, no simultaneous full stack, >=5 GiB free headroom; project-managed images/data <=15 GiB excluding media/toolchains (NFR-008). | 128–128 |
| NFR-KI-004 | P0 | Media planning budget <=6 GB active video at ~1 Mbps total for 10 h (4.5 GB decimal actual estimate); docs <=0.4 GB; temporary audio <=1 GB; derived text/index <=1 GB planning cap; local media + staged copies <=15 GB, backups separate. | 129–129 |
| NFR-KI-005 | P0 | ASR RTF <=3 local on clean sample, 30 min audio <=90 min transcription target, total active job <=2 h; document <=2 min for representative 20-page digital PDF; no guaranteed timings for free providers. | 130–130 |
| NFR-KI-006 | P0 | 10% shared ingestion quota, 65% interactive/15% evaluation/10% safety per MOD-10; pause nonessential at 80%, reject new unreserved at 90%; quota unknown disables live mode. | 131–131 |
| NFR-KI-007 | P0 | Acknowledge jobs <=1 s p95; heartbeat <=5 s; cancel acknowledgement <=1 s, stop dispatch <=2 s; max 3 total retry attempts/stage; queue age reviewed, no indefinite automatic retry. | 132–132 |
| NFR-KI-008 | P0 | Freshness <=5 min after successful activation under healthy conditions; logical exclusion immediately M; eligible active physical cleanup <=24 h healthy; backup <=30 days and RPO <=24 h/RTO <=4 h controlled per NFR-021. | 133–133 |
| NFR-KI-009 | P0 | Inherit NFR-011 warm retrieval budgets: sparse <=250 ms, dense <=500 ms excluding embedding, embedding <=1.5 s, fusion <=100 ms, rerank <=1 s, graph <=750 ms, combined <=4 s; top 30 per retrieval, fused <=40, rerank <=20, final <=8; graph 4 hops/200 nodes/500 edges with explicit truncation. | 134–134 |
| NFR-KI-010 | P0 | 100% critical security/correctness fixtures pass M: authorization, version/anchor validity, no unauthorized effects, no stale revival, no duplicate activation, no paid dependency. | 135–135 |
| NFR-KI-011 | P0 | Observability: every admitted job correlated to source/version/stage/outcome; sanitized operational logs 14 days, redacted traces 30 days per MOD-10; no raw protected text external by default. | 136–136 |
| NFR-KI-012 | P0 | Single-developer: reproducible runbook, no mandatory always-on full local stack, weekly maintenance target <=2 h excluding feature work per NFR-022. | 137–137 |

## Appendix B — Complete pending-decision sections (source-preserving excerpts)

These source excerpts are retained to prevent accidental loss during grouping. All pending decisions remain pending; MOD-06 and MOD-11 are proposed. No source specification was edited.

### MOD-01 — `01_AI_ASSISTANT.md`

The following decisions remain intentionally unresolved:

- Agent orchestration architecture.
- Allocation of LangGraph and AGNO responsibilities.
- Agent and tool interface contracts.
- Conversation storage schema.
- Conversation editing and branching model.
- Streaming transport and event schemas.
- Structured response schemas.
- Authentication between backend services.
- Agent state persistence mechanism.
- LLM provider and model selection.
- Retry, timeout and execution budgets.
- Quantitative performance targets.
- Deployment architecture.

These decisions must be finalized during the
architecture and technical design phases.

---

### MOD-02 — `02_COURSE_DISCOVERY_AND_GRAPHRAG.md`

The following remain intentionally unresolved until source-code audit, non-functional requirements, architecture and technical design phases:

- Existing catalogue and curriculum metadata availability, completeness and quality.
- Existing student profile, enrollment and learning-progress capabilities.
- Representative seed catalogue size, educational taxonomy breadth and evaluation dataset design.
- Final graph entity types, relationship semantics, properties, identifiers and constraints.
- Graph extraction, normalization, validation and maintenance workflow.
- Graph relationship provenance representation and review mechanism.
- Catalogue-to-graph and catalogue-to-index synchronization triggers and consistency strategy.
- Public versus restricted graph and retrieval data representation and authorization enforcement.
- Retrieval storage selection, index strategy, embeddings, sparse retrieval method and document representation.
- RRF configuration, candidate limits, reranking method and final personalization ranking approach.
- Entity linking, graph retrieval strategy, traversal bounds and context construction.
- Learning-profile representation, evidence aggregation and proficiency assessment rules.
- Dependency resolution, constraint validation and learning-path optimization algorithms.
- Effort estimation, prerequisite satisfaction and course-overlap measurement methods.
- Saved-roadmap persistence, progress representation and revision/versioning strategy.
- Agent responsibilities, orchestration patterns and framework allocation.
- Business-service interfaces, inter-service authentication and authorization contracts.
- Structured response schemas, roadmap visualization design and dashboard navigation.
- Observability event schemas, evaluation fixtures and quantitative acceptance thresholds.
- Local resource budgets, free model and API availability, quotas, licensing and deployment strategy.
- Retry, cancellation, timeout, caching and execution limits.

These decisions must not be treated as finalized by the examples, illustrative graph relationships or potential technology allocations in this specification.

---

### MOD-03 — `03_ADAPTIVE_AI_TUTOR(1).md`

The following remain intentionally unresolved until the codebase audit, non-functional requirements, architecture and technical design phases:

- Availability and completeness of existing course-player context, course metadata, transcripts, documents and progress records.
- Representative lesson corpus, reviewed assessment fixtures and educational concept coverage.
- Lesson and playback context contracts, context selection and citation representation.
- Integration with MOD-11 source versions, timestamp metadata, index updates and access-aware retrieval.
- Retrieval scope, filtering order, chunk selection, reranking, graph expansion and context construction.
- Canonical concept mapping and handling of unsupported or ambiguous concepts.
- Quiz generation prompts, validation methods, question reuse, permitted counts and resource limits.
- Question, attempt, answer, rubric and assessment-history representation and persistence.
- Objective scoring policies, including multiple-correct partial credit, and semantic rubric evaluation criteria.
- Grading uncertainty, reassessment, correction and evidence supersession behavior.
- Mastery evidence aggregation, qualitative transition criteria, recency and difficulty weighting, and alignment with MOD-02 skill-level profiles.
- Distinction between assessed knowledge, exposure, declared proficiency and other contextual signals in persistence and presentation.
- Adaptive question selection, diagnostic coverage, hint tracking and spaced repetition algorithms.
- Historical assessment access, retention, restricted derived-content representation and cache invalidation after access changes.
- Business-service interfaces, inter-service authentication and authorization enforcement strategy.
- MOD-02 evidence exchange and interaction-driven roadmap reassessment contracts.
- MOD-06 memory and personalization integration boundaries and evidence reuse.
- Agent responsibilities, orchestration patterns, model selection and framework allocation.
- Tutor panel, quiz components, dashboard navigation and structured response contracts.
- Evaluation fixtures, grading agreement criteria, citation metrics, tracing schemas and quantitative acceptance targets.
- Free provider availability, quotas, licensing, local resource budgets, retry limits and deployment strategy.

Examples, conceptual workflows, qualitative labels and candidate technologies in this document must not be treated as finalized implementation architecture or database schemas.

---

### MOD-04 — `04_INTELLIGENT_CUSTOMER_SUPPORT(1).md`

Business implementation gates: actual refund window, course usage restrictions, policy applicability/version precedence, exceptions and eligibility rules; permitted account modifications and re-verification; explicit reconciliation allowlist, owner, risk classification and approval requirements; operator permissions and valid lifecycle transitions; severity rules and any service commitments. General approval of functional scope does not authorize unspecified mutations or policy exceptions. Recommended scope includes native tickets/dashboard, consent-based creation, narrowly scoped approved operations, P1 diagnostics and sanitized reviewed solutions, no separate support graph.

Technical decisions deferred: existing API and data availability; order/payment/refund and enrollment consistency mechanisms; tool contracts and inter-service authentication; policy corpus and ingestion/versioning; retrieval and reranking configuration; framework allocation (AGNO/LangGraph/LangChain); evidence representation and diagnosis strategy; case storage, lifecycle schema and operator interface; client telemetry and retention; structured response and streaming schemas; idempotency, reconciliation and postcondition mechanisms; approval integration; evaluation fixtures, thresholds, trace schemas and redaction; free model quotas, licensing, local resource budgets, deployment, timeout/retry/cancellation limits. No codebase audit or implementation verification has occurred.

---

### MOD-05 — `05_AUTONOMOUS_TRANSACTION_AGENT(1).md`

### 14.1 Confirmed owner decisions

| Decision | Approved outcome |
|---|---|
| Refund policy | Defer to business-rule design; block refunds until applicable policy exists |
| Multi-course refunds | Individual course and whole-order support |
| Refund access | Defer access timing and progress retention until policy defined |
| Pre-checkout price change | Fresh approval |
| Reconciliation | Narrow verified enrollment recovery allowed |
| Compensation | Explicit authorization required |
| Periodic jobs | P1 deterministic reconciliation subject to design |
| Post-initiation price | Honor valid initiated terms |
| Multi-course validation | Complete selection before payment; recover missing entitlements afterward |
| Partial amounts | Policy-required deductions P0; advanced discretionary workflows P1 |
| Cart cleanup | Purchased items only, idempotent and concurrency-safe |
| Distinct duplicate payments | Record, verify, prevent duplicate entitlement and investigate; no automatic refund |
| AI independence | Initiated financial processing survives AI outage or conversation deletion |
| Shared commerce | Same authoritative conventional and AI business services |

### 14.2 Business implementation gates

Actual refund windows, eligibility restrictions, usage rules, reasons, deductions, policy version applicability, exceptions and operator permissions; access suspension/revocation timing and learning progress retention; checkout validity/expiration and cancellation rules; explicit reconciliation allowlist, risk classification and approval requirements; exceptional compensation policy. No general scope approval authorizes unspecified exceptions. Refund execution remains blocked until applicable policy and consequences are defined.

### 14.3 Technical decisions deferred

Existing dynamic pricing/snapshot/cart/order/payment/refund implementation verification; provider API and event support, signature and idempotency mechanisms; exact state models, schemas, API/tool contracts and inter-service authentication; approval validity and binding mechanism; monetary allocation and rounding details; concurrency/atomicity strategy; event persistence, retry/backoff and reconciliation job infrastructure; framework allocation; structured UI contracts; trace redaction, retention and evaluation thresholds; local resource needs, free quotas and deployment. No codebase audit or architecture finalization has occurred.

### MOD-06 — `06_MEMORY_AND_PERSONALIZATION(1).md`

Mem0 version and exact capabilities; integration and storage/provider allocation; consent UI and retention windows; source lineage, deletion/suppression mechanism and backup cleanup; context composition limits and summary strategy; evidence mapping between skill and concept levels; concurrency and cache consistency; user/agent scope contracts; provider data handling, model/embedding selection, quota and local resource verification; ranking thresholds and evaluation datasets; trace schemas, UI contracts, latency and reliability targets. All deferred to approved technical design/MOD-07/08/10. Proposed product defaults (opt-in, deletion/source behavior, interaction-driven consolidation) are reviewable, not previously approved decisions.

### MOD-07 — `07_EVALUATION_AND_OBSERVABILITY(1).md`

Langfuse deployment mode/version and retention; RAGAS version/metric compatibility; trace propagation/instrumentation approach; redaction and access policy details with MOD-08; fixture formats and storage; evaluator provider/model and calibration rubric details; CI execution budgets and scheduling; final baseline thresholds and MOD-10 service targets; corpus/graph snapshots and exact relevance labels; authorized feedback event collection; deletion and backup retention windows. These are technical-design decisions, not finalized architecture.

### MOD-08 — `08_AI_SECURITY(1).md`

Guard provider account eligibility/quotas/privacy; exact local detection approach; service authentication; policy and tool metadata representation; retention/deletion windows; streaming buffering; quota thresholds; graph and corpus quarantine mechanics; incident storage and recovery; test corpus sizes and calibrated semantic targets. These remain open until design/MOD-10. Existing implementation not verified.

### MOD-09 — `09_FRONTEND_AND_GENERATIVE_UI(1).md`

Existing frontend baseline and component library; design tokens/layout; route structure; state management and cache strategy; streaming transport/event contracts; component schemas/versioning and persistence; validation/sanitization library; graph/chart rendering and accessible alternatives; approval/action contracts; history branching and concurrency; quiz draft recovery; timestamp metadata; monitoring access; performance budgets and testing tools; deployment/free-tier feasibility. MOD-06 approval metadata must be reconciled by owner. No final selection here.

### MOD-10 — `10_NON_FUNCTIONAL_REQUIREMENTS(1).md`

Independently proposed: workload sizes, latency/TTFT budgets, per-run ceilings, token/quota allocations, queue caps, local resource targets, evaluation dataset sizes and gates, retention windows, backup/recovery objectives and selective test strategy. These proposed decisions were approved as the requirements baseline on 2026-12-17; provisional targets still require calibration. Reference hardware is historical and must be verified. Free providers and actual model limits/terms not verified. 99%/95% availability aspirations apply only to explicitly monitored operating windows and are not contractual or measured. No architecture/transport/schema/model selection, exact approval lifetime, payment replay TTL, support/refund policy or access/assessment retention rule finalized. Retention and deletion windows require review of business/privacy obligations and provider feasibility. MOD-06 approval metadata remains unresolved; do not implement its assumptions as approved until owner review. MOD-11 will determine media/transcription/ingestion sizes, formats and workload budgets. Audit may revise numeric targets, but never waive mandatory security/financial/zero-cost invariants without explicit scope decision. Document target revisions with baseline, reason, tradeoff and approval before claiming acceptance.

### MOD-11 — `11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md`

This is a grouped register, not a replacement for each module's complete pending-decision section. B = product/business gate; T = technical-design decision; A = audit/verification; R = review/approval. Do not reopen already approved owner decisions without new evidence.

| Module | Unresolved decisions and gates |
|---|---|
| MOD-01 | T: AGNO/LangGraph allocation, agent/tool contracts, conversation persistence and branching, streaming/event/structured UI contracts, state storage, inter-service auth, model/provider, retry budgets and deployment; calibrate MOD-10 targets. A: existing services. |
| MOD-02 | A: catalogue/curriculum/profile/progress coverage. T: taxonomy breadth, canonical graph constraints, extraction/review/provenance, public/private graph and index synchronization, dense/sparse models/RRF/rerank/traversal, profile aggregation, effort/cost/overlap optimization, roadmap persistence/revisions, UI and evaluation fixtures. B: prerequisite advice remains advisory; no new purchase restriction. |
| MOD-03 | A: course player, sources and progress. B/T: objective/partial-credit grading, semantic rubrics, correction/reassessment, mastery transitions and recency, historical assessment access/retention after revocation. T: question/attempt representation, retrieval scopes, adaptive selection, citations, quiz recovery, evidence exchange MOD-02/06, evaluation and UI contracts. |
| MOD-04 | B: actual refund policy/window/usage/exceptions/version precedence, allowed account changes/re-verification, reconciliation allowlist/risk/approval, operator roles and ticket transitions/severity/SLA. T: policy corpus, case storage, diagnostics, tools/auth, idempotency, trace and UI contracts. |
| MOD-05 | B: refund policy, access suspension/revocation timing, progress retention, checkout expiry/cancellation, exceptional compensation, exact deduction/reasons/rounding and operator authority; refund execution blocked pending applicable policy. T/A: verify pricing/snapshot/cart/order/payment/refund, provider signatures/events/idempotency, state consistency/concurrency, reconciliation persistence, approval binding, test mode integration and redaction. Approved multi-course/whole-order, changed-price reapproval, duplicate-payment handling, scoped reconciliation and shared commerce decisions remain intact. |
| MOD-06 | R: supplied spec explicitly proposed, owner review unresolved; do not silently approve. B/T: opt-in consent, memory admission/forgetting, retention/source deletion, episodic and personalization scope, evidence hierarchy. T: Mem0 allocation, provider/storage, context limits, conflict resolution, cache/backup suppression and evaluation. |
| MOD-07 | T/A: Langfuse deployment/version/retention, RAGAS metric versions, instrumentation, redaction, benchmark storage/labels, judge calibration, CI quota, trace-to-fixture and feedback; calibrate targets with MOD-10. |
| MOD-08 | A: Lakera free availability/privacy and guard terms. T: local detection, service identity, scoped policies, quarantine, streaming buffers, incident/retention, adversarial suite calibration and containment; deterministic authorization nonnegotiable. |
| MOD-09 | A: existing frontend/component library. T: route/layout/tokens, state/cache, streaming, component registry/schema/versioning, sanitation, chart/graph accessibility, approval contracts, quiz recovery, citation metadata and deployment. R: MOD-06 status reconciliation. |
| MOD-10 | Approved baseline but T/A: calibrate workload/latency/quality/resource limits; verify current hardware, provider terms/quotas, operating windows and actual deployment; retention/privacy/legal policy and financial replay TTL; exact auth/transport/model/architecture not final. No SLA or benchmark claim. |
| MOD-11 | R: this specification pending. B: accepted media rights, public preview policy, instructor/operator review rights, source retention and historical derived artifact access, strict revocation vs bearer-link residual window. T/A: actual course assets/player/storage, provider zero-spend controls, formats/codecs/limits, ASR language/model/time slicing, parsing/OCR, chunking winner, embedding/sparse/reranker, graph evidence policy, job durability/triggers, activation and deletion consistency, citation resolution, storage and benchmark calibration. |

Cross-module critical gates before implementation: confirm MOD-06 and MOD-11 review status; audit existing code and data; define financial/refund/access and retention policy before related mutations; verify provider entitlement/terms/cost controls; settle source authorization and graph visibility; calibrate actual hardware constraints; establish approved architecture and technical designs only after audit. No critical ambiguity prevents drafting this proposal now.

## Appendix C — Source register and integrity

Supplied copies read directly; filenames with `(1)` are upload suffixes, not additional versions. SHA-256 identifiers document this consolidation input snapshot, not repository commit IDs. Original specs carry full business rules and acceptance criteria. Preserve them in the repository as separate documents; this consolidation does not duplicate every sub-clause verbatim.

| File | SHA-256 |
|---|---|
| `project_context.md` | `8d3a02589417c18a0135f03c8f365c5381fbb09660daa9cf35508c8bf91083e1` |
| `Utkarsh_Raghuvanshi_Resume_Context(1).md` | `0bfdb816316f9f553def5549d7761a7f7684984442c5a052a16169d4371b3a6d` |
| `01_AI_ASSISTANT.md` | `4cd8eb0caaad39f938e65d6b316e8abb9d7951b2e593862b7e8e853bf6e19457` |
| `02_COURSE_DISCOVERY_AND_GRAPHRAG.md` | `33fd125056d8811e689fd62c6e24f46dd887d9fb7e8e3c3b1423bf08d554192f` |
| `03_ADAPTIVE_AI_TUTOR(1).md` | `ddd22846f339af60248d905603f0381f9cedd28c454d8b748bb605a2073e47f5` |
| `04_INTELLIGENT_CUSTOMER_SUPPORT(1).md` | `0130e6c5fea247432438e595a11035d610fe6f2b0117853fc7df5aee650bf8bf` |
| `05_AUTONOMOUS_TRANSACTION_AGENT(1).md` | `a756f3e4b1782ba7bd640431ecbb1713e840487f123eb8197be97a54c9573b41` |
| `06_MEMORY_AND_PERSONALIZATION(1).md` | `e289ae2311bb84179d7e556a41bacd93a517e98b00aa385e1203b1eecff1be3b` |
| `07_EVALUATION_AND_OBSERVABILITY(1).md` | `9d6e4494e4759331623b127ed4a9a1e3e27b470347fb2e1ec135e515bcb9fe50` |
| `08_AI_SECURITY(1).md` | `746727f6b5767e92bf1bb2e89d3798bb136ff78d5a7ad9204938c8769144d71e` |
| `09_FRONTEND_AND_GENERATIVE_UI(1).md` | `cce739b4ba9ad0b5ea2ce9b6f71be87d972c1242c5b841c45c68f93e5e0e22a5` |
| `10_NON_FUNCTIONAL_REQUIREMENTS(1).md` | `698b41c1994f11f3d7fc2aeaabf3eb9d822cd501867253e6771022f3e9abcccf` |
| `11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md` | `4ac65d790e9afd7c595bf1560427af911700b409667647294c7f754d39eaaf3b` |

## Change history

| Version | Date | Description | Status |
|---|---|---|---|
| 0.1 | 2026-12-17 | Consolidate all eleven modules, preserve approval gates, priorities, requirements, constraints and decisions; prepare audit. | Proposed |
| 0.1 approval annotation | 2026-12-20 | Annotate MOD-06 and MOD-11 effective scope. The supplied-copy digests and historical draft narrative refer to the original inputs. [Phase 2 change log](requirements/reconciliation/REQUIREMENT_CHANGE_LOG.md) records the interpretation and outstanding gates. | Documented owner approval for module scope |

## Phase 2 approved baseline — revision 1 — 2026-12-20

The owner approved option A for P2-01 through P2-12. This section and the corresponding module amendments govern the conflicts and pending policy descriptions in the original consolidation above. Original requirements, priorities, historical approvals and audit evidence retain their provenance. [Approved decisions](requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Version history](requirements/reconciliation/REQUIREMENT_CHANGE_LOG.md).

- Preserve verified conventional behavior and records, with wallet and subscriptions conventional-only. Use authoritative prices, exact paid allocations and valid initiated terms. Checkout targets of 15 minutes from approval to initiation and 30 minutes from initiation depend on provider capability verification. Permit only scoped actions and confirmed verified enrollment repair. A demo refund is consumption-independent through 168 hours after verified capture for synthetic test-mode orders only. On verified completion revoke refunded access and preserve independent access and safe owned historical summaries. Commercial refund policy requires separate approval.
- Use consented support cases with a designated demo operator and reviewed policies. Limit the assistant profile proposal to a verified own display-name edit. Require rights and designated review for source activation, previews and consequential prerequisites. Use versioned formative grading and explicit acceptance for material saved roadmap revisions.
- Persistent personalization defaults off. Ordinary conversational context and authorized progress tracking continue independently. Keep personalization memory, conversation and authoritative learning records distinct.
- Use a shared evaluation inventory with independent suite metrics, denominators, thresholds and critical safety gates. Report unrelated measures separately and preserve the original calibration targets.
- Use scheduled local-first demos and zero incremental cost. Future suitable free-tier cloud deployment remains eligible after verification and separate authorization. Private external processing requires qualified terms, cost controls and explicit owner approval.
