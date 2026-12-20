# StudyNotion AI — Frontend Improvements and Generative UI

## 1. Document Metadata
- Module ID: MOD-09
- Module Name: Frontend Improvements and Generative UI
- Version: 1.0
- Requirement Status: Approved
- Implementation Status: Not Verified
- Priority: P0
- Document Type: Functional Requirement Specification
- Date: 2026-12-16
- Approval Basis: Project owner explicitly approved the MOD-09 functional proposal on 2026-12-16.
- References: project_context.md, Utkarsh_Raghuvanshi_Resume_Context.md, MOD-01–08 supplied specifications (filename suffixes may differ).

MOD-06 supplied file is internally marked proposed v0.1; its functional rules are used as dependency assumptions, not independently approved here. MOD-01–05 and MOD-07–08 are marked approved. MOD-09 is approved by the project owner; this approval does not independently change MOD-06 approval metadata. No code audit, implementation, final architecture, API contract, schema or framework allocation is included.

## 2. Objective
Deliver a production-oriented AI-native React/TypeScript learning experience with a unified assistant, validated dynamic component composition, interactive learning artifacts, evidence visualization and secure authorized actions. Preserve conventional StudyNotion workflows. Complement the resume-described Invoice Auditor with user-facing AI engineering rather than duplicating orchestration technology.

## 3. Design Principles
- One assistant and shared conversation semantics across all surfaces; no manual agent selection.
- Model proposes presentation; trusted application validates content, renders approved components and authorizes actions.
- NestJS remains authoritative for identity, business data and operations; separate Python/FastAPI AI direction retained.
- Prefer reusable components, incremental modernization, accessible defaults and zero-cost dependencies.
- Show evidence, uncertainty and actual execution state; never hidden reasoning.
- P0 means essential final functionality, not first development phase. P1 enhancements and P2 future expansion do not block P0 acceptance.

## 4. Target Users
Guests: public discovery/general help, session-based chats permitted. Students: private learning, tutoring, support, transactions, memory and saved artifacts. Instructors: preserve conventional functionality and public assistant access. Authorized support operators: minimal ticket dashboard, not unrestricted conversation access. Developer/evaluator: restricted operational tooling. No new instructor/admin AI agents.

## 5. Functional Requirements

### FR-FE-001 — Incremental modernization (P0 usability; P1 visual polish)
Improve navigation, home, catalogue, course details, student dashboard, player, cart, account settings and support pages; preserve instructor and existing business functionality. Consistent typography, reusable components, loading/empty/error states, accessible forms and responsive navigation. Optional theme toggle and extensive visual refresh P1. Learn design systems and incremental migration. Dependencies: existing platform, MOD-01/09.
Acceptance: existing authentication, discovery, enrollment, playback, progress, cart and instructor flows pass regression tests wherever supported by audited baseline; no feature removed without approval; mobile and desktop layouts remain usable.

### FR-FE-002 — Full-screen AI workspace (P0)
Provide history sidebar, composer, conversation content, structured blocks, citations, progress, stop control, clarification, suggested actions and access to saved roadmaps, assessments, tickets and memory settings. On mobile use collapsible navigation. Single assistant automatically routes intent. Learn asynchronous conversational UI. MOD-01 through 08.
Acceptance: representative discovery, tutor, support and purchase requests use one workspace without manual agent selection; access is role-scoped; history and composer survive ordinary navigation where feasible.

### FR-FE-003 — Global assistant panel (P0)
Open/close/expand without destroying conversation or interrupting current activity. Indicate relevant page context (course, lesson, cart, dashboard, transaction), allow removal where applicable; validate against authorized backend resources. Scope in-flight requests to their original context. Learn shared state and context engineering. MOD-01/08.
Acceptance: moving between workspace and panel preserves thread; navigation updates subsequent context, not pending proposals or in-flight scope; manipulated IDs do not grant access.

