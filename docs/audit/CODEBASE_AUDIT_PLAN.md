# StudyNotion AI — Codebase Audit Plan and Checklist

**Version:** 0.1 | **Date:** 2026-12-17 | **Status:** Proposed audit procedure; not an audit report  
**Repository:** https://github.com/utkarsh-95-byte/studynotion-nest-complete  
**Scope:** Read-only baseline and gap assessment before architecture or implementation.  
**Inputs:** `PRODUCT_VISION.md`, `project_context.md`, resume context, original MOD-01–11 files, `REQUIREMENT_TRACEABILITY_MATRIX.csv`.  
**Current evidence:** E0 — repository not inspected during preparation. Every implementation finding is unverified.

## 1. Audit objective and boundaries

Establish what actually exists at one immutable repository revision, how conventional workflows behave, what can be reused for AI, what is incomplete/absent/conflicting, and what needs runtime or owner verification. Audit all eleven modules while keeping MOD-06/11 proposed. Do not interpret a missing proposed feature as a defect in approved scope. Preserve approved requirements even if current code differs; flag divergence and defer changes to the relevant phase.

Do not implement, fix, refactor, migrate, introduce dependencies, deploy, change real accounts or data, execute real financial operations, or finalize architecture, database schemas or API contracts. Do not invent repository folders, symbols, routes, versions, provider configuration or results. README/resume/requirements are intent or claims, not implementation proof. No source inspection has occurred in this preparation phase. Example commands and fixtures below are proposed procedures to be adapted to actual repository structure in the next phase.

## 2. Evidence acquisition protocol

### 2.1 Pin source and audit environment

- [ ] Record audit timestamp, repository URL, default/selected branch and full HEAD commit SHA. If using local checkout record working tree status, untracked changes, submodules and relevant additional branches; default audit target is clean default branch HEAD unless owner specifies another revision.
- [ ] Record how obtained (clone, local checkout, GitHub blob/tree); if only partial repository accessible, list unavailable paths, branches and files. Never claim coverage from a partial tree.
- [ ] Enumerate tracked files and relevant generated manifests; identify roots, package boundaries, ignored/generated artifacts and any inaccessible submodules/LFS objects.
- [ ] Inventory exact dependency manifests, lockfiles, runtime versions, scripts, environment variable **names only**, configuration/deployment files and test directories. Distinguish declared, locked, installed and actually imported/used dependencies.
- [ ] Record environment OS/WSL, CPU/RAM/disk, Node/package manager/Python versions, network/provider constraints; verify historical machine information rather than assume it.
- [ ] Preserve commit permalink for every source finding: `https://github.com/utkarsh-95-byte/studynotion-nest-complete/blob/<full-sha>/<path>#L<start>-L<end>` (placeholders are not real links). A `git show <sha>:<path>` excerpt with numbered lines is acceptable for local-only evidence. Distinguish working tree changes from committed baseline.

Illustrative read-only Git commands for actual audit (not executed now):

```sh
git remote -v
git status --short
git branch --show-current
git rev-parse HEAD
git log -1 --format='%H %cI %s'
git ls-tree -r --name-only HEAD
git submodule status
```

For history/ownership, use targeted `git log -- <path>`, `git blame` and `git show` if needed; current HEAD behavior matters more than historical commit messages. Search using `rg` or `git grep` across relevant roots and aliases (including REST/GraphQL and indirect references). Redact any sensitive output. Do not run arbitrary unreviewed scripts from the repository; inspect commands, lifecycle hooks and dependencies first. Use a disposable checkout or sandbox for tests/builds that create files; leave source untouched. No permission escalation or secret discovery beyond authorized repository review. No raw secrets in deliverables; disclose exposed secret existence and path with redaction, do not use credentials.

### 2.2 Evidence levels and minimum standards

| Level | Definition | What it establishes |
|---|---|---|
| E0 | Not inspected / unavailable | No conclusion. |
| E1 | Claim or declaration: README, resume, manifest, issue, comment, migration plan, spec or screenshot without source trace | Intent/lead only; never implementation confirmation. |
| E2 | Static source evidence at pinned commit: actual reachable code, relevant symbol and complete call-chain, data/config/guards considered | Supports existence and designed behavior; insufficient for unverified external/runtime-dependent acceptance. |
| E3 | Existing automated test actually run at recorded commit/environment with exact command and result; distinguish unit/mocked/integration/E2E | Verified behavior for executed cases, not all possible behavior; mocks cannot establish external provider integration. |
| E4 | Controlled runtime integration/E2E verification with safe fixture, actual configured dependency or observed end-to-end state change, postconditions and negative cases | Runtime evidence for the documented scenario only. |

For each finding, capture ID, source SHA/branch/path/lines/symbol, observed behavior and call chain, requirement links, test file/test name/command/results (not run vs pass vs fail vs unavailable), runtime evidence (actor/fixture, expected/actual, redacted logs or request/response, pre/post state, cleanup), verification limits, severity/impact, reuse candidate, gap or blocker and next action. Code test existence is E2, not E3. A pass against a mock is not proof of deployed/cloud/provider behavior. A package declaration is not a working integration. A controller/resolver is not enough if service/guard/data path is absent. A UI button is not a backend feature; a backend endpoint without appropriate frontend/authorization may be partial for end-to-end requirements.

### 2.3 Safe runtime verification rules

