# What should shape StudyNotion AI?

**Phase 3A · 2026-12-20 · Design priorities for the accepted architecture.** Start with the [architecture and six decisions](HIGH_LEVEL_ARCHITECTURE.md). This is a selection of requirements that change the design. All original priorities and acceptance criteria still apply.

## Evidence and precedence

Use the [vision](../PRODUCT_VISION.md), the final revision 1 amendments in each module below and the [twelve approved decisions](../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals). The [change log](../requirements/reconciliation/REQUIREMENT_CHANGE_LOG.md) preserves five clarifications. The [reconciliation](../requirements/reconciliation/REQUIREMENTS_RECONCILIATION.md) and [readiness record](../requirements/reconciliation/ARCHITECTURE_READINESS.md) separate product rules from technical evidence. MOD-06 and MOD-11 have effective approval. Historical pending labels do not reopen those decisions.

Clean intake `main/dc43f29a4d8bbb9938a62a5134ebb78cdd0d98f0`. No changes since `07bb5187` in `src`, `server`, `nest-server` or root `package.json`. The [Phase 1 matrix](../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv) counts 429 original rows across eleven modules, with 17 partial, 198 missing, 33 conflicting, 181 unverified and zero fully implemented. These are historical requirement classifications. They coexist with substantial working code candidates. [Consolidated audit](../audit/CODEBASE_AUDIT.md) evidence reaches static inspection only. No percentage of runtime readiness follows.

## Decision priorities

These ranks resolve design trade-offs. P0 still means essential final functionality. Mandatory invariants hold even when provisional targets prove infeasible. Audit-dependent claims need evidence.