### FR-FE-004 — Conversation lifecycle (P0/P1)
P0 new chat, automatic titles, list, resume across login, rename, delete, chronological order, stop and isolation. Guest persistence may be session-based. P1 search, pin, edit/regenerate with consistent branching semantics. Never replay consequential actions because of edits or regeneration. Business artifacts persist independently; source-conversation deletion respects MOD-06 provenance invalidation. Learn state/version management. MOD-01/05/06/08.
Acceptance: independent chats persist; deletion prevents access; unauthorized reads fail; historical edits do not duplicate orders, tickets or assessments; memory source invalidation follows MOD-06.

### FR-FE-005 — Streaming and execution visibility (P0/P1)
Stream safe text and validated completed component blocks; display actual received, routing, retrieval, tool, approval, generation and terminal states. Distinguish failed, cancelled, partial, awaiting approval and successful. Deduplicate and order events; recover authoritative state after disconnect. P1 expandable sanitized capability summaries and timing. Never reveal chain-of-thought or raw sensitive tool data; inspect sensitive output before release. Learn event-driven UI, cancellation and reconnect. MOD-01/07/08.
Acceptance: text arrives incrementally; duplicate/out-of-order events do not duplicate messages or regress terminal state; reconnect reconciles persisted result; stopping does not reverse external effects; protected partial output never leaks.

### FR-FE-006 — Validated generative UI (P0)
Support Markdown, code display, cards, tables, readiness summaries, roadmaps, progress, quizzes, feedback, citations, support diagnostics/checklists/tickets, cart, approvals, transaction timeline, memory notices, warnings and suggested actions. Compose multiple approved components in one response; support user state and authorized actions for quizzes, plan saves/revisions and transactions. Validate structure and semantics, resource identities, URL destinations, authoritative values and actions; reject unknown types safely. No generated executable HTML/JS or arbitrary tool arguments. Persist enough validated presentation context to reopen history while refreshing mutable business state. Learn typed structured outputs, registry dispatch, validation and component state. MOD-01/02/03/04/05/06/08.
Acceptance: valid mixed response renders; malformed/unknown blocks fall back to safe text without breaking other blocks; fabricated prices, unsafe URLs, unknown actions and injected markup never execute; historical action cards cannot bypass current eligibility.

### FR-FE-007 — Course recommendations (P0)
Reuse verified course cards showing title, available metadata, price, instructor, rating, duration, skill relevance, ownership, readiness, rationale and links/actions. Missing values explicitly unknown. Add-to-cart and checkout use existing authorized workflows; no auto-purchase. Learn data-driven rendering and recommendation explainability. MOD-02/05.
Acceptance: strict-budget violations excluded; owned course identified; unavailable course flagged; current price revalidated at action; unverified IDs cannot act.

### FR-FE-008 — Course comparisons (P0)
Render consistent dimensions including price, effort, difficulty, prerequisites, skill overlap, ownership and goal fit as available. Follow-up refinements preserve constraints; responsive comparison layout. Learn semantic tables and uncertainty handling. MOD-02.
Acceptance: missing ratings/durations not invented; comparison references correct resources; guest sees only public information; mobile table remains navigable.

### FR-FE-009 — Interactive saved roadmaps (P0)
Show ordered expandable stages, dependency evidence, status, course links, effort, cost, coverage gaps and progress. Save explicitly, list/reopen/rename/delete multiple independent plans in dedicated dashboard. Refresh facts on access; allow manual completion only with distinct evidence label. Learn persistent artifacts and state reconciliation. MOD-02/03/06.
Acceptance: persisted plans survive sessions; owned courses not counted twice; no course for skill remains visible; manual completion not verified mastery; saving/deleting plan does not purchase or alter domain records.

### FR-FE-010 — Roadmap changes (P0/P1)
P0 interaction-driven reassessment; show added/removed/reordered/rescheduled stages, reasons, impact on effort/cost and constraints. Explicit accept/reject before material replacement; preserve completed records. P1 compare multiple validated alternatives by cost/time/coverage. Learn revision/diff UX. MOD-02/03.
Acceptance: rejected revision leaves original intact; acceptance applies correct validated version; stale proposal requires refresh; factual progress updates do not silently replace plan.