- Inspect startup, environment and dependencies before executing anything. Run existing safe tests in isolated local environment with synthetic accounts/data, ephemeral or dedicated test DB and Razorpay **test mode** only, or stub with explicit labeling. No live payment, destructive production call, paid API invocation or unapproved network access. Use known free limits if actual provider exercised; unknown quota = no live provider calls. Do not activate test fixtures in a production environment.
- Use at least two student identities, guest, instructor, administrator/operator where supported. Check happy paths and authorization denial, invalid inputs, ownership, stale resources, duplicate events and failure/cancellation. Do not use personal data.
- If no environment or credentials, record exactly what was blocked and how to reproduce locally with owner-provided safe test configuration; do not ask for real secrets in chat. Static audit can still produce meaningful evidence. Never report an unrun test as passed.
- Runtime evidence is not required to assert absence when a sufficiently complete static inventory proves a feature is missing; absence must cite search scope and related paths. If coverage is incomplete, mark unverified. Performance/NFR claims require measured protocol and denominators, not code alone. Benchmark preparation is allowed; full calibration and architecture are later phases.

## 3. Execution sequence and stopping criteria

1. Freeze revision and source inventory; map observed components and technology versions. Confirm access limitations.
2. Follow conventional user/business flows end to end, from frontend interaction through API/guard/service/data/provider and return path. Build actual route/symbol/data inventory, not proposed API contracts.
3. Inspect course content and rights/access metadata, catalogue quality, progress and profile data; identify existing AI-ready inputs and gaps.
4. Inspect existing security, tests, deployment and technical debt; run safe baseline commands/tests when feasible. Verify actual integration paths and negative cases.
5. Map every FR/NFR and explicit BR ID to observed evidence or absence, using the seeded CSV; expand compound acceptance criteria into subrows. Document current behavior conflicts separately from specification inconsistencies.
6. Produce prioritized gap/reuse/dependency/blocker register and audit outputs. Stop before proposing final architecture, schemas, contract definitions or writing implementation code.

Audit may be reported in bounded passes if repository size or environment limits prevent full coverage, but the current phase output must explicitly identify uninspected areas. No claim of complete audit unless all domain checklists and all traceability rows are covered (unverified rows allowed with reason and next verification).

## 4. Detailed domain audit checklist

For every row below, E2 minimum evidence means exact commit-pinned paths, symbols, call-chain and relevant config/data structure. Add E3/E4 as applicable. "Inspect" denotes a planned action, not an existing finding. Map to all applicable module requirements, not only illustrative IDs.

### A01 — Repository, frontend/backend structure and architectural patterns

| Inspect / checklist | Required source evidence | Test/runtime or verification evidence |
|---|---|---|
| [ ] Actual project roots, monorepo or separate apps, shared packages, build entrypoints and scripts | Tree, manifests/locks, bootstrap, compiler/config, imports, module registration | Safe build/typecheck/lint commands and outcomes, versions |
| [ ] Backend architecture and entrypoints | NestJS bootstrap if present, module graph, controllers/resolvers/providers, dependency injection, middleware/interceptors/filters, REST and GraphQL registration | List reachable routes/resolvers, health/API smoke, actual wiring |
| [ ] Frontend architecture | App entry, route tree, layout, auth guards, state/data/cache, API clients, styles/component library and error handling | Navigation/refresh/responsive smoke, loading/error behavior |
| [ ] Cross-layer data flow and integrations | UI action → client → endpoint/resolver → service → model/provider → response; shared DTO/types and error conventions | Representative read and write with test fixture; network trace redacted |
| [ ] Tech versions and patterns | Actual locked/used dependencies, DI/service/repository or other observed patterns, sync/async flows, external clients | Install/build reproducibility, versions and dependency failures; no architectural verdict from dependency list alone |
| [ ] Conventional vs AI separation readiness | Existing entrypoints/services, dependencies, domain authority, coupling and external call boundaries | Conventional smoke without AI or external optional dependency where feasible |

Deliver architecture **as-is** component map (not target architecture), dependency inventory with declared/locked/used/tested columns and actual source anchors.

### A02 — Authentication, authorization and ownership

| Inspect / checklist | Required source evidence | Test/runtime evidence |
|---|---|---|
| [ ] Sign-up, login, logout, session/token refresh/expiry and account verification/reset flows | Auth routes/resolvers, service, user schema, password hashing/token/session/cookie configuration, mail/OTP clients if present | Valid/invalid/expired credential fixture, logout/refresh, invalid OTP/replay if applicable |
| [ ] Backend role and object authorization | Guards, decorators, middleware, resource ownership checks and query scoping across REST/GraphQL/websocket paths | Guest denied; student A vs B; instructor owns vs other; admin/operator permitted scope only; forged identity/context rejected |
| [ ] Frontend session behavior | Auth provider/store, guarded routes, storage/token handling, API interception, refresh/error logic | Refresh/reload and session expiration; direct backend access cannot bypass |
| [ ] Course access, payments, profiles and upload scope | Entitlement checks, signed media policy, ownership at read/write, ID source and validation | Unauthorized direct URL/API access, revoked access, stale role/cache and manipulated course ID |
| [ ] Inter-service/AI readiness | Existing service auth, token validation and trusted user context vs body/model input | Verify no arbitrary trusted user ID; any service-to-service auth if implemented; otherwise unverified/missing with evidence |

Map MOD-01 FR-UA-005/009/012; MOD-02 private profile/graph; MOD-03 FR-AT-019; MOD-04/05 permissions; MOD-06 proposed isolation, MOD-08, MOD-09, MOD-10; MOD-11 proposed ACL. No active attack against public deployed site; controlled fixtures only.

