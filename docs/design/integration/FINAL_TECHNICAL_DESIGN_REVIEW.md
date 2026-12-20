# Phase 4 consistency review

**Verdict · consistent for final owner review at design level.** No material conflict identified with revision 1, owner decisions or the 16 accepted ADRs. Implementation, live integration, measured acceptance and owner learning remain open. [Authority index](../TECHNICAL_DESIGN_INDEX.md) · [Readiness](PHASE_5_READINESS.md) · [Current gate](../../development/PROJECT_STATUS.md).

## Baseline and dispositions

Intake `208adab9bfe724bf3f18221c0f6b8f9acd8867e3` contains all ten 4B specifications and the nine 4A documents. Root package manifests and inspected application paths match the [source audit](../../audit/CODEBASE_AUDIT.md) baseline `07bb518`. Approval records supersede historical handoff wording. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md) governs the eleven original modules including effective MOD-06 and MOD-11 approval. No change to requirements, architecture decisions, priorities or historical evidence.

| Review against [3C questions](../../architecture/PHASE_4_READINESS.md#expected-phase-4-scope) | Resolution and remaining proof |
| --- | --- |
| ADR-001–004, routing and writers | One React client, public Nest and private FastAPI. Retain Express per capability until parity and rollback. Internal REST callbacks are terminal domain operations with independent capacity. No callback can synchronously start another assistant run. Jobs and business work stay separate. Prove topology, fences and mutual TLS. |
| ADR-003/007/008, run and API versioning | [4A](../foundation/SERVICE_INTEGRATION_CONTRACTS.md) owns envelopes, opaque IDs, commands, versions, private headers and errors. [4C](../agentic/SPECIALIST_AND_TOOL_CONTRACTS.md) adds fixed per-name callbacks. Local search maps to 4B Query constraints. `executionId` identifies the run, bound as taskRef. Correlation is diagnostic only. SSE wait version resumes a run, GET action version decides, resource versions protect consumption. No new stream events. |
| ADR-004/005, cross-store failure | One Mongo action and domain ledger per effect, one SQLite run checkpoint. Approval, initiation, payment, grant and refund are independent facts. 4C owner, basis and lineRef correspond to 4A actor, ground and lineId. Preserve original cart entry revision. Never require a distributed commit. Verify rejection, timed expiry, stale and unknown transitions under races. |
| ADR-005/008/011–013, data ownership | Nest controls grants, activation, consent, case history, saved paths, quiz and attempt versions. 4C quiz views distinguish quizRef and attemptRef. Saved paths use planRef, separate from workflowPlanRef and pending proposalRef. AI history, Mem0 and rebuildable indexes have separate purpose and exclusion lineage. Current authorization precedes retrieval, transfer, release and restored reads. Test against stale backups and revoked links. |
| ADR-007, framework assumptions | Function steps and one router use 4A dispatch limits. Native durable pauses would require database integration. Custom return-and-reenter semantics remain a proof obligation. Reject hidden retries, extra persistence, unbounded calls and telemetry. If recovery needs a second engine, take the LangGraph fallback through review. |
| ADR-009/010, evidence and tuning | Same published revision for Neo4j and derived adjacency. Require real graph contribution. 4B cross-encoder trial of ten is within the twenty rerank ceiling. All trial sizes, weights, thresholds and limits remain configurable within safety bounds. Independent combined p95 ≤4 s. |
| ADR-006/014, deployment and cost | One heavy workload, six profiles, ≥5 GiB reserve and mandatory combined runs. Hosted generation preference remains Gemini then Groq, disabled until independently qualified. No automatic local model, paid fallback, second queue or mandatory local Langfuse deployment. |
| ADR-015/016, measurement and security | Restored damaged Recall@5, Recall@10, Precision@5, DCG@10 and nDCG@10 labels in [4B tests](../knowledge/KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md) and [lab](../knowledge/PHASE_4B_LEARNING_GUIDE.md) against ADR-009 and revision 1. Targets unchanged. Preserve independent detector populations, memory denominators, safety gates, actual RAGAS and trace requirements. |

## Coverage crosswalk

Each range includes both endpoints. Join on module and parent ID to the immutable [429-row matrix](../../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv) for source positions, original priorities, compound checks and evidence gaps. Test references are design obligations. A family mapping alone never closes an individual acceptance criterion. Carry unmatched or conditional details as explicit gaps in the implementation evidence register. No P1/P2 promotion, including periodic reconciliation, extended diagnostics or future analytics.

| Module and count | Historical parent ranges | Design owner and primary test designs |
| --- | --- | --- |
| MOD-01 · 22 | FR-UA-001–012, BR-UA-001–010 | Assistant, 4A C1–C4 and D1, 4C C1–C3 and C12 |
| MOD-02 · 35 | FR-CD-001–018, BR-CD-001–017 | Discovery and graph, 4B R1–R4 and G1–G4, 4D learning |
| MOD-03 · 43 | FR-AT-001–025, BR-AT-001–018 | Tutor and Nest learning, 4B T1–T5, 4C C11, 4D S08 |
| MOD-04 · 42 | FR-CS-001–022, BR-CS-001–020 | Support, 4C C7–C9 and 4D commerce |
| MOD-05 · 62 | FR-TA-001–039, BR-TA-001–023 | Commerce, 4A M4–M5, 4C C3–C6 and C12, 4D S07 |
| MOD-06 · 34 | FR-MP-001–020, BR-MP-001–014 | Personalization, 4B M6–M9, 4D S06 and restore |
| MOD-07 · 45 | FR-EO-001–027, BR-EO-001–018 | Evaluation and traces, 4D independent metrics and collector-loss runs |
| MOD-08 · 34 | FR-AS-001–024, BR-AS-001–010 | Security, 4A X2 and 4D S01–S11, independent attacks and controls |
| MOD-09 · 36 | FR-FE-001–026, BR-FE-001–010 | React, 4A S1–S3, 4C C10–C12, 4D browser lab |
| MOD-10 · 30 | NFR-001–022, BR-NFR-001–008 | Shared owners, 4D integrated tests, performance, evaluation, restore and release |
| MOD-11 · 46 | FR-KI-001–022, NFR-KI-001–012, BR-KI-001–012 | Knowledge and delivery, 4A M3, 4B I1–I4 and V1–V3, 4D content recovery |

## Decision boundary

The review covers proposed interfaces, sequencing and failure paths. The [Phase 1 gaps](../../audit/IMPLEMENTATION_GAP_REGISTER.md) remain until verified in code. Release still needs all [integrated runs](INTEGRATED_TEST_SPECIFICATION.md), including real approved integrations. Compare future results with frozen baselines before proposing target changes. Stop for final owner review.
