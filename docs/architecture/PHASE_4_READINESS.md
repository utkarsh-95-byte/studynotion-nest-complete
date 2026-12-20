# Phase 4 readiness

**Recommendation · Ready for owner review and a separate Technical Design authorization.** Phase 3C consolidated an architecture sufficient to frame design work. Phase 4 has not started. [Current implementation gaps](ARCHITECTURE_CONSISTENCY_REVIEW.md), runtime proof, provider qualification and learning confirmation remain open. No change to accepted scope or technology is requested.

## Coverage by module

The ranges below are inclusive within each prefix. They partition the [429 historical parent IDs](../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv) across eleven revision 1 specifications, including 269 functional or non-functional records and 160 business rules. Use the matching G number in the [gap register](../audit/IMPLEMENTATION_GAP_REGISTER.md) and R references in the [reuse register](../audit/REUSABLE_CAPABILITIES.md). W numbers point to [workflows](END_TO_END_WORKFLOWS.md). ADR numbers index the [verification table](ARCHITECTURE_RISKS_AND_VERIFICATION.md).

| Module, source and gap | Parent families and count | Architectural responsibility and reuse | Verification path |
| --- | --- | --- | --- |
| [MOD-01](../requirements/01_AI_ASSISTANT.md) G-01 | FR-UA-001–012, BR-UA-001–010 · 22 | FastAPI owns threads, context, routing, bounded execution and feedback. Nest admits and relays. Reuse R-01/07/08 patterns cautiously. | W1, W5 · [ADR-003](adr/003-communication.md), [ADR-007](adr/007-assistant-orchestration.md), [ADR-008](adr/008-ai-state.md) · Interrupt and resume without privilege gain. |
| [MOD-02](../requirements/02_COURSE_DISCOVERY_AND_GRAPHRAG.md) G-02 | FR-CD-001–018, BR-CD-001–017 · 35 | Discovery owns ranking, comparisons, reviewed dependencies and advice. Nest persists accepted paths. R-02 metadata needs quality checks. | W2, W3 · [ADR-009](adr/009-hybrid-retrieval.md), [ADR-010](adr/010-educational-graph.md) · Show grounded alternatives, constraints and path withdrawal. |
| [MOD-03](../requirements/03_ADAPTIVE_AI_TUTOR(1).md) G-03 | FR-AT-001–025, BR-AT-001–018 · 43 | Tutor proposes practice and adaptation. Nest records validated evidence. R-03/04 provide lesson and activity context. | W3, W4 · [ADR-005](adr/005-data-lifecycle.md), [ADR-013](adr/013-tutor-evidence.md) · Distinguish assistance, review and revoked history. |
| [MOD-04](../requirements/04_INTELLIGENT_CUSTOMER_SUPPORT(1).md) G-04 | FR-CS-001–022, BR-CS-001–020 · 42 | Support investigates. Nest owns policy, cases and operator transitions. R-06 contact is insufficient for durable cases. | W6, W5 · [ADR-004](adr/004-business-authority.md), [ADR-007](adr/007-assistant-orchestration.md) · Test escalation and denied cross-case actions. |
| [MOD-05](../requirements/05_AUTONOMOUS_TRANSACTION_AGENT(1).md) G-05 | FR-TA-001–039, BR-TA-001–023 · 62 | Nest owns cart, terms, approval, effects, evidence and recovery. R-05 checkout needs new guarantees. | W5, W6 · [ADR-002](adr/002-conventional-transition.md), [ADR-004](adr/004-business-authority.md), [ADR-016](adr/016-ai-security.md) · Test replay, partial grants, refunds and AI loss. |
| [MOD-06](../requirements/06_MEMORY_AND_PERSONALIZATION(1).md) G-06 | FR-MP-001–020, BR-MP-001–014 · 34 | Nest controls consent. FastAPI mediates Mem0, lineage and exclusions. R-04/06 domain records keep their own purpose. | W7, W3 · [ADR-005](adr/005-data-lifecycle.md), [ADR-012](adr/012-personalization-memory.md) · Two-user lifecycle and stale restore. |
| [MOD-07](../requirements/07_EVALUATION_AND_OBSERVABILITY(1).md) G-07 | FR-EO-001–027, BR-EO-001–018 · 45 | Evaluation owns versioned experiments, tracing, feedback and regression evidence. R-09 is only a harness starting point. | W8 across W1–W7 · [ADR-015](adr/015-evaluation-observability.md) · Verify real integrations and suite counts. |
| [MOD-08](../requirements/08_AI_SECURITY(1).md) G-08 | FR-AS-001–024, BR-AS-001–010 · 34 | Nest, FastAPI and UI enforce [boundary controls](SECURITY_AND_FAILURE_BOUNDARIES.md). R-01 authentication needs hardening. | W1–W8 · [ADR-016](adr/016-ai-security.md) · Test detector misses, denied effects and containment. |
| [MOD-09](../requirements/09_FRONTEND_AND_GENERATIVE_UI(1).md) G-09 | FR-FE-001–026, BR-FE-001–010 · 36 | React owns accessible surfaces, typed rendering, controls, recovery and feedback. R-07/08 components and chat patterns need validation. | W1–W8 · [ADR-002](adr/002-conventional-transition.md), [ADR-003](adr/003-communication.md), [ADR-016](adr/016-ai-security.md) · Verify focus, mobile layout, stale cards and reconnect. |
| [MOD-10](../requirements/10_NON_FUNCTIONAL_REQUIREMENTS(1).md) G-10 | NFR-001–022, BR-NFR-001–008 · 30 | All owners share [operating budgets](DEPLOYMENT_AND_RESOURCE_PROFILES.md), recovery, maintainability and testing. R-09/10 do not prove capacity. | W1–W8 · [ADR-001](adr/001-deployment-boundaries.md), [ADR-006](adr/006-operating-profiles.md), [ADR-014](adr/014-model-providers.md), [ADR-015](adr/015-evaluation-observability.md) · Measure mixed load, outages and recovery. |
| [MOD-11](../requirements/11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md) G-11 | FR-KI-001–022, NFR-KI-001–012, BR-KI-001–012 · 46 | Nest controls rights and activation. AI jobs process and invalidate evidence. R-03 media delivery needs current authorization. | W4, W2, W3 · [ADR-005](adr/005-data-lifecycle.md), [ADR-011](adr/011-knowledge-ingestion.md) · Test stale jobs, provenance, deletion and old links. |