### A03 — Catalogue, courses, instructor and educational metadata

| Inspect / checklist | Required source evidence | Test/runtime evidence |
|---|---|---|
| [ ] Catalogue search/filter/sort/pagination, categories and course details | UI, query/controller/resolver, service, data models/indexes, published/eligible filtering | Public vs draft, invalid ID, no-result, pagination/filter correctness |
| [ ] Instructor course creation/update/delete/publish | Routes, UI/forms, ownership and status transitions, field validation and related data writes | Instructor A vs B; draft/publish/unpublish/delete and visibility |
| [ ] Course/section/lesson structure | Models/relationships, ordering, curriculum endpoints, player route and identity mapping | Create or inspect test course with ordered units; missing/duplicate/invalid references |
| [ ] Metadata completeness for discovery | Schema and safe sample/seed records for skill/topic, level, outcomes, duration, instructor, ratings, prerequisites, price, publication, curriculum and timestamps | Inventory available/nullable/absent fields; actual sample coverage denominator if allowed, no fabricated taxonomy |
| [ ] Existing ratings/reviews and instructor dashboards | Review/ratings services, ownership and aggregate calculation, dashboard UI | Accurate review/rating, unauthorized modification, empty state |
| [ ] Graph/retrieval-ready identifiers and change hooks | Stable IDs, update/delete lifecycle, canonical metadata/provenance, events/indexing if present | Trace catalogue change and eligibility consistency; no inference from README |

Map MOD-02 FR-CD-001–014, MOD-03 context, MOD-05 eligibility, MOD-09; MOD-11 proposed organization/ingestion. Data gaps may prevent graph validation even if catalogue is implemented.

### A04 — Course content, videos, materials and ingestion readiness

| Inspect / checklist | Required source evidence | Test/runtime evidence |
|---|---|---|
| [ ] Asset upload/validation/ownership | Upload controller/client, file validation (size/type/content), storage SDK/config, asset ownership and lifecycle | Safe small permitted file, invalid type/size, unauthorized upload; no malicious file execution |
| [ ] Video hosting/delivery/player | Provider integration actually used, stored IDs/URLs, playback component, range/stream/seek support, entitlement and URL expiry | Authorized sample playback/seek, guest/draft/revoked/other-user denial; do not test live data |
| [ ] Course documents/resources | Models/storage references, authorized download route, MIME validation, attachments and metadata | Authorized document and forbidden access; missing/invalid asset handling |
| [ ] Transcript/caption/ASR capabilities | Actual caption fields, timestamp/segment representation, ASR client/worker or manual input path, processing and status | Small licensed fixture if configured safely; distinguish manual transcript from automatic transcription; timestamp validity |
| [ ] Parsing/chunking/embedding/sparse/graph index | Actual ingestion jobs, source versions, provenance, deduplication, provider clients and retrieval code, not package names | Small fixture re-index, retrieval and version/ACL checks if implemented; real vs mock distinction |
| [ ] Asset update, unpublish, deletion and revocation | Authorization at source and derivative access, jobs/cleanup/caches/index invalidation, retention | Stale reference denied, active derivatives excluded, replay/restore limitations; distinguish shared deletion and per-user revocation |
| [ ] Licensing and cost/storage evidence | Rights metadata or seed/source license, provider policy/config variable names, quota/billing controls, actual local footprint if available | Evidence of free account access only if owner supplies safe proof; public plan not entitlement; no paid calls |

Map MOD-11 FR-KI-001–022 and NFR-KI-001–012 (proposed); MOD-02, MOD-03, MOD-08, MOD-09, MOD-10. Record capability availability independently of proposed approval. Do not infer Cloudinary, signed access, documents or captions exist because project descriptions mention them.

### A05 — Pricing, cart, checkout, payments, enrollment and refunds

| Inspect / checklist | Required source evidence | Test/runtime evidence |
|---|---|---|
| [ ] Price authority and dynamic pricing | Course/pricing service, rule/config, current amount/currency units, rounding, validation and override access; client vs backend authority | Fixed and changing prices, stale/tampered price, strict budget; record whether dynamic pricing actually runs |
| [ ] Price snapshots and historical allocations | Actual schema/service snapshot creation and use, order line amounts, paid amount and version/validity fields | Changed price before checkout vs valid initiated order; historical total preserved; no assumption snapshots exist |
| [ ] Cart lifecycle | Frontend store/API, service/data representation, ownership, dedupe, eligibility, cleanup | Add/remove/reload, owned/unavailable item, duplicate, concurrent/unrelated changes preserved |
| [ ] Order/payment initiation | Conventional checkout UI, API, provider client, order IDs/amount/currency, test/live separation, authenticated actor | Test-only single and multi-course, tampered request, stale approval if existing, failure before provider call |
| [ ] Payment callbacks and webhook verification | Signature validation using trusted payload, event handlers, replay/deduplication, amount/currency/order linkage, state transitions | Valid/invalid callback and signature, wrong amount, duplicate/reordered event, pending/failed status; no live payment |
| [ ] Enrollment and purchase postconditions | Verified payment → enrollment/service calls, ownership/access, independent legitimate entitlements, cart cleanup and atomicity | Verified payment but enrollment failure; retry/recovery; no duplicated access; failed payment grants no paid access |
| [ ] Durable state and concurrency | Order/payment/enrollment relations, unique indexes, transaction/atomic conditional updates, idempotency keys, retries, consistency strategy and cancellation | Concurrent purchases, repeated submit, browser close/AI outage (where present), unknown outcome before retry, partial multi-course entitlement |
| [ ] Refund existence and policy | Refund endpoints/services/provider calls, actual paid balance, previous/pending refunds, eligibility, policy version, access consequences, actor permissions | Static first; no actual refund unless already authorized safe test mode and approved policy; otherwise blocked/unverified; trace partial/full amount math and denial |
| [ ] Reconciliation/compensation | Recovery jobs/services/events, allowable mutations, postcondition check, duplicate successful payments handling, audit trail | Narrow verified entitlement repair if safe; unknown outcome and duplicate payments no automatic refund; compensation authorization; use mocks as labeled |
| [ ] Conventional and AI commerce reuse | Shared services and separation of business operation from UI/agent, idempotency/authorization hooks | Compare conventional vs AI only if AI path exists; record no duplicate authority |

