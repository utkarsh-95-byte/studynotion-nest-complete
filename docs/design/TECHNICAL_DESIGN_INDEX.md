# StudyNotion technical design index

Phase 4 · 2026-12-20 · Engineering design for final owner review. [Status and authorization](../development/PROJECT_STATUS.md) · [Consistency and coverage](integration/FINAL_TECHNICAL_DESIGN_REVIEW.md) · [Implementation prerequisites](integration/PHASE_5_READINESS.md).

Use [revision 1](../requirements/reconciliation/DECISION_REGISTER.md) for business rules and [consolidated architecture](../architecture/CONSOLIDATED_SYSTEM_ARCHITECTURE.md) with [16 accepted decisions](../architecture/ARCHITECTURE_RISKS_AND_VERIFICATION.md) for boundaries. Historical proposal labels describe earlier reviews. The specifications below own the indicated contracts. Later layers extend those contracts. Runtime evidence remains open.

## 4A · Approved foundation

| Authority | Owns |
| --- | --- |
| [Foundation](foundation/FOUNDATION_TECHNICAL_DESIGN.md) | System boundaries, dependencies and disk reservations |
| [Migration](foundation/EXISTING_APPLICATION_MIGRATION_DESIGN.md) | Existing routes, identity, delivery, commerce migration and cutover |
| [FastAPI](foundation/FASTAPI_COMPONENT_DESIGN.md) | Private release, executor lifecycle and shared budgets |
| [Integration v1](foundation/SERVICE_INTEGRATION_CONTRACTS.md) | DTOs, REST, commands, errors, identity and delegation |
| [Model port](foundation/LLM_PROVIDER_INTERFACE_DESIGN.md) | Qualification, quotas, adapters and attempts |
| [AI persistence](foundation/AI_PERSISTENCE_AND_JOB_DESIGN.md) | SQLite, checkpoints, leases, suppression and restore |
| [Stream](foundation/STREAMING_PROTOCOL_DESIGN.md) | SSE, event and snapshot formats, replay and cancellation |

[Foundation tests](foundation/FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md) · [4A guide](foundation/PHASE_4A_LEARNING_GUIDE.md)

## 4B · Approved knowledge and learning

| Authority | Owns |
| --- | --- |
| [Knowledge contracts](knowledge/KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) | Shared scope, epochs, catalogue and lineage |
| [Ingestion](knowledge/INGESTION_PIPELINE_DESIGN.md) | Registration, parsing, transcription, staging and activation |
| [Vectors](knowledge/EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md) | Encoding compatibility, Qdrant ownership and migration |
| [Hybrid retrieval](knowledge/HYBRID_RAG_TECHNICAL_DESIGN.md) | Query, authorized ranking, context and validation |
| [Graph schema](knowledge/NEO4J_GRAPH_SCHEMA_AND_CYPHER.md) | Canonical contributions, Neo4j, Cypher and adjacency |
| [GraphRAG](knowledge/GRAPHRAG_RETRIEVAL_DESIGN.md) | Multi-hop evidence, readiness and saved path revisions |
| [Memory](knowledge/MEMORY_AND_PERSONALIZATION_DESIGN.md) | Consent, Mem0, correction and erasure |
| [Tutor](knowledge/ADAPTIVE_TUTOR_TECHNICAL_DESIGN.md) | Questions, assistance, attempts, grades and mastery evidence |

[Knowledge tests](knowledge/KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md) · [4B guide](knowledge/PHASE_4B_LEARNING_GUIDE.md)

## 4C · Agentic workflows and UI

| Authority | Owns |
| --- | --- |
| [Agno workflow](agentic/AGENT_ORCHESTRATION_TECHNICAL_DESIGN.md) | Routing, bounded plans, state and fallback |
| [Specialists and tools](agentic/SPECIALIST_AND_TOOL_CONTRACTS.md) | Permissions, argument and result contracts, domain callbacks |
| [Decisions](agentic/HUMAN_APPROVAL_AND_RECOVERY_DESIGN.md) | Terms, one-use approval and resumption on 4A |
| [Commerce](agentic/TRANSACTION_AGENT_TECHNICAL_DESIGN.md) | Cart, test checkout, capture, grants, refunds and reconciliation |
| [Support](agentic/CUSTOMER_SUPPORT_TECHNICAL_DESIGN.md) | Investigation, cases, consent and operator transitions |
| [React](agentic/GENERATIVE_UI_TECHNICAL_DESIGN.md) | Shared state, typed views and interaction |

[Workflow tests](agentic/AGENTIC_WORKFLOW_TEST_SPECIFICATION.md) · [4C guide](agentic/PHASE_4C_LEARNING_GUIDE.md)

## 4D · Integration and review

| Authority | Owns |
| --- | --- |
| [Evaluation](integration/EVALUATION_TECHNICAL_DESIGN.md) | Inventory, metrics, RAGAS and independent gates |
| [Observability](integration/OBSERVABILITY_TECHNICAL_DESIGN.md) | Correlation, diagnostics, redaction and Langfuse scores |
| [Threat model](integration/AI_SECURITY_AND_THREAT_MODEL.md) | Cross-boundary controls, attacks and containment |
| [Integrated tests](integration/INTEGRATED_TEST_SPECIFICATION.md) | Test locations, combined acceptance, recovery and release |
| [Performance](integration/PERFORMANCE_AND_RESOURCE_VERIFICATION.md) | Measurement protocol, budgets and stop conditions |
| [Final review](integration/FINAL_TECHNICAL_DESIGN_REVIEW.md) | Consistency findings and 429-parent crosswalk |
| [Readiness](integration/PHASE_5_READINESS.md) | Dependencies, first milestone and owner decisions |

[4D guide](integration/PHASE_4D_LEARNING_GUIDE.md). Phase 5 requires separate owner authorization.