### FR-FE-011 — Graph visualization (P0/P1)
P0 readable dependency paths and prerequisite explanations; P1 bounded interactive educational subgraph with inspectable nodes, typed/directed edges, provenance, optional vs mandatory and uncertain relationships, relevant expansion and authorized links. Accessible list alternative; no whole-graph browser. Learn graph visualization and GraphRAG explainability. MOD-02/08.
Acceptance: edges trace to actual retrieved evidence; optional relations not mandatory; cyclic/large graph bounded; no restricted graph information leaks; keyboard/text alternative available.

### FR-FE-012 — Skill gaps and progress (P0/P1)
Show qualitative readiness, missing/unknown/needs review/satisfied, evidence source and conflicting evidence. Separate actual lesson/course completion, assessment marks, manual milestone and inferred mastery. P1 personalized mastery graph overlay. Learn evidence-aware visualization. MOD-02/03/06.
Acceptance: course completion not automatic mastery; unknown not missing; numerical charts only for actual measurements with denominators; no fabricated mastery scores.

### FR-FE-013 — Contextual course player tutor (P0)
Collapsible tutor with course/lesson context, quick actions (explain, summarize, quiz, prerequisites), shared conversation, streaming, sources and assessment history. Preserve video playback and lesson navigation; scope current-time questions only if metadata available. Learn context-aware interfaces and media navigation. MOD-01/03/08/11.
Acceptance: opening/closing does not reset playback; lesson changes affect subsequent requests only; protected source links reauthorize; timestamp unavailable yields lesson-level citation, not fabricated timestamp.

### FR-FE-014 — Quiz participation and assessment history (P0/P1)
P0 single/multiple-choice, true/false, short descriptive and scenario questions using approved formats; answer, skip, submit, recover available responses, pending/evaluated/invalid states, review completed attempts. Preserve original question/rubric basis. Never send hidden answer keys/private rubrics before eligibility. P1 timed assessments, additional non-executable formats, hints and adaptive difficulty where MOD-03 permits. Learn interactive forms, durable submissions and assessment security. MOD-03/08.
Acceptance: all P0 types submit; skipped distinct from incorrect; duplicate submission produces one grade/evidence update; failure preserves submission where feasible; hidden answers absent from unauthorized client payload; history isolated.

### FR-FE-015 — Feedback and revision (P0/P1)
Display actual score where valid, per-question correctness, explanations, available rubric-level feedback, misconceptions, evidence, suggested revision and links. Distinguish assisted/skipped answers, uncertain evaluation and invalid questions. P1 flashcards, progressive hints, spaced repetition, diagnostic mode and teach-back consistent with MOD-03; no autonomous background agents. Learn adaptive UI and evaluation feedback. MOD-03/02/06.
Acceptance: failed grade never shown as zero or invented score; review uses original attempt; revision targets supported weak concepts; mastery changes only through authorized evidence.

### FR-FE-016 — Support diagnostics (P0/P1)
Show issue summary, verified facts, user reports, suspected cause/unknowns, policy citations, troubleshooting checklist, actions and status timelines. P1 consented richer sanitized client diagnostics and duplicate-ticket suggestions. No raw credentials/tool data. Learn evidence-driven workflows. MOD-04/05/08.
Acceptance: verified payment with missing enrollment not marked resolved or advised to repay; checklist step completion not automatic resolution; degraded investigation accurately labeled.

### FR-FE-017 — Tickets and human escalation (P0)
Preview sanitized case, obtain explicit request/consent, create once, display actual ID, status/history, evidence, requested info, resolution notes; list own tickets, continue, confirm outcome, request closure/reopening. Minimal role-scoped operator dashboard for assigned/authorized cases and permitted transitions, project owner may demonstrate. Distinguish escalation from transaction approval; no SLA promises. Learn role-specific interfaces and state transitions. MOD-04/08.
Acceptance: rejected draft creates no ticket; duplicate create no duplicate case; valid transitions retained; unauthorized transitions/read denied; advice alone not resolution; queued status when operator unavailable.