Map FR-TA-001–039 and BR-TA, FR-CS-005/006/009–011/014, FR-UA-009, MOD-08/09/10. Distinguish current implemented policy (if any) from approved target; source behavior cannot authorize new refund policy. Refund execution gate remains open regardless of code existence. Report any live-mode risk without running it. Do not replace policy with guessed rules.

### A06 — Student profile, progress, learning and assessment evidence

| Inspect / checklist | Required source evidence | Test/runtime evidence |
|---|---|---|
| [ ] Profile fields/settings, identity and preferences | Profile UI, endpoints, user model, validation/ownership and persistence | Student reads/updates own authorized fields; others denied; account re-verification where present |
| [ ] Enrolled courses, lesson completion, course progress | Enrollment/progress model, update logic, player integration, percentage/aggregation rules | Complete lesson twice, reload/continue; wrong course/lesson; no duplicate or forged progress |
| [ ] Existing quizzes/attempts/grades | Question/attempt models, generation/evaluation (if any), grading services and answer visibility | Controlled objective scoring, attempts, cross-user/access, unanswered key protected |
| [ ] Skills, proficiency, goals, saved roadmaps and revision | Actual models/services/UI, evidence source and state ownership, history/revision if present | Cold-start/missing profile, explicit user correction, unknown vs missing, revision accept/reject if available |
| [ ] Existing conversation/memory | Session/context persistence, isolation, opt-in/deletion and relevant retrieval if present | Two-user and cross-session fixture; stale/deleted memory; distinguish ordinary profile from actual semantic memory |
| [ ] Data evidence and retention | Current access and historical progress/assessments, deletion behavior, ownership references and retention | Revocation without erasing unrelated records; identify policy gap rather than choose behavior |

Map MOD-01/02/03/06 (proposed)/08/09/10, MOD-05 enrollment. Course completion is not mastery. Data stored in existing profile is not proof of Mem0 or longitudinal AI.

### A07 — Database structures and business service inventory

| Inspect / checklist | Required source evidence | Verification evidence |
|---|---|---|
| [ ] All actual persistence engines/connection setup | Manifests, ORM/ODM/database clients, config and initialization; identify MongoDB only if found | Connection in isolated fixture env; record actual engine/version when accessible |
| [ ] Entity inventory and relationships | Actual models/schemas/entities/collections/tables, ID types, refs, embedded data, constraints/index definitions, timestamps | Sample schema/seed inspection; do not dump private records; distinguish declared index vs deployed index |
| [ ] Integrity/migrations/seeds | Migration/setup scripts, index creation, unique constraints, deletion cascades/orphans and seed fixtures | Review and test only disposable DB; no destructive migration on existing data |
| [ ] Business service map | For auth, courses, pricing, cart, orders, payment, enrollment, refund, progress, support, profiles: source path, exact symbols, inputs/outputs as observed, ownership/side effects | Existing tests or safe call/response; record missing/incomplete flows |
| [ ] Cross-domain consistency and data lifecycle | Transaction usage, async events, concurrency checks, cache invalidation, durable records, audit/traces, backup scripts | Failure/duplicate tests and safe restore if available; no invented data guarantees |
| [ ] Reuse assessment | Service boundaries, dependency coupling, stable IDs and validations; no final new contract | Classify reuse directly / candidate adapter / extend / replace only with justification / unknown; design deferred |

Deliver actual entity relationship map and service inventory describing existing structures, not a new schema. Confirm data population/quality separately from model definitions.

### A08 — AI integration readiness and implemented AI capabilities

| Inspect / checklist | Required source evidence | Test/runtime evidence |
|---|---|---|
| [ ] AI code/entrypoint/provider presence | Python or other AI code, dependencies/lockfiles, provider config and invocation call chain, actual route/worker | Safe fixture run if present; declared dependency alone E1 |
| [ ] Unified assistant/routing/planning/streaming | Actual conversation store, intent router, tools/agent orchestration, context/event handling, cancellation/approval | Single/multi-intent, context follow-up, cancellation, failed tool, no fabricated success |
| [ ] Hybrid retrieval and GraphRAG | Dense/sparse execution, RRF/reranker, graph queries and result evidence, policy filters, provenance | Trace controlled query through both rankings and graph path; multi-hop/cycle, compare variants if actual integration exists |
| [ ] Tutor/assessment readiness | Content access/player context, question/attempt and rubric/scoring path, evidence and citation support | Grounded answer/unanswerable, objective vs descriptive, weak concept and authorized source |
| [ ] Support/transactions/tools | Scope/registry/validation, authoritative service wrappers, policy sources, approval and actual side effects | Tool denied, scoped reads, pending/partial outcomes; no arbitrary tool calls |
| [ ] Memory readiness (proposed) | Any persistence, Mem0 actual integration, user scope, consent/deletion/lineage and context selection | Opt-in/disable only if exists, cross-session and isolated user; no unsupported assumption |
| [ ] Evaluation and tracing | Actual Langfuse instrumentation, RAGAS invocation, datasets/prompts, trace redaction/versioning/metrics | Existing fixture/test invocation, real integration when safe; unavailable judge/guard clearly labeled |
| [ ] Security/generative UI | Guardrail classifier and deterministic authorization, structured rendering/validation, registry, fallback, input/output trust boundaries | Invalid model output, injected source/forged approval, malformed action; no live attack |
| [ ] Resource readiness | Existing rate limits, retries, timeouts, budgets, parallelism, deployment settings and local footprint | Safe failure/timeout and quota simulation; no benchmark claim from limits alone |

