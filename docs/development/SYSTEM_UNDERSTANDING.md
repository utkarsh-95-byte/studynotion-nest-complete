# StudyNotion AI System Understanding

Current snapshot on 2026-12-21. Phase 6 has a verified isolated conventional profile. Broader migration, external verification and M02 authorization remain open.

## Verified

The following findings come from Phase 1A–1C source inspection.

### Frontend

[`src/index.js`](../../src/index.js) mounts React, Redux and BrowserRouter. [`src/App.jsx`](../../src/App.jsx)
defines public and account-type-dependent dashboard and learning routes.
The Axios REST client uses REACT_APP_BASE_URL and defaults to Express on
port 4000. The admin view uses a separate same-origin GraphQL fetch.

### Backend selection

Root [`package.json`](../../package.json) runs Express via dev and NestJS via
dev2. [`server/index.js`](../../server/index.js) mounts Express routers and middleware. Nest uses
AppModule and injected feature services, defaults to port 5000, and exposes
overlapping REST paths plus Apollo GraphQL. Both connect to MongoDB via
Mongoose using independent configuration. No forwarding chain was found in
the examined bootstraps.

### Identity

AuthController, AuthService and Passport strategies implement
OTP-backed signup, bcrypt login, password changes, reset and JWT identity.
The SPA stores the login token in Redux and local storage. The Nest role
guard reads token role metadata. Expiration and resource authorization
gaps are documented in the Phase 1A report.

### Authoring

The instructor wizard creates a draft, adds sections and
subsections and uses course edit to publish. CourseService, SectionService
and SubsectionService write Mongoose documents and references. Cloudinary
produces media URLs and durations stored on lessons.

### Learning

ProfileService reads the current user's enrollments and calculated
progress. ViewCourse loads populated lessons and progress. VideoDetails
plays the URL and calls the completion API. RatingandreviewService checks
enrollment before adding a review and computes aggregates.

### Commerce

cartSlice stores the browser cart. studentFeaturesAPI opens the
Razorpay checkout for orders created by Nest CourseService or Express
payments.js. Both verify checkout signatures before separate enrollment,
progress and user writes. The traced paths lack authoritative local order
terms, fulfillment postconditions and durable repeat protection. Nest's
subscription flow separately updates the user expiry. Full cart reset is
a frontend follow-up after verification success.

### Account and support

SettingsAPI calls protected profile and password
handlers. ProfileService updates or deletes linked records. Express
ContactUs acknowledges the sender through Nodemailer. No persisted support
case or refund operation was found in the inspected application.

### Integrations

Nest Socket.IO stores and broadcasts course chat messages.
The captured source has no AI service, retrieval/ingestion pipeline,
model execution stream or active business job queue. The standalone
Compose Redis service is declared and the core Nest cache module is
disabled in the inspected AppModule.

### Consolidated audit evidence

Phase 1C consolidated evidence at main/07bb5187ecc51d7ce6cd1457918cd92d49ab2f4c.
The audited application paths match the 1A/1B revision. Application behavior
understanding is unchanged. The source-level gap analysis now maps all 429
requirement records, including separate conventional components, missing AI
paths, unresolved policies and quantitative criteria.

### Requirements baseline

Phase 2 checked the Phase 1 engineering gate, the clean intake revision and
all eleven module specifications against the existing 429-row audit baseline.
Application paths match the audited baseline. MOD-06 and MOD-11 have effective
scope approval under AGENTS.md §4. The draft labels remain historical evidence.
No new application behavior was verified. See the
[reconciliation](../requirements/reconciliation/REQUIREMENTS_RECONCILIATION.md).

### Architecture review evidence