### FR-FE-018 — Cart, purchase/refund proposals and approvals (P0)
Render exact resources, item amounts/total/currency, current pricing/snapshot, budget, refund basis, consequences, validity and test-mode indicator. Confirm/reject specific server-bound proposal; changed/expired terms require fresh approval. Use authorized Razorpay test checkout; never ask for raw payment credentials. Approval distinct from checkout initiation, payment verification and entitlement completion. Learn HITL, trusted state and TOCTOU. MOD-01/05/08.
Acceptance: reject/expire prevents initiation; duplicate click/replay produces no duplicate effect; changed amount invalidates old proposal; cross-user/forged approval rejected; no real-money flow.

### FR-FE-019 — Transaction status and recovery (P0/P1)
Display separate approval/order/payment/enrollment/refund statuses and verified timelines, partial success, pending/uncertain/reconciliation states. Refresh and resume durable authorized state across sessions/conversations, browser closure or AI outage; safe status checks before retry. Conventional transaction history remains available. P1 enhanced audit timeline/failure simulator restricted to developer/test use. Learn durable workflows, idempotency and reconciliation UI. MOD-04/05/08.
Acceptance: verified payment without enrollment shown partial; callback alone not success; uncertain operation not automatically retried; resume does not create second order; chat deletion/cancellation does not erase or reverse business transaction; refund access consequences reflect backend state.

### FR-FE-020 — Memory management (P0/P1; MOD-06 approval dependency)
Default persistent personalization off until opt-in. Visible state and automatic extraction notice; list categories/provenance, add/edit/delete, clear all with confirmation, enable/disable. Off blocks persistent reads/writes but does not erase data or prevent domain operations. Show logical exclusion and pending cleanup accurately; distinguish memory, conversation and domain records. P1 explainable personalization, temporary memory mode with transcript-retention disclosure, owned memory export. Learn consent and privacy UX. MOD-06/08.
Acceptance: disabled mode prevents persistent reads/writes; cancelled clear-all retains memories; forgotten facts not resurrected from history; deletion failure not falsely reported complete; settings accessible while off; another user's data inaccessible.

### FR-FE-021 — Citations and evidence (P0)
Inline source markers and expandable evidence list with authorized titles, excerpts where allowed, relevant course/lesson links, graph paths, policy references, evidence type and limitations. Timestamp seek only with validated metadata (MOD-11 dependency). Reauthorize protected navigation; never invent citation or expose paid content to guests. Learn grounded response design. MOD-02/03/04/08/11.
Acceptance: citation resolves to supported evidence; revoked access denied; absent timestamp not fabricated; unverified inference distinguished; citations cannot execute unsafe URLs.

### FR-FE-022 — Error, cancellation and degraded mode (P0)
Clear error with preserved verified partial data, safe next action and retry when appropriate; distinguish network interruption, model quota, graph/retrieval failure, unsupported output, authorization failure, stale approval and uncertain transactions. Keep ordinary course browsing/playback/cart/support accessible when AI fails, subject to underlying service availability. Stop generation separately from business cancellation. Learn resilience and graceful degradation. MOD-01/02/03/04/05/06/08.
Acceptance: failed graph not labeled GraphRAG success; malformed block does not crash; stream reconnect retrieves state; uncertain payment offers status/reconciliation rather than blind retry; AI outage does not break independent platform flows.

### FR-FE-023 — Secure rendering and action authorization (P0)
Apply MOD-08 schema/semantic checks, sanitized Markdown, allowed component/action registry, restricted URLs, backend identity/ownership/role and current eligibility checks, trusted approval details and replay protection. Hide controls for UX only, never as security boundary. Treat all model, retrieved and student-provided data as untrusted; do not expose secrets, hidden context, raw tool outputs or premature answers. Clear private UI state on identity changes; prevent sensitive persistence/caching leakage. Learn XSS prevention, authorization, output handling and defense in depth. MOD-08 FR-AS-016/018/019, all modules.
Acceptance: malicious markup/links, forged cards/actions, cross-user IDs, stale approvals and injected grading instructions cause no prohibited effects; protected partial output is not released; unauthorized user cannot recover previous user's cached content.