Map every MOD-01–11 requirement, including proposed ones separately. AI readiness means reusable inputs and services, not proven AI functionality. Identify missing approved target integrations (AGNO, Neo4j/GraphRAG, hybrid, Langfuse, RAGAS, conditional Lakera) only after checking actual source. Mem0 and ingestion-specific gates stay pending. No final framework or vector/graph storage allocation.

### A09 — Conventional UI, generative UI, accessibility and UX

- [ ] Inspect existing public catalogue/details, student/instructor/admin dashboards, cart/checkout, profile and course player routes, mobile layout, accessibility, loading/empty/error states; record route and component symbols, state and API calls, screenshots only from safe fixture runtime.
- [ ] Inventory reusable cards, tables, forms, quizzes, chart components, navigation, dialogs, confirmation UX, notification/error mechanisms, streaming UI if present. Distinguish actual components from intended designs or screenshot-only mockups.
- [ ] Verify frontend handles unauthenticated, permission denied, stale state, partial payments, duplicate submissions, interrupted connections; backend enforces permissions independent of client guards.
- [ ] Check sanitizer/Markdown handling, arbitrary HTML/JS risks, URL safety, component registry and schema validation if present; invalid-output fixture, not unsafe execution.
- [ ] Inspect tests for keyboard, focus, labels, viewport behavior, bundle/performance tooling; measure only if safe setup and method recorded. Map MOD-09 and dependent MOD-01–05/06/08/10/11. Do not redesign UI in audit.

### A10 — Security, privacy, operational integrity

- [ ] Inventory existing authentication/authorization and object ownership, validation/sanitization, CORS/CSRF, cookie/token security, password hashing, secrets management, rate limits, upload security, error leakage, dependency vulnerabilities, supply chain and license. Record exact guards/config and reachable code. Do not equate a library name with correct enforcement.
- [ ] Trace data classification and sensitive data paths (user profile, credentials, financial refs, paid lesson content, logs/trace, cache, backups). Use synthetic canaries only; never include raw secrets in report.
- [ ] Check public/paid source access and current authorization for REST/GraphQL/websocket/media/citation paths; two-user and revocation fixtures where feasible.
- [ ] Verify AI-specific trust boundaries if implemented: prompt injection, retrieved instructions, poisoned graph/memory, role/approval spoofing, tool restrictions, data minimization, model provider privacy, structured output/XSS, budgets, security telemetry and safe fallback. No attacks on production or external user data.
- [ ] Check financial test-mode enforcement, webhook authentication, replay protection and idempotency; tie to A05. Review error handling and logs for false success or sensitive information.
- [ ] Identify security finding severity, affected requirement, reachable preconditions, safe reproduction, exposure scope, confirmed vs hypothetical risk, and remediation dependency. Do not publish exploitable secret material or apply fixes. Map MOD-08, MOD-10 and all access-bearing modules.

### A11 — Testing, deployment, reliability, NFR and resource constraints

- [ ] Inventory test runners/config, scripts, unit/integration/E2E/fixtures, coverage setup, CI workflow triggers, checks, build and release/deployment config, container/compose files, environment examples. Record test path and case name, exact command, executed/not run/failed/pass counts and environment; inspect tests for actual assertions not just filenames.
- [ ] Identify untested critical flows (auth/ownership, catalogue, prices/snapshots, checkout and callback, enrollment, refund, progress, content access, AI routing, graph, tutor, memory, security, failure/retry, deletion). No new implementation tests during audit; document missing tests and next verification.
- [ ] Run existing safe baseline tests/build/typecheck/lint if feasible after reviewing scripts and isolation; record command output summary and blockers. No source changes. Lockfile/manifest conflicts, dependency drift and build warnings recorded.
- [ ] Inspect deployment targets/hosting config, TLS/proxy/CORS/base URL/env handling, DB/storage/provider connection, secrets, health checks, logs, rollback, backup/restore, resource limits; source config ≠ successful deployment. Verify only controlled local/test environment; no paid deployment or live changes.
- [ ] Inventory potential and actual external spend, free quotas/licensing/privacy and billing controls, resource usage and hardware. Provider account entitlement is separate from public docs. Record unknowns as A-FREE. Do not test paid fallbacks or circumvent quota.
- [ ] Check existing instrumentation and ability to benchmark NFR-001–022; capture available baseline evidence with commit/hardware/sample/concurrency/cache/provider/versions, p50/p95/max, failures/denominators. Distinguish stub load from actual AI latency and controlled windows from SLA. If unable to measure, NFR remains unverified or partial as justified. Full calibration later.
- [ ] Identify operational failure cases: dependency outage, timeout, rate limit, restart, rollback, DB consistency, backup and restore, stale indexes/deletion. Use safe fixtures only; no destructive live drill.