This is **family-level allocation**. Phase 1's 1,506 criterion references retain their historical evidence. No criterion is promoted to implemented or tested. MOD-06 and MOD-11 have effective owner approval despite historical labels. Preserve P0 as essential final functionality and retain P1, P2, conditional and future scope. Assignment to an owner grants no permission to implement advanced features such as collaborative filtering, executable assessments or expanded transaction automation.

## Policy crosswalk

[Revision 1 decisions](../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) still control all workflows.

| Decision | Architectural consequence |
| --- | --- |
| P2-01 | Preserve required behavior and records through verified cutover. |
| P2-02, P2-03, P2-04 | W5 binds price and validity, narrow permissions, exact repair and synthetic-only refund terms. |
| P2-05, P2-06 | W6 limits profile writes and gives assigned operators evidence-based case authority. |
| P2-07, P2-08 | W2–W5 distinguish source rights, reviewed activation, grants and historical disclosure. |
| P2-09, P2-10 | W3 and W7 separate learner evidence, accepted plans and optional personalization. |
| P2-11, P2-12 | W8 and the six profiles preserve independent evidence, local-first operation, private processing gates and ₹0 spend. |

## Dependencies and decisions

| Priority | Required before affected work can be accepted | Who resolves it |
| --- | --- | --- |
| Immediate governance | Review this consolidation and explicitly authorize Phase 4 separately. Record learning only on owner confirmation. | Owner |
| Safe baseline | Supported Node and reproducible test dependencies, isolated data, actual routing, identity, object access, parity and rollback evidence. Node reported v18.20.8 in 3C. Prior Jest and React attempts executed no cases. | Engineering in authorized follow-up |
| Financial safety | Resolve [D-SECRET](../audit/AUDIT_DECISIONS_AND_BLOCKERS.md), rotate any active exposed key and authorize cleanup. Verify Razorpay test capability, timing, capture, replay and recovery. | Owner or provider administrator, then engineering |
| Data and external operation | Establish source permissions, protected old-link denial, current exclusion evidence, purpose-specific retention, provider deletion and ₹0 entitlement. Verify parser isolation and host fit. | Rights holders, owner and engineering |
| Quality and acceptance | Reviewed graph, rubric and benchmark fixtures, deployment profile measurements, real integrations and representative combined proof. | Reviewers and engineering |