Source comparison at `bdd5fcd` found the audited application paths unchanged from `07bb5187`. The [course purchase callback](../../src/services/operations/studentFeaturesAPI.js#L245-L261) resets the cart. [Full course details](../../nest-server/src/course/course.service.ts#L295-L321) select the course before a user-scoped progress read. Both observations are static. Local inventory and provider documentation were reviewed separately. No new application behavior was verified.

Phase 3C rechecked the same application paths at `5ba1c1d` against `07bb518`. [JwtStrategy](../../nest-server/src/auth/jwtstrategy.ts#L11) ignores expiration. [Nest payment verification](../../nest-server/src/course/course.service.ts#L519-L550) accepts request-supplied courses and calls enrollment after signature comparison. [Source review](../architecture/ARCHITECTURE_CONSISTENCY_REVIEW.md) preserves these gaps. Application understanding remains source-level.

The [4A entry check](PROJECT_STATUS.md#phase-4a-entry-check) confirmed all eight documents committed at `0719f65`. Correction `15d63cc` restored the evaluation labels in two summaries. The audited application paths still match `07bb518`. Owner approval of 3C is recorded. The 4A review reconfirmed that [React subsection deletion](../../src/services/operations/courseDetailsAPI.js#L246-L261) uses POST while [Nest](../../nest-server/src/subsection/subsection.controller.ts#L75-L78) declares DELETE. [AuthModule](../../nest-server/src/auth/auth.module.ts#L25) configures one-day signing while the verifier ignores expiration. These are source observations.

### Design example checks

The [proposed SQLite schema](../design/foundation/AI_PERSISTENCE_AND_JOB_DESIGN.md) loaded in an isolated in-memory SQLite 3.50.4 database. Selected constraint failures, sequential job claims and integrity checks were exercised. No FastAPI service, application migration, concurrent worker or live provider was tested.

The [4B entry check](PROJECT_STATUS.md#phase-4b-entry-check) verified the committed 4A baseline at `63daa43`. A local in-memory SQLite 3.50.4 example reproduced the [five-row FTS5 ranking](../design/knowledge/HYBRID_RAG_TECHNICAL_DESIGN.md). Arithmetic checks reproduced the illustrative RRF and reranking order. A separate [adjacency fixture](../design/knowledge/NEO4J_GRAPH_SCHEMA_AND_CYPHER.md#adjacency-parity) retained one independent path after withdrawal of one of two supports, then none after both. These are isolated example checks. No application behavior changed.

At `208adab` the 4B commit contained ten documents. Source review reconfirmed the callback course selection, whole-cart reset and profile field gap. Restored metric labels in two 4B files. The [design review](../design/integration/FINAL_TECHNICAL_DESIGN_REVIEW.md) matched all 429 historical IDs by module. Checked local links, JSON, Python and TypeScript syntax, in-memory SQLite DDL, diagram rendering and state reachability. Sample checks covered consent choice, course block fields, case membership, refund arithmetic and 168-hour boundaries. These checks do not execute framework adapters, Cypher, concurrent transactions or end-to-end workflows.

### Course read at the planning baseline

Source inspected at `34173fc`. [ViewCourse](../../src/pages/ViewCourse.jsx#L24-L29) dispatches the returned course into Redux. [Nest](../../nest-server/src/course/course.service.ts#L295-L321) looks up the course by ID and scopes the progress query by user. This does not establish entitlement. [VideoDetails](../../src/components/core/ViewCourse/VideoDetails.jsx#L185) still consumes a raw URL. The [course](../../nest-server/src/course/course.service.ts#L17) and [subscription](../../nest-server/src/subscribed/subscribed.service.ts#L5) services import the payment configuration, so the course-only lab needs safe disabled wiring.


### Session A local identity and protected playback

The isolated [Nest bootstrap](../../nest-server/src/session-a/bootstrap.ts) serves React over localhost HTTPS. The [session service](../../nest-server/src/session-a/session.service.ts) validates credentials, signs a one-day JWT in an HttpOnly cookie and reads the current account and stored session on use. Logout removes its session. Password change increases the session version. Frontend identity is derived from the cookie through [SessionA](../../src/SessionA.jsx) and stays in memory.

The [course access service](../../nest-server/src/session-a/course-access.service.ts) produces published metadata and independently authorizes full access. It checks linked lessons, current enrollment or an independent grant, and scoped progress. The [media controller](../../nest-server/src/session-a/private-media.controller.ts) resolves opaque asset IDs and rechecks current authorization between chunks. Runtime checks used synthetic MongoDB fixtures and an FFmpeg-generated clip. See the [M01 record](../implementation/M01_EXECUTION.md#session-a-execution-record) for current test evidence.

- Final local evidence includes eight focused checks, an Edge playback/seek and account-isolation run, published Express/Nest compatibility, MongoDB checkpoint recovery and a closed-then-restored ingress. Production and broader legacy behavior remain separate verification gates.

### Conventional checkout and account

[CommerceController](../../nest-server/src/commerce/commerce.controller.ts) derives its actor from the live browser session. [CommerceService](../../nest-server/src/commerce/commerce.service.ts) turns versioned cart selection into server-priced, integer-paise snapshots. Order creation reserves overlapping courses. A local simulator decision is persisted before reconciliation. Reconciliation commits access, progress defaults and selective cart cleanup with the simulated outcome. Exact refunds revoke the corresponding purchase grant, preserving independent grounds. The isolated replica set was exercised for commit, abort, concurrency, refund and repair cases.

### Support and learning records

[SupportService](../../nest-server/src/support/support.service.ts) binds submission to an immutable preview and explicit consent. Owner and designated operator views use separate query scopes. One atomic update moves the case version and appends the history entry. The full simulated refund exception records checked order evidence and current owner confirmation. Other financial and access resolutions remain gated. [CourseAccessService](../../nest-server/src/session-a/course-access.service.ts) reuses the current access union for enrollment history and lesson completion. Completion shares the student's write fence with refund and validates lesson parentage before writing.

### Conventional React experience

[ConventionalAccount](../../src/ConventionalAccount.jsx) is mounted by the same router and session as protected playback. Edge exercised login, checkout, enrollment, refund, case consent, profile editing, logout and denied cross-account playback. The SPA calls the ordinary Nest routes directly. [Session C verification](../implementation/IMPLEMENTATION_VERIFICATION_PLAN.md#session-c-conventional-verification).

### Course drafts and categories

[AuthoringService](../../nest-server/src/authoring/authoring.service.ts) gives approved Admin accounts category creation and instructors a versioned draft editor. A mutation first scopes the parent course to the instructor and current draft revision, then validates unique parent links before changing sections or lessons. Rollback protects the parent version and the child write together. [CourseStudio](../../src/CourseStudio.jsx) uses that contract with the same browser session. Edge verified draft edits and removal, stale-version rejection and foreign-owner denial. Media attachment and publication remain gated.

## Planned

### First two implementation milestones

[M01](../implementation/M01_EXECUTION.md) has a local implementation with separate runtime, migration and security evidence. M02 adds a private FastAPI catalogue turn with a minimal SQLite checkpoint, typed stream and deterministic fallback. Only a [qualified route](../implementation/ENVIRONMENT_AND_OWNER_ACTIONS.md#live-permit-record) may send approved public synthetic inputs to Gemini, then independently to Groq. M02 implementation awaits separate authorization.

### Foundation and integration contracts

The owner-approved [4A migration design](../design/foundation/EXISTING_APPLICATION_MIGRATION_DESIGN.md) keeps one writer per coupled capability and checks current grants on media requests. Nest would own public commands, decisions and reconciliation. [Scoped REST](../design/foundation/SERVICE_INTEGRATION_CONTRACTS.md) would connect a private [FastAPI application](../design/foundation/FASTAPI_COMPONENT_DESIGN.md) using mutual TLS and short-lived Nest grants. [React streaming](../design/foundation/STREAMING_PROTOCOL_DESIGN.md) would use fetch with SSE frames, explicit controls and authorized snapshot recovery.

### Durable AI work and provider admission

Proposed SQLite writes bind run versions, ordered events, job fences and exclusion watermarks. The [provider interface](../design/foundation/LLM_PROVIDER_INTERFACE_DESIGN.md) would reserve every applicable quota dimension before dispatch and retain uncertain usage across restart. Live inference remains disabled. Local resource gates preserve the 5 GiB reserve and independent 4 s warm combined retrieval p95.

### Consolidated request and recovery flow

The [3C baseline](../architecture/CONSOLIDATED_SYSTEM_ARCHITECTURE.md) connects the Nest relay to private FastAPI. Scoped calls back to Nest domain modules must never restart orchestration. Nest retains effects and recovery when the AI stream stops. A learner's grant loss, publisher withdrawal and memory exclusion affect different records. [Eight workflows](../architecture/END_TO_END_WORKFLOWS.md) trace those differences through release, history and restore.


### Accepted application design

The [Phase 3A architecture](../architecture/HIGH_LEVEL_ARCHITECTURE.md) has owner approval for all six decisions. Source comparison at `dc43f29` found no changes to the audited application paths. No new runtime behavior was established.

- The project designates NestJS as the intended business authority. A
  Python/FastAPI AI backend and React/TypeScript frontend are planned.
  The inspected frontend source paths use JavaScript/JSX.
- Graph retrieval, tutor/assessment, support cases, scoped transaction tools,
  semantic memory, evaluation/telemetry and source ingestion require work
  described in [IMPLEMENTATION_GAP_REGISTER.md](../audit/IMPLEMENTATION_GAP_REGISTER.md). MOD-06 and MOD-11
  record effective scope approval and retain draft provenance and applicable
  policy gates.
- [Revision 1](../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) governs compatibility, commerce, support, content rights, learning evidence, personalization, evaluation and local-first operation. Retain required Express functionality until the corresponding NestJS capabilities are verified and migration is safe.

### Assisted requests and payments

The planned React surfaces share one assistant through Nest. A private FastAPI application coordinates scoped specialists. Use scoped REST by default for internal integration. Nest checks identity, resource, policy and direct human approval for sensitive effects. It owns test payment verification, per-line fulfillment, reconciliation and case state independently of AI availability. See [the purchase trace](../architecture/HIGH_LEVEL_ARCHITECTURE.md#communication-view).

Phase 3B approves [one Agno workflow](../architecture/ai/AGENT_ORCHESTRATION_OPTIONS.md) with bounded delegation and SQLite continuations. MCP and A2A remain deferred. An assistant checkpoint can resume a conversation. Only current Nest evidence can establish an order or support outcome.

### Assistant decisions and resumption

The [4C workflow](../design/agentic/AGENT_ORCHESTRATION_TECHNICAL_DESIGN.md) proposes guarded Agno function steps with 4A checkpoints. A [React decision card](../design/agentic/GENERATIVE_UI_TECHNICAL_DESIGN.md) reads Nest terms and action version. A direct decision consumes no AI authority. Resume compares a separate execution version under fresh delegation. [Commerce](../design/agentic/TRANSACTION_AGENT_TECHNICAL_DESIGN.md) verifies capture and every required grant independently. [Support](../design/agentic/CUSTOMER_SUPPORT_TECHNICAL_DESIGN.md) uses consented cases and an assigned operator.

### Learning, memory and content

The planned Nest learning domain keeps attempts and accepted plans separate from AI conversations and opt-in memory. Ingestion jobs produce versioned evidence. Current rights govern retrieval, playback, citations and history. Revocation and forgetting must survive replay and restore. [Ownership and lifecycle](../architecture/SERVICE_BOUNDARIES_AND_DATA_OWNERSHIP.md).

Phase 3B approves [staged processing](../architecture/ai/KNOWLEDGE_INGESTION_ARCHITECTURE.md) of authorized documents and audio, [hybrid retrieval with reviewed graph paths](../architecture/ai/GRAPHRAG_AND_RETRIEVAL_ARCHITECTURE.md) and [Mem0 behind consent checks](../architecture/ai/MEMORY_AND_TUTOR_ARCHITECTURE.md). The tutor suggests practice and feedback. Nest validates versioned attempts and records assistance separately from independent evidence.

### Retrieval and graph evidence

FastAPI will fuse scoped BM25 and single-owner Qdrant results with RRF. Compare local BGE against qualified Gemini Embeddings in separate generations. Enable cross-encoding selectively after benchmarking. Demonstrate grounded multi-hop retrieval through Neo4j/Cypher on demand. SQLite adjacency serves the lean profile from the same reviewed MOD-02 revision.

### Source activation and checked retrieval

The proposed [knowledge pipeline](../design/knowledge/INGESTION_PIPELINE_DESIGN.md) uses Nest source revisions and reviewed rights, 4A assignment-bound stages and a single active manifest. It binds eligible lexical scopes, [encoder and vector generations](../design/knowledge/EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md) and graph revision. [RRF and reranking](../design/knowledge/HYBRID_RAG_TECHNICAL_DESIGN.md) preserve strict constraints. [GraphRAG](../design/knowledge/GRAPHRAG_RETRIEVAL_DESIGN.md) must add checkable support before advising a prerequisite. A lost actor grant and a withdrawn shared source invalidate different dependencies.

### Personalization and learning evidence

Proposed [MOD-06 controls](../design/knowledge/MEMORY_AND_PERSONALIZATION_DESIGN.md) apply current Nest consent to scoped local Mem0 facts and prevent forgotten facts returning through history or restore. [Tutor attempts](../design/knowledge/ADAPTIVE_TUTOR_TECHNICAL_DESIGN.md) keep original questions, rubrics, assistance and corrections in Nest. A hint changes evidentiary weight. Only the learner can accept a material saved path change. These records remain available under current rights with personalization off.

### Provider use and quality checks

Local deployment permits qualified hosted generation. Prefer Gemini API for adult-only synthetic demos, then Groq GPT-OSS as comparator. The [provider evaluation](../architecture/ai/LLM_PROVIDER_EVALUATION.md) keeps live routes disabled pending qualification. [Security checks](../architecture/ai/AI_SECURITY_ARCHITECTURE.md) apply independently of optional detectors. [Evaluation](../architecture/ai/EVALUATION_AND_OBSERVABILITY.md) separates deterministic assertions, actual RAGAS scores and redacted Langfuse traces from Nest business audit.

### Cross-service verification

The [4D evaluation design](../design/integration/EVALUATION_TECHNICAL_DESIGN.md) joins reviewed cases to independent safety, quality and transaction suites. [Trace instrumentation](../design/integration/OBSERVABILITY_TECHNICAL_DESIGN.md) links sanitized observations to scores while Nest retains its own business audit. [Resource checks](../design/integration/PERFORMANCE_AND_RESOURCE_VERIFICATION.md) measure the entire retrieval interval separately from stage timings.

## Unverified

- Real Razorpay containment, ingress, capture/refund proof and uncertainty semantics remain open. Legacy media retirement requires evidence on the actual asset delivery path. Legacy writer parity, GraphQL and WebSocket authorization, and release-level recovery and load are also open.

- ADR-007 through ADR-016 are accepted at design level. No model calls, account entitlement checks, workload measurements or real AI integrations were exercised. Gemini client eligibility and Langfuse deletion controls need explicit verification. All four design subphases have owner approval. Learning and runtime verification remain open independently. The [4B cases](../design/knowledge/KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md) still need real parser, ASR, encoder, Qdrant, Neo4j/Cypher, Mem0, grading and paired latency evidence.
- Scheduled workload profiles supplement representative integrated acceptance tests. Those tests remain required. Routing parity, service identity, AI outage isolation, immediate revocation, deletion-safe restore, local capacity and independent evaluation results need evidence.

- Deployed backend selection, runtime startup, database/index state, live
  delivery/access behavior and provider configuration remain unverified.
  Express syntax checks passed in Phase 1A. Phase 1B's local Nest and React
  test commands stopped before executing cases because dependencies were
  absent. Provider mode, capture, refunds, concurrency and availability
  were not exercised.
- Phase 1C repeated the 38 Express syntax checks successfully. No
  behavioral case or runtime integration reached E3/E4. The host facts
  and WSL configuration support feasibility planning only. Provider
  entitlement, model performance, application footprint, local data quality
  and latency baselines remain unverified.
- Phase 2 rechecked Node 18 and the absence of local Jest and React Scripts
  launchers. Controlled runtime, provider terms and capacity, commercial refund and real-record retention policies, and owner learning confirmation remain open.

- The [Phase 5 environment check](../implementation/ENVIRONMENT_AND_OWNER_ACTIONS.md#what-blocks-what) found Node 18.20.8 active, absent root and Nest dependency trees and a Windows Python Store alias. No supported isolated build, credential remediation or host workload fit established.

## Files to study

- Trace `checkout`, `recordSimulation`, `reconcile` and `refund` in [CommerceService](../../nest-server/src/commerce/commerce.service.ts). Compare the durable simulator decision to a future independent provider lookup. Then follow `permits` and `completeLesson` through [CourseAccessService](../../nest-server/src/session-a/course-access.service.ts).
- Trace `draft`, `consent`, `transition` and `append` in [SupportService](../../nest-server/src/support/support.service.ts). Compare which evidence a student and an assigned operator can read.

- Start with the lab bootstrap, session service, course access service and media controller linked above. Trace one browser request through live identity, entitlement and response projection.

- Trace [M01 ownership](../implementation/IMPLEMENTATION_ROADMAP.md#requirement-ownership) through the [backlog](../implementation/IMPLEMENTATION_TASK_BACKLOG.md), [test cases](../implementation/IMPLEMENTATION_VERIFICATION_PLAN.md#milestone-evidence) and [owner lab](../implementation/IMPLEMENTATION_LEARNING_PLAN.md).

- Start at the [technical design index](../design/TECHNICAL_DESIGN_INDEX.md). Walk through [4C recovery](../design/agentic/PHASE_4C_LEARNING_GUIDE.md) and [4D evidence](../design/integration/PHASE_4D_LEARNING_GUIDE.md). Compare the [first proposed milestone](../design/integration/PHASE_5_READINESS.md) with the migration tests.

- Follow the [4B lab](../design/knowledge/PHASE_4B_LEARNING_GUIDE.md) from the existing player to the proposed timer explanation, prerequisite path and disputed grade. Compare [design contracts](../design/knowledge/KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) with [independent acceptance criteria](../design/knowledge/KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md).

- Begin with the [4A learning guide](../design/foundation/PHASE_4A_LEARNING_GUIDE.md). Compare the proposed contracts with the [failure and acceptance matrix](../design/foundation/FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md#acceptance-matrix) before evaluating implementation claims.

- Start with the [3C walkthrough](../architecture/PHASE_3C_LEARNING_GUIDE.md), then compare [failure boundaries](../architecture/SECURITY_AND_FAILURE_BOUNDARIES.md) with the [six operating profiles](../architecture/DEPLOYMENT_AND_RESOURCE_PROFILES.md) and [verification register](../architecture/ARCHITECTURE_RISKS_AND_VERIFICATION.md).

- Follow the [3B learning sequence](../architecture/ai/PHASE_3B_LEARNING_GUIDE.md) from the existing course, player and checkout functions to the [six planned interactions](../architecture/ai/AI_ARCHITECTURE.md#six-planned-interactions). Use the [ten decisions](../architecture/ai/TECHNOLOGY_DECISION_MATRIX.md) to compare alternatives and identify what would change each choice.

- Use the [Phase 3A guide](../architecture/PHASE_3A_LEARNING_GUIDE.md) to trace `getFullCourseDetails`, `verifyPayment` and `enrollStudents` into the proposed access and recovery boundaries. Compare [alternatives](../architecture/ARCHITECTURE_ALTERNATIVES.md) before reviewing the ADRs.

- Start with [`package.json`](../../package.json) and [`src/services/apis.js`](../../src/services/apis.js), then compare [`server/index.js`](../../server/index.js)
  with [`nest-server/src/main.ts`](../../nest-server/src/main.ts) and app.module.ts. Follow the core flows in
  [01_CORE_APPLICATION_AUDIT.md](../audit/01_CORE_APPLICATION_AUDIT.md) and the purchase/support walkthrough
  in [02_BUSINESS_AND_ENGINEERING_AUDIT.md](../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md). Use the learning
  checklist in [CODEBASE_AUDIT.md](../audit/CODEBASE_AUDIT.md) to study authority, identity
  and resource scope, commerce postconditions and evidence levels.
- Follow [the Phase 2 learning checklist](../requirements/reconciliation/REQUIREMENTS_RECONCILIATION.md#learning-checklist)
  from `FR-TA-006`, `FR-KI-019`, `FR-MP-012` and `FR-EO-017` to the matrix,
  applicable owner decisions and acceptance evidence.