### FR-FE-024 — Responsive, accessible, efficient UI (P0/P1)
Support mobile/desktop and keyboard navigation, visible focus, accessible labels, meaningful status announcements, reduced motion, readable contrast, non-color-only statuses, semantic tables/forms and graph text alternative. Avoid excessive rerendering during streaming, bound lists/graphs, defer heavy views, maintain scroll intent, prevent duplicate requests and preserve playback. P1 richer visual polish; concrete performance/accessibility thresholds MOD-10. Learn frontend performance and accessibility. All modules.
Acceptance: representative flows usable at narrow and wide viewports and via keyboard; no inaccessible modal focus trap; stream does not forcibly scroll user reading history; large history/graph test remains bounded; no hidden paid dependency.

### FR-FE-025 — Feedback and operational visibility (P0/P1)
P0 reuse Langfuse for authorized trace/score/latency/token/failure inspection per MOD-07; no duplicate monitoring stack. P1 thumbs up/down and optional comments tied to response/trace, lightweight grouped failure/evaluation summary only if existing tooling insufficient. Show sample counts, coverage, missing telemetry and versioned runs; restricted developer access. Human support dashboard remains P0 separate domain need. Learn observability-driven debugging. MOD-07/08.
Acceptance: developer locates failed benchmark and trace; missing telemetry not success; feedback maps to correct response; users cannot access private traces; no benchmark improvement claimed without measurement.

### FR-FE-026 — Advanced generative UI (P1/P2)
P1 bounded clarification forms only when multiple required fields genuinely needed; stateful filters and alternative comparisons; optional expanded artifact view reusing same state and components, not a second app; flashcards and graph overlay per MOD-02/03; safe rendering/version compatibility checks. P2 consider collaborative/multimodal experiences only with approved dependency scope; no arbitrary generated apps, executable coding environment, voice, background agents or visual workflow builder in initial scope. Learn stateful component orchestration and progressive disclosure.
Acceptance: submitted clarification preserves original intent and unchanged constraints; incomplete forms accepted where feasible; action state survives expansion; no unsupported component or executable payload can run.

## 6. Cross-Cutting Business Rules
- BR-FE-001: NestJS authoritative business values and backend authorization; no LLM-generated price, status, grade or entitlement treated as fact.
- BR-FE-002: One unified assistant; reuse shared UI/state and domain workflows rather than parallel engines.
- BR-FE-003: Validate every structured block, action and resource; safe text fallback cannot become executable.
- BR-FE-004: Sensitive actions require explicit specific valid approval, current terms and backend revalidation; Razorpay test mode only.
- BR-FE-005: Presentation, conversation and durable business state separate; deleting chats cannot erase orders/assessments; MOD-06 provenance rules apply.
- BR-FE-006: Unknown information, estimates, inferences and actual measurements clearly distinct; no fabricated evidence.
- BR-FE-007: Role/ownership/content authorization applies to every read, action and source navigation; no raw hidden answers, private reasoning or secrets.
- BR-FE-008: Material roadmap revisions need acceptance; no financial side effect from saving plans.
- BR-FE-009: No paid dependency without owner approval; preserve existing functionality; no unverified implementation claims.
- BR-FE-010: UI status reflects actual state; cancellation is not rollback; uncertain transaction requires reconciliation before retry.