No additional ADR vote is required on present findings. Seek an owner decision if parity needs an exception, approved checkout terms cannot be honored, a required integration cannot qualify or a material target must change. Real-record retention, commercial refund policy, private external processing, deployment and spending are separate approvals where applicable. They are outside this local synthetic review.

## Expected Phase 4 scope

These are questions for a later authorized design, with no contracts, schemas or state machines specified here.

1. **Components and migration** — Which modules and existing clients share a writer? How will interfaces, compatibility, error handling, cutover, fencing and rollback be verified?
2. **Internal APIs and tools** — How will REST delegation, tool inputs and outputs, service identity, scopes, stream transport, ordering, replay, cancellation, backpressure and accessible UI components work?
3. **Persistence** — Which models, schemas, indexes, uniqueness and transaction guarantees protect grants, approvals, obligations, cases, attempts, consent, history, lineage and exclusions?
4. **Agent workflows** — How will plans, action permissions, checkpoints, version changes, waits, budget accounting, safe resume and concurrency be represented and tested?
5. **Retrieval and graph** — How will authorized partitions, chunk and graph identity, encoder compatibility, provenance, prerequisite semantics, traversal limits and generation switching be validated?
6. **Ingestion jobs** — What defines admission, isolation, claim ownership, progress, retry, cancellation, review, activation, invalidation and verified cleanup?
7. **Authorization and approval** — What current checks, human decision binding, evidence retention, protected delivery and role or field restrictions apply at each crossing?
8. **Failure recovery** — How will idempotency, uncertain effects, provider signals, pending refunds, partial enrollment, restore and independent reconciliation survive races and interruption?
9. **Verification specifications** — Which criterion maps to each contract, synthetic fixture, negative test, integration, accessibility check, measurement, release gate and rollback exercise?

## Acceptance evidence

Retain [the full evaluation plan](ai/EVALUATION_AND_OBSERVABILITY.md) under `FR-EO-017`, `FR-AS-022`, `NFR-013`, `NFR-014` and `NFR-KI-010`. The initial 150-case allocation includes 20 transactions. Independently require ≥100 distinct semantic cases with domain minima, ≥30 transaction cases, ≥40 adversarial cases and ≥20 benign controls. Keep ≥20% held out including ≥20% semantic, ≥10 cross-domain unanswerables and separate ingestion fixtures. Disclose overlap and missing, attempted, skipped and unavailable cases. Count each ID once per suite and the distinct union once overall.

Report RecallARCHITECTURE_RISKS_AND_VERIFICATION.md and END_TO_END_WORKFLOWS.md0 separately, returned-memory precision and fixed-denominator PrecisionARCHITECTURE_RISKS_AND_VERIFICATION.md separately, descriptive MAE and rubric agreement separately. Preserve deterministic state and safety assertions, real RAGAS and real Langfuse evidence. No average overrides a critical violation. Scheduled profiles supplement the [integrated runs](DEPLOYMENT_AND_RESOURCE_PROFILES.md#integrated-acceptance). All remain pending.

**Stop here for owner review.** No technical design, implementation, deployment or provider run is authorized by this document.