### A12 — Technical debt and reuse/gap inventory

- [ ] Record actual duplicated logic, inconsistent validation/auth checks, brittle coupling, unused/stale code, hardcoded values, missing errors, dependency/version drift, data inconsistencies, missing tests/docs, operational fragility and resource inefficiencies; each finding anchored to source and impact. Avoid calling subjective style preferences defects.
- [ ] Categorize reusable assets: business services, frontend components, shared types, data/metadata, integration clients, tests, infrastructure/runbooks. Verify reachability/quality and requirement coverage; distinguish reusable as-is, reusable with adaptation, partial, unsuitable, unknown. Final reuse/replace decisions deferred to design.
- [ ] Record capability-level and requirement-level gaps; separate true missing feature, partially wired feature, conflicting behavior, unverified evidence, missing business policy, provider/hardware dependency. Link to C-01–11/B/R/A/T gates in vision where relevant.
- [ ] Assess blast radius, prerequisite dependencies, risk, likely order constraints, and candidate verification tasks. Do not set implementation sprint/architecture or commit to estimates without evidence.

## 5. Module-specific traceability coverage map

Every requirement ID in the companion CSV must be addressed; this table organizes audit work, not a substitute for individual criteria.

| Module | Audit domains | Primary coverage / evidence expectations |
|---|---|---|
| MOD-01 approved | A01/02/08/09/10/11 | 3 surfaces, conversations, routing, dynamic planning, context, structured output, stream/cancel, approvals, feedback, failure and permissions. |
| MOD-02 approved | A03/04/06/07/08/09/10 | Public discovery, hybrid/RRF/rerank, profile, graph population/traversal, prerequisites/gaps, saved paths/adaptation, evidence/visualization and priority-specific enhancements. |
| MOD-03 approved | A02/03/04/06/08/09/10 | Player/context, authorized sources, quizzes/attempts, grading/evidence, mastery/revision and graph diagnosis, path feedback, failure and access. |
| MOD-04 approved scope | A02/05/06/07/08/09/10 | Policy corpus, business evidence/tool calls, diagnosis, approved resolution, native tickets/operator scope, status and escalation; unresolved policy gates. |
| MOD-05 approved scope | A02/05/07/08/09/10/11 | All commerce lifecycle and invariants, pricing/snapshots, signatures, replay, durable consistency and independent recovery; test mode, refund gate. |
| MOD-06 proposed | A02/06/07/08/09/10/11 | Working vs persistent memory, actual Mem0, consent, context, lineage, isolation, deletion; report separately, no approved-scope deficit or implementation authorization. |
| MOD-07 approved | A08/10/11 | Langfuse, RAGAS, actual evaluation fixtures, baselines, graph/retrieval, deterministic vs semantic metrics, tracing, versioning, redaction and reproducibility. |
| MOD-08 approved | A02/04/05/06/07/08/09/10/11 | Full deterministic permission controls, conditional guard, data/graph/memory/tool boundaries, approvals, telemetry, adversarial evidence. |
| MOD-09 approved | A01/02/03/04/05/06/08/09/10/11 | Existing conventional UX, reusable components, all assistant surfaces, secure structured output, workflows, accessibility, state/recovery. |
| MOD-10 approved baseline | A01–12 | Every 22 NFRs, mandatory invariants vs provisional numbers vs audit-dependent thresholds, baseline measurements only where feasible. |
| MOD-11 proposed | A02/03/04/07/08/09/10/11 | Asset/media/player/document flows, ASR/timestamps, parsing/indexing/graph/provenance, jobs, lifecycle/access and resource evidence; no assumed implementation or approval. |

## 6. Requirement traceability matrix (RTM)

`REQUIREMENT_TRACEABILITY_MATRIX.csv` is a ready-to-populate seed: 269 functional/non-functional IDs (including 12 proposed NFR-KI) plus 160 explicitly numbered business rules = **429 rows**. All currently Unverified/E0, with source file and line ranges, requirement approval state, and source priority. This is not an audit finding. Open it in a spreadsheet editor or parse CSV; it is UTF-8 with BOM. Do not edit original specs to make matrix statuses fit. Each row is a parent requirement/rule; add stable subrows (`FR-TA-010/AC-01`, for example) for distinct acceptance criteria, mixed P0/P1 conditions and separate runtime/security checks. Maintain original parent ID, source location, approval state and exact criterion wording. Explicit BR rows cross-link parent FR/NFRs; unnumbered rules, exclusions and checklist criteria are tracked under parent or supplemental audit IDs, not falsely counted as new FR IDs.

### Required status definitions

| Implementation status | Rule for assignment | Minimum evidence |
|---|---|---|
| Implemented | All applicable acceptance criteria satisfied, including negative cases, dependencies and runtime/provider verification where needed. Reachable and authorized, not merely present. | E2 plus E3/E4 as required; NFR measurement for quantitative pass. |
| Partially implemented | Some verifiable parts exist, but material criteria, integration, permissions, recovery or required tests missing/failing; enumerate covered and outstanding criteria. | E2 positive evidence and explicit evidence of incomplete behavior; do not call untested full feature partial solely because not run. |
| Missing | Complete relevant search/inventory demonstrates no required behavior exists at pinned revision, or source confirms stub/no-op with no alternative implementation. | E2 documented negative search scope, related inspected paths/symbols and absence rationale. Inaccessible repo ≠ missing. |
| Conflicting | Observed code/business behavior contradicts an approved requirement/rule, or proposed scope comparison reveals a mismatch (label proposed); preserve both and cite evidence. | E2+ concrete contradiction, requirement/criterion, current outcome; E3/E4 when needed. |
| Unverified | Not inspected, inaccessible, insufficient evidence, tests not run, external dependencies unavailable, ambiguous applicability, or no trustworthy conclusion. | E0/E1 or incomplete E2–E4; document what is known and next check. |