## 7. Edge Cases and Non-Functional Expectations
| Scenario | Required behavior |
|---|---|
| Stream disconnect/duplicate events | Preserve validated partial result, reconcile state, deduplicate |
| Unknown component or malformed output | Safe readable fallback; no arbitrary execution |
| Price changes / approval expires | Show refreshed terms and require fresh approval |
| Payment verified, enrollment missing | Partial state and authorized recovery, no second payment |
| AI unavailable after checkout | Conventional transaction status and independent processing |
| Lesson changes mid-answer | Keep original request scope; update next request context |
| Restricted citation / revoked access | Reject navigation and protect content |
| Quiz submission retried | One grade/evidence update; preserve attempt |
| Graph unavailable or cyclic | Accurate degraded result; bounded traversal; text fallback |
| Memory disabled/deletion incomplete | Stop reads/writes or exclude forgotten facts; report cleanup accurately |
| Logout/account switch | Clear private client state and reauthorize |
| Support operator unavailable | Queued/unresolved, no invented SLA |
| No results or catalogue gaps | Explicit limitation and labeled alternatives |
| User rejects revised plan | Preserve original and completed learning |

MOD-10 defines quantitative latency, throughput, accessibility conformance, resource and reliability targets. Use representative fixtures and negative tests; performance and improvement claims require measurement.

## 8. Technology and Learning Objectives
React/TypeScript remain required direction. Learn component registries, runtime schema validation, progressive streaming, event/state lifecycle, secure Markdown, accessible graph/chart rendering, persistent interactive artifacts, approval binding, consent and resilience. Potential free/open-source component, validation, graph and chart tooling may be evaluated after audit; no library or protocol selected. Reuse existing UI stack where suitable. Use Langfuse/RAGAS outputs from MOD-07 rather than duplicate evaluation infrastructure. MOD-08 guardrails complement deterministic security, never replace it. Free-tier availability and licensing must be checked during technical design. No new paid UI SDK, hosted graph renderer or monitoring stack.

## 9. Dependencies and Representative Workflows
| Dependency | Frontend responsibility |
|---|---|
| MOD-01 FR-UA-001/002/005–011 | Shared assistant, conversations, context, streaming, approvals, failures |
| MOD-02 FR-CD-004/008–017 | Course cards, comparisons, roadmap lifecycle, prerequisite/graph evidence |
| MOD-03 FR-AT-004–012/019/024/025 | Tutor, assessment integrity, progress, revision and recovery |
| MOD-04 FR-CS-012–016 | Diagnostics, tickets, human escalation and support UI |
| MOD-05 FR-TA-007/009/018–029 | Trusted approvals, durable financial states, recovery |
| MOD-06 FR-MP-012/013/015/018 | Consent, memory lifecycle, personalization controls (draft dependency) |
| MOD-07 FR-EO-023/024 | Existing observability tooling and feedback |
| MOD-08 FR-AS-016/018/019 | Approval, assessment and rendering integrity |
| MOD-10 | Measurable NFRs |
| MOD-11 | Content ingestion and timestamp evidence availability |

A. Discovery to purchase: student asks for course within budget → live progress → verified recommendation and comparison → select → trusted approval → test checkout → verified payment/enrollment status. Changed price requires new approval.
B. Learning plan: goal → graph evidence and gaps → validated roadmap → explicit save → later assessment-driven proposed revision → accept/reject; no purchase implied.
C. Tutor: open alongside lesson → scoped question → grounded answer/citation → quiz → submit once → review → revision; playback remains intact.
D. Support: investigate payment/enrollment discrepancy → verified facts/unknowns → authorized reconciliation or consented ticket → operator review/status → confirmation; no blind repayment.
E. Memory: opt in → inspect/correct/forget → verify future chats respect change; disable distinct from deletion.
F. Failure recovery: disconnect after checkout → reopen conventional transaction history → fetch persisted state → safe next action; no second order.
G. Developer: inspect actual failed evaluation in Langfuse → authorized trace → regression fixture; no invented metrics.

