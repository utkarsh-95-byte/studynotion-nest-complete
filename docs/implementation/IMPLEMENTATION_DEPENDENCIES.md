# Implementation dependencies

[Plan](IMPLEMENTATION_ROADMAP.md) · [Tasks](IMPLEMENTATION_TASK_BACKLOG.md) · [Owner gates](ENVIRONMENT_AND_OWNER_ACTIONS.md) · [Tests](IMPLEMENTATION_VERIFICATION_PLAN.md)

## Verified planning baseline

Clean local `main` at `34173fca6d4630451052f319cec4b9716c9cf60f` on 2026-12-21. All 36 files are tracked, including the [index](../design/TECHNICAL_DESIGN_INDEX.md), [final review](../design/integration/FINAL_TECHNICAL_DESIGN_REVIEW.md) and [handoff](../design/integration/PHASE_5_READINESS.md). The committed baseline satisfies the condition on final owner approval of Phase 4 including 4C and 4D. Historical review labels remain dated snapshots. [Current authority](../development/PROJECT_STATUS.md).

Checked [vision](../PRODUCT_VISION.md), eleven amended [specifications](../requirements/), [P2-01 through P2-12](../requirements/reconciliation/DECISION_REGISTER.md), [revision 1 changes](../requirements/reconciliation/REQUIREMENT_CHANGE_LOG.md), [all accepted ADRs](../architecture/adr/), [consolidated architecture](../architecture/CONSOLIDATED_SYSTEM_ARCHITECTURE.md) and [workflows](../architecture/END_TO_END_WORKFLOWS.md). All 429 unique [matrix](../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv) parents resolve at recorded specification lines. Matrix unchanged from `b20f71b`. MOD-06 and MOD-11 have effective approval. No material design conflict found. Preserve conditions on ADR-002/003/006 and amendments to ADR-009/010/014. No runtime inference from example syntax, diagrams or acceptance labels.

Application trees and root manifest match `07bb518`. Reuse [core findings](../audit/01_CORE_APPLICATION_AUDIT.md), [business findings](../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md) and [consolidation](../audit/CODEBASE_AUDIT.md) at E2 only. Use [gaps](../audit/IMPLEMENTATION_GAP_REGISTER.md), [reuse candidates](../audit/REUSABLE_CAPABILITIES.md) and [blockers](../audit/AUDIT_DECISIONS_AND_BLOCKERS.md) when selecting files.

| Source evidence | Keep and repair | First consumer of missing behavior |
| --- | --- | --- |
| R-01/02/03, G-08/09/11 | React routes, Axios, Nest Passport, course relationships and player. Resolve two backends, expiry, broad populations, direct media and alternative entry points | M01 verified actor, grants, safe projections and private delivery |
| R-09/10, G-01/07/10 | Extend Jest/Supertest and Nest modules. Replace sensitive diagnostics, freeze installs. Redis is inactive in AppModule | M02 Python release, durable run, typed output, quotas, local evaluation. No broker |
| R-02/03/04, G-02/03/11 | Repair parent ownership, multipart writes, progress and review checks. Keep metadata, course IDs and timestamps | M03 rights and jobs, M04 checked search, M05 real graph, M08 assessment |
| R-06/08, G-04/06 | Keep profile and contact compatibility. Authorize chat rooms separately. Contact mail lacks case state | M06 case records, direct decisions and scoped tools, M07 consent and erasure |
| R-05/07, G-05/09 | Keep checkout presentation, Redux and accessible component candidates. Replace client totals, callback-selected courses, cart reset and unsafe grants | M09 shared ledger, M10 integrated surfaces. Never delegate business writes to AI |

## Order and parallel work

Delivery order M01 through M11 is the proposed review order. The second column lists hard engineering inputs. Every new milestone still needs explicit authorization. A blocked independent branch may proceed only by owner decision. Within a milestone the [task graph](IMPLEMENTATION_TASK_BACKLOG.md) gives direct prerequisites. External evidence is a separate gate.