Approval status is separate: approved, proposed, conditional dependency/policy gate. A proposed feature can already exist, be absent or conflict with proposed behavior; do not infer approval. P0/P1/P2 separate from status. Keep requirement-level status and criterion-level status; report parent as implemented only when all applicable accepted criteria verified. A conflicting criterion dominates its parent when confirmed; record any partial components. If all inspected behavior exists but required runtime not run, use Unverified (E2) rather than Implemented. If explicit evidence of an absent/failing criterion exists, use Partial or Conflicting accordingly. For future/P2/conditional targets record applicability/defer reason; do not count deferred optional work as P0 gap. Keep `not applicable` as a coverage note, not a sixth implementation status; where no applicable baseline obligation, leave Unverified with reason. Never use percentage complete to imply engineering progress without criterion-level coverage and approval/priority denominators.

### Fields and evidence requirements

| Field | Content |
|---|---|
| Module / requirement / subcriterion / priority | Exact source ID and stable sub-ID, source wording and P0/P1/P2 or conditional; reference source version and line range. |
| Requirement status | Approved scope, proposed, provisional target or conditional dependency with explicit gate note; do not conflate with implementation. |
| Implementation status / evidence level | One of five statuses; E0–E4 with limitations; multiple evidence refs allowed. |
| Commit / branch / source path | Full SHA, branch, exact repository relative path and line range, symbol(s), source permalink; distinguish paths of specs from repository code. |
| Call chain / observed behavior | UI/API/guard/service/data/provider path, exact behavior and source references, missing wiring or contradiction. |
| Tests | Exact test path/symbol/name, command, outcome/date, unit/mock/integration/E2E and fixture/environment. Test presence vs execution separate. |
| Runtime | Preconditions, synthetic actor, safe fixture, expected/actual, redacted request/response/log/state, dependency/real vs mock, cleanup and limitations. |
| Negative evidence | Search terms, directories/branches/path coverage, relevant symbols inspected, known omissions. |
| Acceptance coverage | Criterion-by-criterion satisfied/failed/unverified/deferred with evidence and applicability, not unsupported percentages. |
| Gap / reusable capability / blocker | Stable IDs, reuse candidate and limitations, dependency/policy/conflict gate, impact. |
| Next verification / notes | Concrete test or missing source/provider/hardware evidence, unresolved ambiguity and owner decision required. |

Example purely illustrative row (not a finding):

| Requirement | Approval | Implementation | Evidence | Next check |
|---|---|---|---|---|
| FR-TA-010 — payment verification | Approved functional scope | Unverified | E0; repository not inspected | Locate actual payment callback/webhook and verification service, prove signature and amount/order binding, run test-mode negative cases. |

No invented path, symbol, commit, result or test appears in the seeded matrix. For each requirement, record static findings plus runtime/test evidence where applicable, or explicitly explain why not possible.

## 7. Audit finding, gap, reuse and decision registers

### Finding record template

```markdown
### FIND-000 — <observed capability or issue>
- Audit commit / branch / date:
- Domain / applicable requirement IDs and criteria:
- Requirement status (approved/proposed/conditional):
- Implementation status / evidence level:
- Observed behavior and full call chain:
- Evidence: `path:start-end` — `Symbol` — commit permalink
- Test evidence: path/name, exact command, result, test type (or not run/reason)
- Runtime evidence: actor/fixture, pre/postconditions, expected/actual, redacted result (or unavailable/reason)
- Negative evidence/search scope (if absence claimed):
- Security/business impact and severity:
- Reuse candidate / limitations:
- Gap ID / blocker / related conflict:
- Next verification / unknowns:
```

### Gap register columns

`gap_id | requirement_id/subcriterion | approval_state | priority | finding_ids | implementation_status | current_behavior | expected_behavior | evidence_refs | impact/severity | dependent_modules | prerequisite/policy gate | reuse_candidate | next verification | owner decision needed | proposed later action (not implementation)`

Severity guide (audit procedure proposal): Critical = confirmed unauthorized financial effect/paid-content or cross-user exposure/credential leak, real-money risk or severe business data integrity issue; High = core approved behavior blocked or major security/recovery gap; Medium = material noncritical correctness/UX/maintainability gap; Low = limited polish/documentation/efficiency issue. Classify severity based on evidence and impact, independent of P0/P1/P2. Label hypotheses as risks, not confirmed defects. No unapproved code fixes.

### Reuse register columns

`reuse_id | capability | exact existing paths/symbols | observed call chain | evidence_level | current tests | current restrictions/quality | target requirement IDs | direct reuse / adaptation candidate / extension candidate / unsuitable / unknown | verification required | design decision deferred`

### Decision/blocker register columns

`decision_id | linked vision gate/conflict | type (B/T/A/R) | source evidence | affected requirements | what is unresolved | owner/decision authority | must resolve before | safe interim behavior | verification needed | status`

Keep approved MOD-05 decisions unchanged; only open unresolved policy details, source contradictions or proposed changes. Separate source finding and requirement inconsistency. No final design in audit.

## 8. Expected audit deliverables (next phase)

Suggested output names (documentation only, no source code edits):

