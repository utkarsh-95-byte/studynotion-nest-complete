# Phase 4B · Knowledge, retrieval and learning technical design

**For owner review · 2026-12-20.** Owner approval of [4A](../foundation/FOUNDATION_TECHNICAL_DESIGN.md) was conditional on checking the committed baseline. That check passed at `63daa43`. Its original review labels describe that handoff. [Project status](../../development/PROJECT_STATUS.md) tracks authorization separately. All new paths, DTOs, queries and defaults here are proposals. No service, model, migration or qualification is delivered.

## Start with one question

A student watching React asks why a timer sees an old value. Nest verifies the lesson and purpose. FastAPI finds the instructor's explanation at 07:25. A reviewed two-hop path from stale closures through closures to lexical scope adds a PDF exercise that never mentioned timers. The tutor can propose a scope question. A hint changes how Nest records the answer. A saved preference for diagrams can change the explanation only while enabled. Withdrawing the PDF immediately removes its contribution, including from replay. The student's authorized result and independently supported relationships survive.

| Contract in call order | Primary implementation responsibility | Future checks |
| --- | --- | --- |
| [Source to staged evidence](INGESTION_PIPELINE_DESIGN.md) | Nest knowledge module owns rights, review and activation. FastAPI jobs build artifacts. | I1–I4 |
| [Embeddings and Qdrant](EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md) | One owner manages compatible generations, exact reference searches and migration. | V1–V3 |
| [Hybrid search and answer](HYBRID_RAG_TECHNICAL_DESIGN.md) | Filter, fuse, rank, assemble and validate each claim. | R1–R4 |
| [Canonical graph and Cypher](NEO4J_GRAPH_SCHEMA_AND_CYPHER.md) | MOD-02 publishes reviewed assertions with individual supporting contributions. | G1–G2 |
| [GraphRAG and saved paths](GRAPHRAG_RETRIEVAL_DESIGN.md) | FastAPI adds authorized multi-hop evidence. Nest records accepted paths. | G3–G4 |
| [Personalization](MEMORY_AND_PERSONALIZATION_DESIGN.md) | Nest consent and exclusions constrain one MOD-06 Mem0 integration. | M6–M9 |
| [Adaptive tutor](ADAPTIVE_TUTOR_TECHNICAL_DESIGN.md) | Nest owns submissions, results, corrections and progress. | T1–T5 |
| [Independent tests](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md) and [owner lab](PHASE_4B_LEARNING_GUIDE.md) | Record separate evidence for behavior, quality, fit and learning. | All |

## What carries forward

[Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) including P2-07–12, all [16 accepted decisions](../../architecture/ARCHITECTURE_RISKS_AND_VERIFICATION.md), [consolidated ownership](../../architecture/CONSOLIDATED_SYSTEM_ARCHITECTURE.md) and [AI interactions](../../architecture/ai/AI_ARCHITECTURE.md) govern. Keep MOD-06/11 effective approval and historical labels. The [audit](../../audit/CODEBASE_AUDIT.md) and [429-row matrix](../../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv) remain source evidence only.

