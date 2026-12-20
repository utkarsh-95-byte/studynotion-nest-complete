# StudyNotion AI consolidated codebase audit

Phase 1C, Requirements and Implementation Gap Analysis · 2026-12-19 workspace date

## Executive summary

The checkout contains a conventional learning platform with React, two independent REST backends, MongoDB-backed course and learning records, Cloudinary uploads, and a browser-driven Razorpay flow. The existing catalogue, authoring, player, progress and UI components are the strongest reuse candidates. Private course delivery, identity and object authorization, payment-to-enrollment consistency, and the active backend contract need verification or correction before those surfaces support consequential AI operations.

The matrix assesses all 429 original parent requirements. No requirement meets the audit plan's full implementation threshold. The source inventory found no reachable assistant, hybrid retrieval/GraphRAG, tutor/assessment lifecycle, support case system, semantic memory, AI evaluation pipeline or content ingestion workflow. The missing paths coexist with reusable conventional capabilities. Runtime behavior and quantitative targets remain unverified.

MOD-06 and MOD-11 retain their published proposed labels. Root `AGENTS.md` records effective owner approval for both, reflected in matrix review notes. Policy, provider and release gates still apply. [Approval history and discrepancies](AUDIT_DECISIONS_AND_BLOCKERS.md#approval-history)

## Baseline and scope

| Item | Evidence |
| --- | --- |
| Phase 1C revision | Local `main`, `07bb5187ecc51d7ce6cd1457918cd92d49ab2f4c`, intake clean, no submodule entries. Cached `origin/main` matched. Remote freshness and the remote default branch were outside the local audit. |
| Phase 1A/1B handoff | Both reports, their development entries and 29 E2 matrix updates were present. Earlier source SHA `a25ada00dee9b8d3b321e2eb53f3d0f15bd88dc8`. Git comparison found zero changes to `src/`, `public/`, `server/`, `nest-server/` or root `package.json` between source baselines. Phase 1A and 1B meet their source-audit acceptance criteria. Their runtime and owner learning checkboxes remain open. |
| Inputs | Root instructions, all 11 module specifications, vision, audit plan, both reports, seeded matrix, roadmap/status/log/snapshot and applicable sections of ignored local context. The referenced private resume attachment was unavailable. Its absence does not limit the tracked-source inventory. |
| Access | 363 tracked paths across the checkout, including 321 under the three application code roots. No access to hosted routing, provider account settings, production records or private branches. Database population, asset rights, media formats, metadata coverage and deployed indexes remain open. |
| Host | Windows 11 build 26200, eight logical CPUs, about 7.8 GiB RAM and 31.6 GiB free on C: at intake. Intel UHD graphics was listed. WSL2 Debian was stopped. Its host configuration declared 3 GB memory, four processors and 2 GB swap. Actual WSL working set and compute performance remain unmeasured. |
| Toolchains | Node 18.20.8, npm 10.8.2 and Python 3.14.5 via `py`. Bare `python` resolved to a Windows alias. The three Node package roots lacked installed dependencies and tracked lockfiles. Root `.nvmrc` pins 16.18.0, below the NestJS 11 engine baseline documented in 1A. Target Python package compatibility remains unverified. |

The [Phase 1A core application audit](01_CORE_APPLICATION_AUDIT.md) holds the detailed technology, route, model, auth, authoring and player evidence. The [Phase 1B business and engineering audit](02_BUSINESS_AND_ENGINEERING_AUDIT.md) holds the detailed checkout, support, operating and integration evidence. Source locations in those reports use the unchanged application revision. For a matrix anchor, reproduce with `git show 07bb5187ecc51d7ce6cd1457918cd92d49ab2f4c:<path>` and the cited line range. The baseline origin is [StudyNotion GitHub at the audited revision](https://github.com/utkarsh-95-byte/studynotion-nest-complete/tree/07bb5187ecc51d7ce6cd1457918cd92d49ab2f4c).

## Evidence acquisition

Phase 1C rechecked app roots, manifests, SPA route/client wiring, Nest registrations, commerce and media registration, tracked tests and targeted negative searches. Scope includes 254 tracked implementation JS/JSX/TS/Python paths under the three app roots, excluding tracked specs/tests, plus separate test and manifest inventories. The name/inventory and source scans used `git ls-files`, `git grep -inE` and route/model follow-through. Search terms covered AGNO, LangGraph, FastAPI, model providers, Neo4j, embeddings, Mem0, Langfuse, RAGAS, Lakera, quiz/assessment, transcript/caption, support ticket, webhook/refund, idempotency/reconciliation, queue registration, streaming and renderer/validation symbols. Source matches were evaluated in context. Quiz marketing and human chat showed no corresponding AI implementations. The media attachment declaration has no matching persistence/consumption path. The [1B negative searches](02_BUSINESS_AND_ENGINEERING_AUDIT.md#verification-and-deployment-readiness) cover related provider, job and lifecycle paths.

E2 source review supports static existence, a visible contradiction, or a documented absence within the tracked scope. E2 on an Unverified row describes adjacent evidence and its limits. A conditional rule with no applicable execution path receives no compliance credit. Missing rows state what a sufficiently scoped inventory ruled out. Conflicting rows identify mismatch in observed source or a prerequisite path. A runtime-dependent criterion stays open even if a component is reachable. No requirement reached E3 or E4.

The existing CSV schema, order, 429 IDs, titles, priorities, specification anchors and published approval fields are retained. For spreadsheet use, individually referenced criterion assessments are embedded in the existing acceptance coverage field, with stable `/AC-nn` and `/RULE-nn` references and spec locations. This is a format deviation from the plan's suggested physical subrows. Counts use parent requirements only. Compound scenarios retain their source text and the noted scope of any component evidence. Untested numeric, negative-case and conditional criteria remain visible. See the [traceability matrix](REQUIREMENT_TRACEABILITY_MATRIX.csv), [module gaps](IMPLEMENTATION_GAP_REGISTER.md), [reuse register](REUSABLE_CAPABILITIES.md) and [decision register](AUDIT_DECISIONS_AND_BLOCKERS.md).

## Requirement implementation counts

| Module | Implemented | Partial | Missing | Conflicting | Unverified | Parent rows |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| MOD-01 | 0 | 1 | 12 | 3 | 6 | 22 |
| MOD-02 | 0 | 1 | 16 | 1 | 17 | 35 |
| MOD-03 | 0 | 2 | 19 | 2 | 20 | 43 |
| MOD-04 | 0 | 1 | 22 | 1 | 18 | 42 |
| MOD-05 | 0 | 5 | 30 | 13 | 14 | 62 |
| MOD-06 | 0 | 1 | 18 | 0 | 15 | 34 |
| MOD-07 | 0 | 0 | 27 | 1 | 17 | 45 |
| MOD-08 | 0 | 1 | 17 | 2 | 14 | 34 |
| MOD-09 | 0 | 4 | 19 | 4 | 9 | 36 |
| MOD-10 | 0 | 0 | 0 | 3 | 27 | 30 |
| MOD-11 | 0 | 1 | 18 | 3 | 24 | 46 |
| **Overall** | 0 | 17 | 198 | 33 | 181 | 429 |

269 FR/NFR records and 160 explicit BR records. The published split is 349 approved or approved-baseline rows, including functional and provisional variants, and 80 published proposed rows across MOD-06 and MOD-11 with effective owner approval. Implementation counts are independent of that split and are evidence dispositions.

## Existing system and execution flows

| Flow | Files to study | What the path establishes |
| --- | --- | --- |
| Request routing | `src/index.js`, `src/App.jsx`, `src/services/apis.js`, `server/index.js`, `nest-server/src/main.ts`, `app.module.ts` | Redux and React Router drive the SPA. Axios REST defaults to Express on port 4000. Nest uses a parallel port 5000 core with REST, Apollo and feature modules. The admin SPA also calls same-origin GraphQL. |
| Signup and identity | `src/services/operations/authAPI.js`, Nest `AuthController`, `AuthService`, `JwtStrategy`, `RolesGuard` and Express auth routes | OTP-backed signup and JWT login form a real chain. JWT identity, token lifetime, role, resource ownership and frontend navigation solve different problems. Nest's expiry handling and several resource guards require review. |
| Catalogue, authoring and playback | `src/pages/Catalog.jsx`, AddCourse `RenderSteps.jsx`, Nest `CourseService`, `SectionService`, `SubsectionService`, `ViewCourse.jsx`, `VideoDetails.jsx` | The wizard creates a draft, links sections and lessons, stores uploaded media references and edits course status to publish. The player reads populated content and updates completion. Public listings filter publication, while details and full media reads have different checks. |
| Progress and reviews | `ProfileService.getEnrolledCourses`, `CourseService.updateCourseProgress`, `RatingandreviewService.createRating` and their models | Completion tracks lesson activity. Reviews check enrollment before creation. Separate writes, read-before-write deduplication and alternate progress paths require failure and consistency verification. |
| Purchase and entitlement | `cartSlice.js`, `studentFeaturesAPI.js`, Nest `CourseService.catpturePayment/verifyPayment/enrollStudents`, Express `payments.js` | Browser cart and hosted checkout are real source flows. The callback check precedes separate enrollment writes. Local order terms, verified capture/currency, idempotency, independent callback recovery and all-item postconditions remain gaps. |
| Support and messaging | `ContactUsForm.jsx`, Express `ContactUs.js`, Nest `ProfileService`, `ChatWindow.jsx` and `ChatGateway` | Contact acknowledges submission. Profile paths manage accounts. Socket.IO persists and broadcasts human messages. Cases, support policy, scoped diagnostics and AI execution streaming require new paths. |

Strengths include explicit domain relationships, identifiable framework entry points, conventional commerce and learning flows, and UI primitives that can support incremental work. Weaknesses include drift across two business implementations, weak object and channel authorization in critical paths, under-specified validation and failure handling, and limited test, dependency and operational reproducibility. See [core risks](01_CORE_APPLICATION_AUDIT.md#reuse-and-risk-register) and [business risks](02_BUSINESS_AND_ENGINEERING_AUDIT.md#security-reliability-and-readiness-register).

## AI feasibility at zero incremental spend

| Capability | Evidence-based feasibility and prerequisite |
| --- | --- |
| Unified assistant and bounded orchestration | A local fixture prototype is plausible using public catalogue projections and deterministic read cases. Private tools depend on verified identity, scope and response minimization. Model quality, latency, terms and quota require separately approved evidence. |
| Hybrid discovery and GraphRAG | Titles, tags, outcomes and course IDs can seed a small controlled corpus. Taxonomy quality, reviewed prerequisite edges and graph evidence are unknown. Test dense and sparse retrieval and graph contribution separately before claiming quality or GraphRAG. |
| Tutor, assessment and memory | Curated authorized lesson excerpts and synthetic assessments can support small experiments. Full grounded use depends on source rights and entitlement; quiz attempts, grading, provenance, consent and forgetting require new paths. Treat structured profile and completion data as inputs. |
| Ingestion and ASR | Licensed small documents and a short clip are feasible benchmark candidates. Real WSL footprint, ASR speed, codecs, anchor quality and bandwidth are unmeasured. The spec's 10 h at 1 Mbps is about 4.5 GB of active video before staging or backups. Disk headroom alone gives no throughput or provider assurance. |
| Support and purchase | Read-only public guidance becomes viable after approved policy and scoped evidence reads. Financial action feasibility is blocked by order authority, approvals, test-mode assurance, postconditions and recovery. Refund execution remains separately policy-blocked. |
| Evaluation, safety and presentation | Deterministic checks and fixture-based UI smoke are viable first baselines. Real Langfuse/RAGAS integration and any optional hosted detector require fit, entitlement, retention terms and measured load. Current chat and chart primitives can inform UI construction. |

No provider entitlement, privacy terms, measured model capacity or local model performance was established. The host profile favors small fixtures and one bounded heavy workload at a time for feasibility experiments. Full concurrent stack operation is unverified. Keep ₹0 spend, exact measurements, permission checks and graceful unavailability as acceptance boundaries. [Resource and qualification gates](AUDIT_DECISIONS_AND_BLOCKERS.md)

## Verification appendix and exit gate

| Check | Evidence |
| --- | --- |
| Express syntax | `node --check` on the 38 tracked Express JS files selected by `git ls-files 'server/*.js'` passed 38/38 in Phase 1C. Syntax provides no handler, database or provider execution evidence. |
| Nest unit | Phase 1A `npm.cmd --prefix nest-server test -- --runInBand app.controller.spec.ts` stopped before case execution. Phase 1B `npm.cmd --prefix nest-server test -- --runInBand course/course.service.spec.ts profile/profile.service.spec.ts chats/chats.service.spec.ts` also stopped. Jest was unavailable in both. |
| React test | Phase 1B `npm.cmd test -- --watchAll=false --runInBand` stopped before cases because React Scripts was unavailable. Phase 1C confirmed missing dependency trees. |
| Controlled runtime | No server start, provider call, payment or database write, dependency install or deployment. No controlled actor-denial, playback, concurrent writes, required benchmark, hosted quota, dependency vulnerability or provider validity evidence. |
| Deliverable integrity | Compared CSV to the seeded revision. All 429 parent IDs, row order, titles, approval and priority fields and specification anchors match. Checked 1,506 unique criterion references, carried-forward evidence for 29 rows, all matrix-linked register IDs, report totals and the documentation-only diff. |
| Reproduction path | Use a supported compatible Node toolchain and reviewed dependencies in an isolated checkout with synthetic MongoDB and appropriate stubs. Check user A/B, guest, instructor and operator authorization before paid-content fixtures. Use only confirmed test-mode checkout after safe setup, and keep refunds blocked pending policy. |

The audit plan exit gate permits documented blocked checks. The revision, inventories, source flows, module coverage, status/approval preservation, criterion assessments, evidence limits, security issues, reuse, decision and runtime blockers are recorded. Phase 1 engineering is complete at the read-only audit level. Owner learning remains pending. Phase 0 fresh-client checks and Phase 1 runtime follow-up remain tracked. Requirements reconciliation and any later Phase 2 activity require owner review and separate authorization.

## Owner learning and revision checklist

Before architecture, be able to explain server-owned identity versus role and resource scope, legacy contract compatibility, MongoDB reference/index integrity, order/capture/entitlement state, exactly-once business effects across retryable delivery, asynchronous execution and cancellation, retrieval provenance and ACLs, stale-copy invalidation, and how to measure latency, correctness and resource cost.

1. Trace one request through SPA route → client → controller/guard → service → model/provider. Repeat with both backend targets and identify differing contracts.
2. Trace course draft → lesson upload → publish → enrolled player → progress. Locate where the check for the exact course should apply and what completion evidence represents.
3. Trace cart → order → callback → enrollment → browser status. Explain which state survives browser closure and how you would prove whether a payment was captured, fulfilled or merely acknowledged.
4. Read one matrix row with its source range and criterion assessments. Explain why the result is partial, missing, conflicting or unverified and what new evidence changes it.
5. Review the decision register and sketch the dependency sequence for an authorized, measurable fixture. Keep future design choices open.

Interview questions:

- How can a protected React route, an authenticated JWT and a role guard all coexist with an unauthorized resource read?
- Which source fields are authoritative, and which are request hints or historical facts? How would the answer differ for price, course access and learner proficiency?
- How would duplicate event delivery, two distinct successful payments and partial fulfillment differ in durable evidence and recovery?
- What demonstrates genuine GraphRAG contribution, grounded citations and permitted retrieval before model context?
- How would you scope a benchmark on this host, report canceled or failed cases, and demonstrate that telemetry or model output cannot change authorization?

Recommended next step after owner review is a separately authorized requirements reconciliation. Resolve the conflicts and applicability in the decision register, assign a safe runtime evidence backlog, then prepare architecture options against the calibrated baseline. The [roadmap](../development/ROADMAP.md) retains the phase boundaries.

Suggested prompt for that separate authorization:

> Reconcile requirements against the completed Phase 1 audit. Preserve source approvals, approved MOD-05 decisions and mandatory safety rules. Propose a versioned record for MOD-06/11 metadata, policy and scope decisions, evidence prerequisites, and the MOD-07/MOD-10 reference workload and metrics. Identify decisions requiring my approval and keep implementation and architecture in their separately authorized phases.