| Artifact | Contents |
|---|---|
| `CODEBASE_AUDIT.md` | Executive summary, revision/access/environment, as-is structure and flows, dependency inventory, source-evidenced domain findings, tests/runtime outcomes, unknowns and limitations. |
| `REQUIREMENT_TRACEABILITY_MATRIX.csv` | Updated copy of seed; all 429 parent IDs retained; criteria expanded and source/test/runtime refs linked. |
| `IMPLEMENTATION_GAP_REGISTER.md` or CSV | Prioritized approved gaps vs proposed comparisons, conflicting behavior, technical debt, severity, impact/dependencies, evidence and next checks. |
| `REUSABLE_CAPABILITIES.md` | Actual business services, frontend components, data/metadata and infra/test reuse candidates; constraints and proof. |
| `AUDIT_DECISIONS_AND_BLOCKERS.md` | Approval/policy gates, missing access/data/provider evidence, discrepancies, unresolved technical questions and required owner decisions. |
| `AUDIT_TEST_EVIDENCE.md` (or report appendix) | Commands, commit/environment, test categories, pass/fail/skipped/not run, redacted results, actual runtime evidence, benchmark limitations. |

Optionally consolidate registers into audit report sections if readability improves; keep RTM machine-readable. Include next SDD prompt for policy reconciliation/NFR baseline and later architecture preparation based on audit evidence, not premature design.

## 9. Audit completion checklist and exit gate

- [ ] Exact repository revision, scope, access and environment recorded; source references pinned.
- [ ] Frontend/backend actual structure and dependency versions inventoried; actual API/guard/service/data call chains and model relationships documented.
- [ ] Conventional auth, catalogue/instructor, media/materials, cart/pricing/payment/enrollment/refund, profiles/progress and support checked or explicitly blocked.
- [ ] Existing data quality, AI integration paths, security, tests, deployment, resources/cost risks and technical debt assessed.
- [ ] All eleven modules represented, all 269 FR/NFR IDs and 160 explicit BR IDs accounted for in RTM, original priorities and approval status retained; compound criteria evaluated separately.
- [ ] Every positive conclusion backed by appropriate E2–E4 evidence; missing findings backed by documented search coverage; unverified items not disguised as missing or implemented.
- [ ] Existing tests and safe runtime checks executed where feasible; blocked cases have reproducible next checks, no fabricated pass.
- [ ] Critical security, privacy, financial and data-access risks flagged with safe evidence. No live money, secret exposure, paid calls or source modifications.
- [ ] Reuse/gap/decision register links stable requirement and finding IDs; separate MOD-06/11 proposed scope; keep policy/approval gates unresolved until explicit decisions.
- [ ] Audit limitations and any deviations from plan disclosed. No new architecture, API contracts, DB schemas or implementation code finalized.

Exit condition: an evidence-based baseline adequate for the next SDD decisions; unresolved evidence is explicitly tracked. The actual audit must not claim complete coverage if access is partial. Owner may proceed with targeted audit follow-up before finalizing architecture and implementation roadmap. This document and seeded matrix are proposed tools; they do not establish any current repository functionality.

## 10. Next copy-paste-ready prompt

> Begin the actual comprehensive codebase audit for StudyNotion AI, following our SDD process. Use `PRODUCT_VISION.md`, `CODEBASE_AUDIT_PLAN.md`, `REQUIREMENT_TRACEABILITY_MATRIX.csv`, `project_context.md`, my resume context and original MOD-01–11 specifications. Repository: https://github.com/utkarsh-95-byte/studynotion-nest-complete. Inspect the actual latest default-branch source or the explicitly supplied local checkout; pin the full commit SHA, branch, access scope and audit environment, and distinguish uncommitted changes. Do not treat README/resume/specification claims, dependency declarations or UI mockups as implemented features. Follow every domain checklist in the audit plan: existing frontend/backend architecture and technologies, authentication/authorization, catalogue/instructor, media/materials/knowledge ingestion readiness, pricing/cart/order/payments/enrollment/refunds, student profile/progress, DB structures and services, AI readiness, security, tests, deployment, technical debt and reusable capabilities. Trace reachable end-to-end flows. Record exact source paths, line ranges, symbols, commit permalinks, existing test paths/names, commands/results and safe runtime evidence where applicable; if environment is unavailable, document blockers and concrete next checks. Use synthetic local/test fixtures, Razorpay test mode only, no paid calls, no production data, no secrets or destructive operations. Populate all seeded FR/NFR/BR rows and expand compound acceptance criteria; assign Implemented, Partially implemented, Missing, Conflicting or Unverified with evidence levels and scope. Keep MOD-06 and MOD-11 proposed unless I explicitly approve them; evaluate them separately. MOD-10 numeric targets remain provisional and unmeasured until benchmarked. Preserve approved requirements and MOD-05 confirmed decisions; flag refund/access/retention and other policy gates, conflicts, audit-dependent facts and provider/hardware constraints. Generate downloadable `CODEBASE_AUDIT.md`, updated `REQUIREMENT_TRACEABILITY_MATRIX.csv`, gap and reuse registers, blocker/decision register, and test/runtime evidence (separate files or clear report appendices). Provide concise executive findings, limitations and the next SDD prompt. Do not write or modify implementation code, finalize system architecture, API contracts or DB schemas, deploy or silently change scope. If repository access is incomplete, perform the verifiable portion and label the rest unverified; do not fabricate source paths, commits, runtime or test results. Generate proposed audit artifacts directly without unnecessary approval cycles.