- [R-01 through R-04](../../audit/REUSABLE_CAPABILITIES.md) provide candidate identities and surfaces. [Published categories](../../../nest-server/src/category/category.service.ts#L60-L122) need field filtering. [SubsectionService](../../../nest-server/src/subsection/subsection.service.ts#L19-L82) saves a delivery URL used by [VideoDetails](../../../src/components/core/ViewCourse/VideoDetails.jsx#L185). Replace bypassable delivery and prove old-link denial before restricted use. Under P2-08 a pending refund alone leaves eligible access intact. Verified refund completion revokes only the affected ground.
- [CourseService.getFullCourseDetails](../../../nest-server/src/course/course.service.ts#L295-L321) reads course before scoped progress. [updateCourseProgress](../../../nest-server/src/course/course.service.ts#L421-L455) stores completion. Require [4A parity, identity, grant and lesson membership checks](../foundation/EXISTING_APPLICATION_MIGRATION_DESIGN.md) before reuse. Keep Express capabilities until safe migration. Neither chat rooms nor payment callbacks are AI entry points.

## Shared contract for each chapter

Use [4A REST v1](../foundation/SERVICE_INTEGRATION_CONTRACTS.md) unchanged. Proposed additions live in `contracts/v1` under negotiated capabilities with paired Nest and Pydantic fixtures. In tables, requests and success data omit `Reply<T>` and headers. Paths are relative to Nest `/api/v1` for students/instructors or `/internal/v1` for explicit private callbacks. No public Python ingress. Types `Ref`, `Page`, versions, 32 KiB command limit, paging, UTC, safe integers, absent optional fields, closed unions and strict validation apply. Scores internal to Python use finite floats. Wire scores use scaled integers with stated units. Examples use synthetic identifiers. Public commands require session, CSRF, role, object checks and `Idempotency-Key`. Check actor and access, then key equality, then version. Persist local outcomes with audit. Changed digest conflicts, stale state requires refresh, foreign records stay hidden.

Use one local trust root with separate Nest and AI identities per environment, fixed private sockets, exact peer names and a documented issue, rotate, revoke and expiry drill. No service mesh. Retain mTLS in both directions, single-use delegation, narrowed renewal, request binding, deadlines and replay checks. A grant binds a finite Nest-resolved resource set or its immutable scoped manifest reference. New purposes require a new permitted task. Callbacks never re-enter orchestration. Keep tokens out of storage. A job uses `jobs/authorize` independently.

Propose `nest-server/src/knowledge/scope.service.ts` and `ai-server/app/clients/nest.py`. Add only these narrow operations where the existing `access/check` locator needs resolution.

| Nest private operation | Request → checked data |
| --- | --- |
| POST /knowledge/scope | `{taskRef,projectionRef,purpose,courseId?,lessonId?,cursor?}` → `{scopeRef,epoch,manifestRef,graphRev,items:[{unitRef,sourceRef,revision,generationRef,courseId,audience,uses}],next?}`. Purpose is discovery, tutoring or planning. Resolve current publication, grants, previews, processing rights, exclusions and requested context. |
| POST /knowledge/verify | `{taskRef,scopeRef,epoch,use,refs:[{ref,version}]}` → `{epoch,checked:[{ref,version,projectionRef}]}`. At most 50, exact set or deny. Same `use` vocabulary as 4A. Resolve lineage server-side including graph contributions, consent and permitted destination for model use. |
| POST /knowledge/catalogue | `{taskRef,scopeRef,epoch,courseIds[]}` → `{epoch,items:[{courseId,version,title,priceMinor?,currency?,minutes?,language?,level?,owned}]}` for allowed IDs only, ≤50. Current Nest projections support comparisons and strict filtering. |

A unit is an indivisible uniform permission set for one source revision, audience and allowed use class. Split public metadata, reviewed preview and restricted evidence even inside one lesson. Bind pages to one policy epoch, task and active manifest. Limit initial scope to the measured fixture envelope with bounded pages and deadline. If incomplete narrow explicitly or ask for scope. Never infer rights from missing pages. Recheck at search, materialization, model dispatch, each released unit, navigation, history, resume and restore. On changed epoch discard stale work. Permit a fresh bounded read only with remaining budget. Denial or unavailable mandatory policy suppresses the affected output. Already delivered bytes cannot be recalled.

Propose a bounded private Nest POST `/knowledge/evidence-bindings` accepting `{taskRef,scopeRef,epoch,manifestRef,items:[{slot,sourceRef,revision,anchorRef,unitRef,proofRefs[]}]}`, up to eight items. Validate every tuple against the sealed inventory and current permissions. Return `{bindings:[{slot,citationRef}]}`. The model sees slots only. Nest retains an immutable checked inventory of eligible locators and ranges, never the private embedding or index. During review Nest reads paged proposed inventory from private FastAPI GET `/internal/v1/knowledge/builds/:jobRef/inventory?cursor=…` under a fresh review grant, receiving `{inventoryDigest,items:[{unitRef,sourceRef,revision,anchorRef,anchor,proofRefs[]}],next?}`. Compare ordered count and digest, validate coordinates against authoritative media bounds and freeze only after approval. Missing, changing or unverifiable inventory blocks activation.

Count each orchestrated call against [4A limits](../foundation/FASTAPI_COMPONENT_DESIGN.md#composition-and-execution). A single retrieval operation may use bounded internal algorithms and policy checks within its deadline. Do not hide independently dispatched model, tool, retry or child work inside that operation. When additional checks or stages exceed the remaining budget, narrow the request or stop safely.

## Consistency across stores

1. Nest records immutable source versions, assignments and review decisions. AI stages immutable content and an inventory of artifacts. Register each dependency in [4A SQLite](../foundation/AI_PERSISTENCE_AND_JOB_DESIGN.md) with opaque target tag, revision, artifact kind and ID. Propagate dependencies transitively to derived answers, proposals, event projections and summaries. Nest retains equivalent lineage for learning and plan projections.
2. A manifest binds `manifestRef,baseRef,scopeEpoch,units[],lexicalRef,denseRef,spaceId,graphRev,inventoryDigest`. A new snapshot can reference unchanged immutable parts. MOD-02 signs off graph content, Nest checks review and readiness and conditionally switches **one** active pointer. No cross-store transaction assumption. Readers resolve the pointer through Nest and require every used part to match. Missing mandatory parts block service. Optional outages follow chapter-specific degraded rules.
3. Nest denial commits first with exclusion feed and cleanup intent. Recheck against live authority even before local feed catch-up. Fence stale jobs, suppress descendants, remove obsolete active copies and track pending cleanup. Restore behind closed access with independently current exclusions, quota and permissions. Never re-enable a stale pointer by rollback.

### Example of a version switch

A permitted lookup at epoch 8 can bind the following internal snapshot. Digests and IDs are illustrative. The graph can cite a different approved source only if that unit is also in the checked manifest.

```json
{"manifestRef":"manifest_12","baseRef":"manifest_11","scopeEpoch":8,"units":[{"unitRef":"unit_paid3","sourceRef":"video_001","revision":3,"generationRef":"build_003","partRef":"part_0003"}],"lexicalRef":"lexical_12","denseRef":"dense_012","spaceId":"space_en1","graphRev":12,"inventoryDigest":"digest_12"}
```

If Nest commits withdrawal at epoch 9 while a model is composing an answer from this snapshot, the release check fails even if the old Qdrant point still exists. Keep the task's safe status and discard dependent text. Never let a worker switch the pointer back by presenting an epoch 8 receipt.

## Later implementation order and review

Add persistence **with its first consumer**. Prove identity, protected delivery and contracts using isolated fixtures. Add the job, exclusion and artifact records needed for one clip and PDF. Prove rebuild and withdrawal before expanding the corpus. Add retrieval generations, graph projections, then optional memory and learning records with their own migrations and recovery tests. Reuse [one FastAPI release](../foundation/FASTAPI_COMPONENT_DESIGN.md), [provider admission](../foundation/LLM_PROVIDER_INTERFACE_DESIGN.md), [stream projection](../foundation/STREAMING_PROTOCOL_DESIGN.md) and [all foundation checks](../foundation/FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md). No prebuilt unused tables or extra broker.

Owner review covers the proposed manifest switch, scoring experiments, reviewed graph publication, memory lifecycle and formative grading rules. No ADR or requirement amendment requested. Before enabling real use, resolve content rights and reviewers, real retention and deletion, any protected external processing, provider eligibility and any policy or baseline exceptions. Measured misses require evidence and review. [4C and 4D](../../development/ROADMAP.md#phase-4--technical-design) retain orchestration/UI and final integrated evaluation respectively. Neither is authorized here.