| Milestone | Requires | Safe overlap after shared inputs |
| --- | --- | --- |
| M01 | Owner containment and scoped authorization for affected work, supported isolated lab before running | 01.04 and 01.05 against frozen grant contract, separate fixtures |
| M02 | M01 safe public projection, identity and failure isolation | 02.03 and 02.04 on frozen DTOs, mocked transports while qualification is pending |
| M03 | M01 media, M02 private admission and state | 03.03 and 03.04 against same immutable span contract, separate runs |
| M04 | M03 sealed evidence, M02 output checks | 04.01 and 04.02 on frozen manifest, separate stores |
| M05 | M04 ranked evidence and M03 review | Label equivalent paths while building graph projections |
| M06 | M02 runs, M04 retrieval, M05 discovery tool for integrated routing | 06.03 and 06.04 on frozen tool schemas, distinct Nest modules |
| M07 | M02 exclusions, M04 embeddings, M06 specialist scopes | Prepare recall labels offline during consent work |
| M08 | M01 player, M04 anchors, M05 paths, M06 tools. M07 for optional preference comparison only | 08.01 and 08.02 against frozen lesson projection |
| M09 | M01 grants, M02 contracts, M06 decisions and cases. No dependency on tutor or persistent memory | Prepare signed synthetic fixture timelines separately from ledger work |
| M10 | M01–M09 surfaces including M07 controls and M09 durable state | Accessibility review independent of parity snapshots |
| M11 | M10 plus evidence from every branch | Review reports independently. Schedule heavy experiments serially |

The critical path by planned sequential task count is M01 → M02 → M03 → M04 → M05 → M06 → M09 → M10 → M11. M10 also waits for M07 and M08. M07 also feeds the optional M08 comparison. M09 has eight sequential sessions. Actual elapsed time depends on qualification and owner review. For the first generated reply take 01.01–01.06 then 02.01–02.06 and the Gemini arm of 02.07. No payment integration, full migration, ingestion, graph, Agno or memory needed.

Serialize changes to v1 schemas and generated clients, shared Redux state, auth/session cutover, SQLite migrations and writer leases, Mongo indexes and writer epochs, activation pointers, consent fences and all approval/payment transitions. Use one writer per coupled group. Snapshot and drain before transfer, deny the previous writer, reconcile post-switch effects before reversing. Keep Express isolated for comparison or a verified compatible capability. No retry of a write on a different backend. No automatic failover to weaker controls.

## Specification key

The following short references apply in the roadmap and task tables. ADR numbers there use the [accepted register](../architecture/ARCHITECTURE_RISKS_AND_VERIFICATION.md). All tasks inherit the relevant [test matrices](IMPLEMENTATION_VERIFICATION_PLAN.md), security, diagnostics and resource gates.

| Layer | Authoritative designs |
| --- | --- |
| 4A | [Base](../design/foundation/FOUNDATION_TECHNICAL_DESIGN.md) · [Migration](../design/foundation/EXISTING_APPLICATION_MIGRATION_DESIGN.md) · [API](../design/foundation/SERVICE_INTEGRATION_CONTRACTS.md) · [Python](../design/foundation/FASTAPI_COMPONENT_DESIGN.md) · [State](../design/foundation/AI_PERSISTENCE_AND_JOB_DESIGN.md) · [Models](../design/foundation/LLM_PROVIDER_INTERFACE_DESIGN.md) · [Stream](../design/foundation/STREAMING_PROTOCOL_DESIGN.md) |
| 4B | [Scope](../design/knowledge/KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) · [Intake](../design/knowledge/INGESTION_PIPELINE_DESIGN.md) · [Vectors](../design/knowledge/EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md) · [Search](../design/knowledge/HYBRID_RAG_TECHNICAL_DESIGN.md) · [Cypher](../design/knowledge/NEO4J_GRAPH_SCHEMA_AND_CYPHER.md) · [Graph](../design/knowledge/GRAPHRAG_RETRIEVAL_DESIGN.md) · [Memory](../design/knowledge/MEMORY_AND_PERSONALIZATION_DESIGN.md) · [Tutor](../design/knowledge/ADAPTIVE_TUTOR_TECHNICAL_DESIGN.md) |
| 4C | [Workflow](../design/agentic/AGENT_ORCHESTRATION_TECHNICAL_DESIGN.md) · [Tools](../design/agentic/SPECIALIST_AND_TOOL_CONTRACTS.md) · [Decisions](../design/agentic/HUMAN_APPROVAL_AND_RECOVERY_DESIGN.md) · [Support](../design/agentic/CUSTOMER_SUPPORT_TECHNICAL_DESIGN.md) · [Commerce](../design/agentic/TRANSACTION_AGENT_TECHNICAL_DESIGN.md) · [Views](../design/agentic/GENERATIVE_UI_TECHNICAL_DESIGN.md) |
| 4D | [Scores](../design/integration/EVALUATION_TECHNICAL_DESIGN.md) · [Traces](../design/integration/OBSERVABILITY_TECHNICAL_DESIGN.md) · [Threats](../design/integration/AI_SECURITY_AND_THREAT_MODEL.md) · [Runs](../design/integration/INTEGRATED_TEST_SPECIFICATION.md) · [Fit](../design/integration/PERFORMANCE_AND_RESOURCE_VERIFICATION.md) |