## 10. Priorities
P0: core modernization, all three assistant surfaces, history, streaming, secure generative UI, course comparison, saved roadmap/revision, prerequisite summaries, skill/progress, tutor/quiz/revision, support/tickets/operator dashboard, approvals and recovery, memory controls, citations, degraded mode, accessibility and existing observability access.
P1: extensive cosmetic redesign/themes, history search/edit/regenerate/pin, graph explorer/mastery overlay, alternative plans, advanced quiz formats/flashcards/hints, clarification forms, expanded artifact view, feedback, richer diagnostics and failure analysis.
P2: future approved multimodal/collaborative experiences; not initial acceptance.

## 11. Scope Exclusions
No complete frontend rewrite by default; no separate chatbot per agent; no arbitrary model-generated HTML/JS/apps, code execution, drag-and-drop workflow builder, general Neo4j browser, paid UI SDK/helpdesk, duplicate monitoring stack, real-money financial automation, instructor/admin AI agents, autonomous background learning agents, or unapproved new business rules. No finalized architecture or code audit.

## 12. Module Acceptance Checklist
- [ ] Existing supported platform flows pass regression tests.
- [ ] Workspace, panel and tutor share conversation semantics and scoped context.
- [ ] Persistent conversation operations and role isolation pass.
- [ ] Streaming, cancellation, reconnect and event deduplication pass.
- [ ] Valid mixed structured components render; malicious and malformed outputs safely rejected.
- [ ] Verified course cards, comparison, readiness, roadmap lifecycle and material revision pass.
- [ ] Skill evidence and progress remain distinct; graph summaries grounded.
- [ ] Tutor preserves playback; all P0 quiz types, history, feedback and safe recovery pass.
- [ ] Support diagnosis, consented tickets, operator authorization and transitions pass.
- [ ] Approval, stale terms, duplicate requests, payment/enrollment/refund status and recovery pass.
- [ ] Memory consent/CRUD/forgetting and source provenance rules pass when dependency approved.
- [ ] Citations reauthorize protected resources and never fabricate timestamps.
- [ ] Responsive keyboard-accessible flows, bounded rendering and degraded mode pass.
- [ ] Langfuse reuse, trace permissions and telemetry coverage checks pass.
- [ ] Relevant automated tests linked to FR/BR IDs; P1 tests when implemented.

## 13. Instructions for Implementation Agents
Treat this document as an approved functional specification, not a technical design. Read approved dependency specs and future architecture/design documents. Audit existing source before implementation; do not assume resume capabilities exist. Reuse existing components, services and UI conventions. Implement assigned scope only; do not invent business rules or paid dependencies. Maintain backend authority and security. Test valid and adversarial outputs, stale state, duplicate actions, cross-user access and failure paths. Associate tests with requirement IDs, document limitations and verify before marking complete.

## 14. Pending Technical Decisions
Existing frontend baseline and component library; design tokens/layout; route structure; state management and cache strategy; streaming transport/event contracts; component schemas/versioning and persistence; validation/sanitization library; graph/chart rendering and accessible alternatives; approval/action contracts; history branching and concurrency; quiz draft recovery; timestamp metadata; monitoring access; performance budgets and testing tools; deployment/free-tier feasibility. MOD-06 approval metadata must be reconciled by owner. No final selection here.

## 15. Change History
| Version | Date | Description | Status |
|---|---|---|---|
| 0.1 | 2026-12-16 | Initial functional proposal | Review draft |
| 1.0 | 2026-12-16 | Owner-approved functional specification; approval metadata updated, functional scope retained | Approved |

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-01, P2-05, P2-06, P2-07, P2-08, P2-09 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `FR-FE-001`, `FR-FE-014`, `FR-FE-016`–`FR-FE-021`, `FR-FE-023`. Preserve verified conventional behavior. Render scoped case status, permitted profile actions and actual checkout, refund and entitlement state. Preserve accurate pending and uncertain outcomes. Resolve citations and historical assessment content under current authorization. Show safe owned and authorized status independently from restricted payloads.
- `FR-FE-004`, `FR-FE-012`, `FR-FE-020`. Display persistent personalization off by default and distinguish it from conversational context and authoritative learning records. Disabling personalization does not disable the session or authorized progress tracking.
