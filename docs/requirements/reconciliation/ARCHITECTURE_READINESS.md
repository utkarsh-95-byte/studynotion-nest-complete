# Architecture readiness

**Revision 1 · 2026-12-20 · Requirements baseline ready for Phase 3 planning upon authorization.** Phase 2 engineering is complete. The owner approved P2-01 through P2-12. Remaining technical, implementation and release gates are below.

## Established constraints

- Preserve approved requirements, original IDs, P0/P1/P2 and the distinction between mandatory invariants, provisional targets and audit-dependent facts. MOD-06 and MOD-11 are effectively approved, with specific activation conditions. [Module review](REQUIREMENTS_RECONCILIATION.md#approval-and-module-review).
- Preserve NestJS business authority, intended Python/FastAPI AI direction and React/TypeScript frontend. Apply shared conventional and AI rules. Agents use scoped operations only, sensitive effects require explicit human approval plus deterministic validation, and financial behavior is Razorpay test mode only. The approved refund rule applies only to synthetic test-mode orders and still requires provider and engineering verification. Compensation and operations outside the approved scope remain gated. [AGENTS.md](../../../AGENTS.md) · [Resolved decisions](DECISION_REGISTER.md#resolved-from-existing-evidence).
- ₹0 incremental spend, single-developer operation, no paid fallback or quota circumvention, no always-on full local stack requirement. Treat reference budgets and availability as context-specific targets. Keep ordinary application flows independent of AI outages and preserve relevant business records independently of AI. [MOD-10](../10_NON_FUNCTIONAL_REQUIREMENTS(1).md).
- Verify authorization on every relevant resource boundary, enforce current consent and entitlement, minimize protected data, preserve lineage and prove revocation, deletion and safe restore before affected release. Treat results and provider/tool content as untrusted input. [MOD-08](../08_AI_SECURITY(1).md) · [MOD-11](../11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md).

## Approved product constraints for Phase 3

| Area | Approved decisions | Scope for architecture |
| --- | --- | --- |
| Conventional compatibility and operating envelope | P2-01, P2-12 | Named conventional workflows to retain or explicitly retire, boundaries for any hosted demo and approved data classes for external processing. |
| Commerce and recovery | P2-02, P2-03, P2-04 | Exact valid terms and expiry semantics, explicit action/actor and approval allowlist, refund policy with known gates, and late/uncertain payment and exception treatment. |
| Account and support | P2-05, P2-06 | Authorized fields/actors and re-verification disposition, reviewed policy source authority, case transitions, severity and closure criteria. |
| Content, memory, retention and learning | P2-07, P2-08, P2-09, P2-10 | Accepted source and preview rights, authoritative revocation timing, historical visibility/retention disposition, consent/admission rules and learner-evidence rubric policy. |
| Evaluation | P2-11 | Agreed suite reconciliation and evidence rules that preserve mandatory invariants and approved calibration targets. |

The [approved dispositions](DECISION_REGISTER.md#owner-approvals) govern these areas. Checkout windows depend on provider capability. Production refund policy and real-record retention remain separate release gates, alongside provider data, rights and cost qualification and controlled runtime evidence.

## Technical decisions for Phase 3

Compare alternative service and authority boundaries, compatibility and migration strategy and failure isolation using actual route and data evidence. Consider scoped identity/retrieval and policy enforcement, authorization-preserving media delivery, business state and recovery guarantees, source/memory lifecycle and restore obligations. Evaluate orchestration ownership, graph/hybrid retrieval and evaluation integration, graceful degraded modes, local profiles and free deployment candidates. Assess observability and private-data boundaries with measured budgets and licenses where relevant. Keep candidate technology choices, streaming approach and storage/hosting allocation open until this analysis. Legacy findings are inputs to the comparison. [Audit decision and blocker register](../../audit/AUDIT_DECISIONS_AND_BLOCKERS.md).

## Detailed decisions for Phase 4

After architecture approval, specify API, tool and event contracts, workflow transitions and data structures, access projections and actor-specific rules, exact approval/replay/retry/concurrency behavior, version and retention mechanisms, grading rubrics and fixture membership, citation/renderer contracts, ingestion format/limits, cleanup/restore procedures, acceptance tests and migration checks. Define verification with the approved policies and actual feasibility. Implementation and any provider exercises depend on the separately authorized scope.

## Existing debt and verification work

| Evidence or debt | What must be established before dependent acceptance |
| --- | --- |
| `D-CORE`, `D-AUTH`, `D-UI` · alternate backends, REST defaults, differing entry points and authorization/contract gaps | Inventory actual routes and data compatibility in isolation. Verify guest, student A/B, instructor and operator access at each affected route and source boundary. Resolve source-level auth/guard/role, ownership, media and UI-action gaps before private flows are enabled. |
| `D-FIN`, `D-REFUND` · checkout terms/verification, separate writes, cart reset and recovery gaps | Prove verified authoritative terms, replay-safe business effects, independent access and per-line fulfillment with synthetic cases. Exercise known and uncertain outcomes in confirmed test mode only after policy and safety gates. |
| `D-SECRET` · tracked historical test credential and sensitive diagnostics | Owner/provider administrator to verify and rotate any active key and authorize source cleanup. Establish redacted logging and telemetry before provider work. |
| `D-BASE`, `D-NFR`, `D-FREE` · unsupported local Node, absent launchers, unclear dependency reproducibility, unknown deployment and provider budget | Reproduce dependency setup on supported Node with isolated synthetic data. Verify free entitlement, rights/data terms and billing controls. Measure representative local profiles, fallback and restore. Distinguish host inventory from workload evidence. |
| `D-CATALOG`, `D-CONTENT`, `D-LEARNING`, `D-MEMORY`, `D-SUPPORT`, `D-EVAL`, `D-AI` · input quality, lifecycle, integration and workload unknowns | Verify approved sources, safe representative fixtures and resource envelopes. Prove meaningful graph evidence, grading and memory lifecycle, case operations, real evaluation integration, private scopes and staged job recovery before declaring applicable capabilities accepted. |
| Owner learning and fresh-client checks | Record confirmations independently when supplied. Phase 1 runtime and Phase 0 fresh-client checks remain tracked in [project status](../../development/PROJECT_STATUS.md). |

## Exit criteria for reconciliation

- [x] Verified Phase 1 engineering gate and documented its E2 and environment limits.
- [x] Reviewed every module and preserved the 429-record matrix as audit evidence. Documented effective approvals, conflicts, dependencies and coverage gaps.
- [x] Versioned evidence-backed clarifications and mapped substantive proposals to owner decisions with recommendations.
- [x] Record all twelve owner approvals and five clarifications and apply revision 1 to the specs and vision with original IDs and evidence preserved.
- [x] Recheck cross-module consistency, original matrix IDs and source anchors, decision links, version history and documentation-only scope.
- [ ] Obtain separate Phase 3 authorization. Carry unresolved runtime and provider evidence forward with the affected design and feature gates.

The product baseline is ready for architecture planning once the owner authorizes Phase 3. No runtime or release acceptance follows from this requirements gate.