1. **Protect people, records and budget.** Refuse an unverified effect or private read even if this costs a response or misses a latency target. Bind each effect to current actor, scope, approval and terms. Keep ₹0 incremental cost, test mode and data rights hard constraints. P2-02–05, P2-07–09, P2-12.
2. **Preserve conventional continuity and recoverability.** A student must be able to check an order and continue an authorized lesson during an AI outage. Prioritize one writer, compatibility, durable evidence and recoverable partial outcomes over a fast demo. P2-01–04, P2-06, P2-08.
3. **Deliver grounded, coherent assistance.** One assistant, actual graph contributions, usable citations, evidence-based learning, scoped support and optional memory. Prefer explicit uncertainty to unsupported advice. Preserve independent assessment and safety gates. P2-06–11.
4. **Keep one developer effective.** Minimize always-running components, support repeatable isolated tests and measure resource contention. Optimize latency and extend via module boundaries before adding a network hop. P2-11–12, `NFR-018`–`NFR-022`.
5. **Make expertise demonstrable.** Explain a decision, trace a failure, compare measured retrieval variants and reproduce recovery. Preserve the [technology learning objectives](../PRODUCT_VISION.md#8-technology-objectives-constraints-and-anti-overengineering) including real graph, memory, evaluation and tracing integrations. A fixture cannot establish integration. Allocation and conditional provider suitability remain open for 3B.

### Integration evidence to preserve

The original specifications require actual Mem0 operations (`FR-MP-002`), Langfuse traces and scores (`FR-EO-001`) and applicable RAGAS runs (`FR-EO-004`). Keep those obligations visible when assessing local capacity. Lakera Guard (`FR-AS-001`) is conditional on qualification. Deterministic enforcement applies even when an inspection provider is unavailable. Preserve the graph and orchestration learning objectives, including Neo4j/Cypher and AGNO, without selecting frameworks, models, hosting or storage in 3A.

## Requirements that determine boundaries

G, R and D reference the [gap](../audit/IMPLEMENTATION_GAP_REGISTER.md), [reuse](../audit/REUSABLE_CAPABILITIES.md) and [blocker](../audit/AUDIT_DECISIONS_AND_BLOCKERS.md) registers. Each module links to its specification. The last column gives a future falsification test.

| Module and design drivers | Evidence and implication | What would break the proposal? |
| --- | --- | --- |
| [01 Assistant](../requirements/01_AI_ASSISTANT.md) `FR-UA-002`, `FR-UA-004`, `FR-UA-007`, `FR-UA-009` | G-01, R-08. Human chat cannot supply one bounded, recoverable execution across surfaces. | Switching from panel to player loses pending approval or duplicates work. |
| [02 Discovery](../requirements/02_COURSE_DISCOVERY_AND_GRAPHRAG.md) `FR-CD-002`, `FR-CD-006`, `FR-CD-010`–`FR-CD-013` | G-02, R-02, D-CATALOG. Reuse published metadata. Separate hybrid ranking and reviewed multi-hop evidence from authoritative facts. | Removing graph evidence never affects a graph-dependent case, or a stale price authorizes checkout. |
| [03 Tutor](../requirements/03_ADAPTIVE_AI_TUTOR(1).md) `FR-AT-002`, `FR-AT-005`, `FR-AT-006`, `FR-AT-019` | G-03, R-03/04. Player and completion provide context. Versioned assessment evidence requires separate ownership. | An uncertain grade changes mastery or a revoked solution renders in history. |
| [04 Support](../requirements/04_INTELLIGENT_CUSTOMER_SUPPORT(1).md) `FR-CS-003`, `FR-CS-008`, `FR-CS-011`–`FR-CS-015` | G-04, R-06. Settings and contact forms can support navigation. Cases need scoped persistence and operator authority. | Acknowledgment closes a case or an unrelated operator sees it. |
| [05 Transactions](../requirements/05_AUTONOMOUS_TRANSACTION_AGENT(1).md) `FR-TA-006`, `FR-TA-010`–`FR-TA-012`, `FR-TA-017`–`FR-TA-026` | G-05, R-05, D-FIN. Reuse checkout presentation only after checking terms. Move recovery outside assistant lifetime. | A replay grants twice or an interruption hides a captured but unfulfilled line. |
| [06 Memory](../requirements/06_MEMORY_AND_PERSONALIZATION(1).md) `FR-MP-001`–`FR-MP-003`, `FR-MP-012`–`FR-MP-014` | G-06, D-MEMORY. Separate session, persistent preferences and learning evidence. | Disabling stops progress, or restoring an index reintroduces a forgotten goal. |
| [07 Evaluation](../requirements/07_EVALUATION_AND_OBSERVABILITY(1).md) `FR-EO-001`, `FR-EO-004`, `FR-EO-014`, `FR-EO-017` | G-07, R-09. Add sanitized correlation and a reproducible inventory. | One average hides unauthorized disclosure or unavailable integrations count as passes. |
| [08 Security](../requirements/08_AI_SECURITY(1).md) `FR-AS-003`, `FR-AS-006`–`FR-AS-009`, `FR-AS-016`, `FR-AS-023` | G-08, R-01, D-AUTH. Recheck resource and purpose at every boundary. | A document grants a tool privilege or user B reads user A's retained context. |
| [09 Frontend](../requirements/09_FRONTEND_AND_GENERATIVE_UI(1).md) `FR-FE-001`, `FR-FE-005`, `FR-FE-006`, `FR-FE-023`, `FR-FE-024` | G-09, R-07. Reuse routes, cards and player. Validate complete components, provide accessible fallbacks. | A partial action becomes clickable, reconnect regresses status or keyboard navigation fails. |
| [10 Quality](../requirements/10_NON_FUNCTIONAL_REQUIREMENTS(1).md) `NFR-001`–`NFR-010`, `NFR-015`–`NFR-022` | G-10, R-09/10, D-BASE. Bound concurrency, recover records and measure isolated profiles. | AI saturation prevents normal reads, recovery requires a model, or a demo risks billing. |
| [11 Ingestion](../requirements/11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md) `FR-KI-004`, `FR-KI-011`–`FR-KI-019`, `FR-KI-021` | G-11, R-03, D-CONTENT. Existing lesson IDs aid lineage. Require staged, rights-aware activation and current checks. | An old media link works after revocation or a failed replacement mixes source versions. |

## Limits on reuse

The [core audit](../audit/01_CORE_APPLICATION_AUDIT.md) findings 1A-01–06 make authentication, full-course access, GraphQL, logs, route differences and multi-write consistency prerequisites for affected reuse. The [business audit](../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md) findings 1B-01–06 add pricing drift, repeat effects, credential handling, scope, ambiguous responses and reproducibility. The [alternative comparison](ARCHITECTURE_ALTERNATIVES.md) treats these as costs under every option. No topology fixes them automatically.
