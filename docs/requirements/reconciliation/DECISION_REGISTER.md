# Phase 2 decision register

**Revision 1 · 2026-12-20 · Approved.** The owner explicitly approved option A for P2-01 through P2-12 and supplied five clarifications in the Phase 2 finalization instruction. The original options, recommendations and gate rationale below are retained as decision history. The approval lines and approved module amendments govern current scope.

## Resolved from existing evidence

| ID | Effective interpretation and authority | Affected requirements |
| --- | --- | --- |
| P2-R01 | MOD-06 and MOD-11 v0.1 are effectively approved as modules by [AGENTS.md §4](../../../AGENTS.md#4-specification-driven-development). The draft labels remain historical evidence. Conditional features, privacy and rights decisions, and quantitative calibration retain their own gates. Vision C-02, C-03 and C-08 and audit D-APPROVAL are superseded on module approval only. | `FR-MP-002`, `BR-MP-001`, `FR-KI-015`, `BR-KI-007`, `FR-EO-012`, `FR-AS-013`, `FR-FE-020`, `NFR-012` |
| P2-R02 | The [14 confirmed MOD-05 decisions](../../PRODUCT_VISION.md#confirmed-mod-05-owner-decisions-do-not-reopen-without-evidence) stand. Validate the entire selection and strict budget, reapprove changed prices before initiation, honor valid initiated terms, use actual paid allocations, support course-level and whole-order refunds once policy is approved, and verify fulfillment before success. Keep recovery narrow, require explicit compensation authorization, process independently of AI, preserve unrelated cart items, and investigate distinct duplicate payments. | `FR-TA-004`–`FR-TA-026`, `FR-TA-036`, `BR-TA-006`–`BR-TA-021` |
| P2-R03 | Approval is necessary for sensitive effects and applies only to eligible operations with backend authorization. MOD-04 investigates and manages cases, MOD-05 handles scoped transaction execution, NestJS validates. Prerequisites and learning evidence inform advice only. [Vision C-06 and BRs](../../PRODUCT_VISION.md#7-consolidated-business-rules-and-policy-decisions). | `FR-UA-009`, `FR-CS-011`, `FR-TA-005`, `FR-TA-007`, `FR-AS-016`, `BR-CD-012`, `BR-AT-011` |
| P2-R04 | Keep one assistant across surfaces. MOD-06 owns general personalization, MOD-02 owns saved paths, MOD-03 owns attempt/assessment evidence, and MOD-04 owns case history. Ordinary deterministic sync, ingestion and approved P1 periodic reconciliation are compatible with the exclusion on autonomous scheduled agents. Ingestion targets are scoped separately from interactive deadlines, with shared resource accounting. [Vision §§6, 8 and C-08/C-10](../../PRODUCT_VISION.md#6-cross-module-dependencies-and-ownership). | `FR-UA-001`, `FR-UA-002`, `FR-CD-007`, `FR-CD-011`, `FR-AT-005`, `FR-CS-015`, `FR-MP-009`, `FR-TA-036`, `FR-KI-015`, `NFR-004`, `NFR-KI-007` |
| P2-R05 | Draft proposed requirements first and gate substantive adoption. The current authorization calls reconciliation Phase 2 and architecture Phase 3. The historical roadmap heading remains in place pending explicit roadmap maintenance. P0 denotes essential final behavior and M denotes a mandatory invariant. The quantitative T targets remain provisional and A targets depend on evidence or policy. [AGENTS.md](../../../AGENTS.md) · [Vision C-01 and §9](../../PRODUCT_VISION.md#9-non-functional-expectations-and-measurable-success) · [Roadmap](../../development/ROADMAP.md) | `BR-NFR-001`, `BR-NFR-007`, `NFR-022` |

## Owner approvals

### P2-01 — Conventional scope and migration obligations

**Disposition — Owner approved A on 2026-12-20.**

- **Affected.** `BR-UA-001`, `BR-UA-010`, `BR-TA-021`, `BR-FE-001`, `NFR-001`, `NFR-009`.
- **Evidence.** The SPA defaults to Express and two independent backends implement overlapping features. Conventional wallet and subscription behavior exists in source alongside their exclusion from AI commerce. Deployment routing, data compatibility and actual usage remain unknown. [Core audit](../../audit/01_CORE_APPLICATION_AUDIT.md#architecture-and-request-lifecycle) · [Business audit](../../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md#subscription-and-wallet-behavior) · Audit D-CORE.
- **A — Preserve conventional behavior and existing records where verified.** Keep wallet/subscriptions conventional-only, with no new AI or real-money scope. Require parity or an approved exception before redirecting a workflow, and a compatibility inventory for current accounts, enrollments and financial history. Preserves existing users and learning value. Adds verification and compatibility work.
- **B — Retire specific conventional features by explicit amendment.** Reduces parity work. Requires a named retirement list, support plan and prior-record handling.
- **Original rationale and remaining gates.** Owner approval was required before architecture sets the compatibility scope for MOD-01/04/05/09/10. Routing and transition mechanics are Phase 3 work.

### P2-02 — Pricing, quote validity and cancellation

**Disposition — Owner approved A on 2026-12-20.** The 15-minute approval-to-initiation and 30-minute checkout windows remain subject to provider capability verification. Any material change to approved terms returns for review.

- **Affected.** `FR-CD-003`, `BR-CD-015`, `FR-CS-006`, `FR-TA-004`–`FR-TA-013`, `FR-TA-019`, `FR-TA-024`, `BR-TA-006`–`BR-TA-010`.
- **Evidence.** `FR-TA-006` makes reuse of dynamic pricing conditional on verification. Phase 1 found a course price and checkout amount but no durable approved terms or paid allocation. `FR-TA-024` leaves checkout validity and cancellation unresolved. [Business audit](../../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md#course-purchase) · Audit D-FIN.
- **A — Use backend-published prices and exact historical allocations.** Reuse a dynamic rule only if separately verified and authorized. Record course, amount, currency and paid allocation per line. For the test pilot, propose 15 minutes to initiate a purchase from approval and a 30-minute checkout session from initiation, subject to provider validation. Material changes before initiation require a new proposal. Honor valid initiated terms. Stop issuing or reusing expired checkout access, verify provider state and reconcile late or uncertain payments without claiming reversal. Keeps terms explainable. Requires distinct quote, provider payment and fulfillment checks.
- **B — Use a provider-aligned validity window chosen during design.** Can simplify expired checkout handling. Leaves students and tests without a product-level duration until provider behavior is verified.
- **Original rationale and remaining gates.** Owner approval was required for duration and cancellation semantics used by MOD-01/02/04/05/09. Provider enforcement and late-event behavior must be verified separately. Unknown price, eligibility or capture blocks automated fulfillment.

### P2-03 — Action permissions, explicit approval and enrollment repair

**Disposition — Owner approved A on 2026-12-20.**

- **Affected.** `FR-UA-009`, `FR-UA-012`, `FR-CS-011`, `FR-TA-007`, `FR-TA-021`–`FR-TA-024`, `BR-TA-014`–`BR-TA-017`, `FR-AS-006`, `FR-AS-016`.
- **Evidence.** MOD-01 lists sensitive actions generically. MOD-04/05 require an explicit permission policy and verification. Purchase recovery is approved in principle. Partial enrollment and uncertain effects are documented. [Vision C-06](../../PRODUCT_VISION.md#cross-module-inconsistencies-and-required-reconciliation) · [Business audit](../../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md#security-reliability-and-readiness-register) · Audit D-AUTH/D-FIN.
- **A — Publish a narrow action allowlist.** Permit authorized reads and planning, explicit requested/consented ticket creation, and approved test checkout. Recovery may add only missing entitlements for exact verified paid lines after ownership, access, refund and duplicate-state checks, with explicit affected-student confirmation for assisted repair. Mismatches, unknown outcomes and operator exceptions escalate. Require fresh resource/terms/actor-bound approval after material change. Keep compensation blocked until a separate action-specific authorization and applicable policy exist. Preserves approved recovery while bounding effects. Adds review or consent friction.
- **B — Operator-review every proposed repair.** Reduces automatic repair risk. Increases support load and makes recovery slower. Retain the student approval and backend validations where applicable.
- **Original rationale and remaining gates.** Owner approval was required for the allowlist, actors and trigger rules across MOD-01/04/05/08/09. Exact non-purchase approval durations and replay limits need a Phase 3 proposal and owner decision before enabling affected effects.

### P2-04 — Refund eligibility and amounts

**Disposition — Owner approved A on 2026-12-20.** The 168-hour consumption-independent refund window applies exclusively to synthetic Razorpay test-mode demonstration orders. Production commercial refund policy requires separate approval.

- **Affected.** `FR-CS-009`, `FR-CS-010`, `FR-TA-014`–`FR-TA-017`, `FR-TA-020`, `FR-TA-023`, `FR-TA-038`, `BR-TA-008`, `BR-TA-011`–`BR-TA-015`.
- **Evidence.** The approved scope includes course and whole-order refunds and policy-required deductions. Neither the approved window/usage/deductions nor a reachable refund implementation was established. [MOD-05 §14](../05_AUTONOMOUS_TRANSACTION_AGENT(1).md#14-pending-business-and-technical-decisions) · [Business audit](../../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md#business-operation-inventory) · Audit D-REFUND.
- **A — Approve a simple test-mode policy for synthetic orders.** Propose an eligibility window through 168 elapsed hours from verified capture, the policy version accepted at purchase, and usage-independent eligibility. Allow each eligible course or the whole order when all its remaining paid lines qualify. Refund remaining actual paid allocation after successful and pending refunds, with zero policy deduction in this pilot and exact minor-unit amounts. Require explicit affected-student confirmation and deterministic validation. Route duplicates, uncertain payments, requested exceptions and compensation to human review. This gives boundary cases without relying on unverified playback telemetry. Allows refund after consumption in the pilot, and a future policy with deductions requires its own rules and rounding tests.
- **B — Keep refunds blocked until a full usage-based or other owner-defined policy is supplied.** Avoids a pilot rule the owner may later replace. Delays end-to-end refund scenario acceptance. Provide exact version precedence, clock and boundaries, usage evidence, exceptions, reason/deduction/rounding rules, operators and allocation treatment if selecting this option.
- **Original rationale and remaining gates.** Owner approval was required for MOD-04/05/09 and paired with P2-08 before any refund execution. Preserve original payment evidence and independent access grounds. No policy execution is authorized by this proposal.

### P2-05 — Account guidance, writes and re-verification

**Disposition — Owner approved A on 2026-12-20.**

- **Affected.** `FR-UA-009`, `FR-UA-012`, `FR-CS-008`, `FR-CS-011`, `BR-CS-005`, `BR-CS-014`, `FR-AS-007`.
- **Evidence.** `FR-CS-008` allows narrowly defined operations after approval and re-verification. Conventional settings and password flows exist. The approval examples do not grant new operations. [Business audit](../../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md#support-and-account-operations) · Audit D-SUPPORT/D-AUTH.
- **A — Keep identity changes in existing self-service and propose a narrow own-profile action.** Allow the assistant to propose a display-name edit only for the authenticated owner, with confirmation and current NestJS checks, once that field contract is verified. Email, credentials, reset, deletion, security settings and access changes route to conventional authenticated flows or escalation. Preserves a bounded approved capability for later delivery and minimizes exposure. Adds a field-level decision and tests.
- **B — Defer all assistant account writes.** Simplifies initial behavior and preserves guidance. Requires a named gate for eventual action scope to satisfy the approved conditional capability.
- **Original rationale and remaining gates.** Owner approval was required for the field-level allowlist, subject and re-verification policy. Read-only account status uses minimal verified facts. MOD-01/04/08/09 share the constraint.

### P2-06 — Support ownership, escalation and resolution

**Disposition — Owner approved A on 2026-12-20.**

- **Affected.** `FR-CS-002`, `FR-CS-009`–`FR-CS-015`, `FR-CS-019`, `BR-CS-011`, `BR-CS-012`, `FR-FE-017`.
- **Evidence.** Contact acknowledgement has no persisted case. `FR-CS-014` identifies escalation triggers and illustrative severity categories with no response commitment. The approved corpus, transition authority and resolution evidence need rules. [MOD-04 §14](../04_INTELLIGENT_CUSTOMER_SUPPORT(1).md#14-pending-business-and-technical-decisions) · [Business audit](../../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md#support-and-account-operations) · Audit D-SUPPORT.
- **A — Use a native consented case lifecycle and one designated demo operator.** Owner-reviewed, versioned policies only. Student sees owned cases, adds evidence and requests closure/reopen. Assigned operator investigates, requests information, escalates, records evidence-backed resolution and closes or reopens. Treat suspected compromise/serious financial discrepancy as critical, verified purchase inaccessible as high, persistent playback as medium and general question as low. Explicit help requests, uncertain financial or access state, and exhausted or blocked investigation escalate. Report queued cases accurately with no SLA. Small operational scope and clear authority. Manual review takes time.
- **B — Use broader operator assignment and service targets.** Can scale coverage. Adds role, staffing, accountability and timeliness requirements without current workload evidence.
- **Original rationale and remaining gates.** Owner approval was required for MOD-04/05/08/09, including the approved source set and operator assignment. Closure, reopening, redaction and stale policy checks need fixture evidence.

### P2-07 — Content rights, preview and review

**Disposition — Owner approved A on 2026-12-20.**

- **Affected.** `FR-CD-007`, `FR-AT-002`, `FR-FE-021`, `FR-KI-001`–`FR-KI-006`, `FR-KI-010`–`FR-KI-013`, `FR-KI-017`, `BR-KI-002`–`BR-KI-006`, `BR-KI-009`.
- **Evidence.** Authoring/player show reusable IDs and media paths. Source inspection does not establish rights to transcribe, index, send to providers or expose derived evidence. MOD-11 distinguishes publication and AI readiness. [Core audit](../../audit/01_CORE_APPLICATION_AUDIT.md#five-execution-flows) · [MOD-11](../11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md) · Audit D-CONTENT/D-CATALOG.
- **A — Require explicit rights by use and reviewed visibility.** Start with synthetic or explicitly licensed owner-authorized records, one short clip and one document. Publisher opts in per source for processing and delivery purposes. Instructors submit only resources they control. Designated reviewer approves activation, any public preview and consequential prerequisite evidence. Unknown rights keep an asset out of AI contexts. Public metadata remains separate from private content and reviewed previews. Provides provenance and protects paid scope. Initial corpus is smaller and requires manual review.
- **B — Restrict ingestion to operator-curated fixtures indefinitely.** Simplifies rights tracking for demonstrations. Defers instructor-managed scope and limits corpus diversity.
- **Impact and gate.** Owner/content authority approval required for MOD-02/03/08/09/11 and reviewed support articles. No external protected processing without P2-12 permissions and evidence.

### P2-08 — Refund access, media revocation and historical records

**Disposition — Owner approved A on 2026-12-20.**

- **Affected.** `FR-TA-017`, `BR-TA-012`, `FR-AT-005`, `FR-AT-019`, `BR-AT-013`, `FR-KI-002`, `FR-KI-019`, `BR-KI-008`, `NFR-021`.
- **Evidence.** Strict logical exclusion coexists with historical learner records and possible residual playback through previously issued bearer URLs. MOD-05 leaves timing open. Progress, quiz evidence and purchased access have distinct lifecycles. [Vision C-07](../../PRODUCT_VISION.md#cross-module-inconsistencies-and-required-reconciliation) · Audit D-CONTENT/D-REFUND/D-LEARNING.
- **A — Revoke refunded paid access on verified refund completion.** Keep existing eligible access while pending and preserve independent access grounds. On effective revocation, deny new restricted retrieval, playback authorization, citation resolution and protected history rendering. Preserve minimal progress and assessment history under owner-approved retention, allow safe scores/status where owned and authorized, and suppress restricted questions, excerpts and solutions. Require protected delivery that enforces current authorization for new requests using previously issued links. Track physical cleanup and provider limits separately. Keeps refund, history and entitlement consistent. Constrains delivery options and may block protected media on free infrastructure.
- **B — Suspend at initiation, or request a bounded bearer-link exception.** Earlier suspension limits pending access but can penalize a failed refund. A disclosed residual link window simplifies delivery and weakens immediate enforcement, so it requires an explicit exception to the protected-access requirement and release criteria.
- **Original rationale and remaining gates.** Owner approval was required for MOD-03/04/05/08/09/10/11. For learning fixtures, retain synthetic reviewed cases and reset disposable run state. For real records, recommend a purpose-based schedule by record class and retention authority, with an explicit release gate until periods for orders, support and assessments and provider deletion capabilities are settled. A uniform short retention window would simplify operations and risks losing needed evidence. Already downloaded bytes cannot be recalled.

### P2-09 — Persistent memory, consent and personalization evidence

**Disposition — Owner approved A on 2026-12-20.** Persistent personalization defaults off without disabling ordinary session context or authorized progress tracking. Conversational context, personalization memory and authoritative learning records have separate purposes and lifecycles.

- **Affected.** `FR-CD-005`, `FR-CS-015`, `FR-MP-002`–`FR-MP-014`, `BR-MP-001`, `BR-MP-003`, `BR-MP-010`, `FR-EO-012`, `FR-AS-013`, `FR-FE-020`, `NFR-012`, `NFR-021`.
- **Evidence.** Approved conditional controls already require opt-in, isolation, and off blocking persistent reads/writes. MOD-06 distinguishes admission, expiry, forgetting and source deletion. No runtime memory or restore behavior was established. [MOD-06](../06_MEMORY_AND_PERSONALIZATION(1).md) · [Vision C-02/C-07](../../PRODUCT_VISION.md#cross-module-inconsistencies-and-required-reconciliation) · Audit D-MEMORY.
- **A — Adopt a limited category and source policy.** Guest session-only and persistent default off. Admit opted-in durable self-owned goals/preferences and labeled self-reports, preserve task-temporary expiry, ask about consequential ambiguity and require clear intent to remember. Exclude raw restricted content, unnecessary sensitive facts and secrets. Verified current facts and authoritative assessment evidence retain their own scopes. Disable blocks persistent use without erasure, forget excludes immediately including replay, source deletion removes solely derived items except independently and explicitly saved/confirmed items, and domain records follow separate policies. Keep confirmed durable preferences until deleted, superseded or scoped expiry. Use the NFR cleanup targets as provisional. Gives transparent continuity. Reduces automatic capture and needs lineage and restore evidence.
- **B — Require an explicit save for every durable memory.** Improves predictability and reduces admission risk. Limits approved automatic extraction to a later opt-in expansion and requires an amendment if adopted as the final behavior.
- **Original rationale and remaining gates.** Owner approval was required for admission/retention policy, plus provider data terms and account-deletion consequences before persistent activation. MOD-01/02/03/05/07/08/09/10 depend on these rules. Context-only mode and owned business facts remain viable.

### P2-10 — Learner evidence, grading and roadmap changes

**Disposition — Owner approved A on 2026-12-20.**

- **Affected.** `FR-CD-005`, `FR-CD-007`–`FR-CD-012`, `BR-CD-007`, `BR-CD-009`, `FR-AT-004`–`FR-AT-011`, `FR-AT-015`, `BR-AT-006`, `BR-AT-008`, `BR-AT-010`, `FR-MP-007`.
- **Evidence.** Completion is activity, reviewed/retrieved graph evidence can support advisory ordering, and core quiz scope includes formative grading beyond simple objective answers. Source shows progress but no verified assessment lifecycle or taxonomy coverage. [MOD-03 §14](../03_ADAPTIVE_AI_TUTOR(1).md#14-pending-technical-decisions) · [Core audit](../../audit/01_CORE_APPLICATION_AUDIT.md#five-execution-flows) · Audit D-LEARNING/D-CATALOG.
- **A — Use versioned formative evidence with explicit confidence and consent.** Grade MCQs deterministically. Define accepted variants or reviewed rubric criteria for short/descriptive answers and partial credit. Hold uncertain evaluations for review or retry without mastery updates. Keep attempts against original versions, preserve corrections/reassessments as distinct evidence, distinguish assisted attempts from independent evidence, display recency without automatic mastery decay, and treat absent evidence as unknown. Use reviewed provenance for mandatory ordering within optional roadmaps and require student acceptance for material saved revisions. Preserves approved core behavior and limits unsupported claims. Requires reviewed rubrics, graph edges and examples.
- **B — Start with objective scoring and curated graph examples before semantic grading.** Simpler early evidence and comparisons. Full approved grading remains pending. A permanent reduction would need a separate scope amendment.
- **Original rationale and remaining gates.** Owner approval was required for the policy across MOD-02/03/06/07/09/11. Freeze representative rubric/assistance/correction cases and recency labels before assessment acceptance. Historical access follows P2-08.

### P2-11 — Evaluation counting and threshold acceptance

**Disposition — Owner approved A on 2026-12-20.** A shared inventory preserves independent suite metrics, denominators, thresholds and safety gates. Report unrelated measures separately.

- **Affected.** `FR-EO-004`–`FR-EO-018`, `BR-EO-002`, `BR-EO-008`, `FR-AS-022`, `NFR-013`, `NFR-014`, `NFR-KI-010`.
- **Evidence.** `FR-EO-017` targets 150 initial scenarios including 20 transaction cases. `NFR-013` separately targets ≥100 distinct semantic, ≥30 transaction and ≥40 adversarial, plus its own domain counts and held-out data. Recall@5 and @10, relevant-memory precision and Precision@5, and grading MAE and rubric agreement use different definitions. [MOD-07 §5 and metrics](../07_EVALUATION_AND_OBSERVABILITY(1).md) · [MOD-10](../10_NON_FUNCTIONAL_REQUIREMENTS(1).md#nfr-013--ai-evaluation-dataset-and-rag-quality-p0p1) · Vision C-04/C-05 and audit D-EVAL.
- **A — Use one versioned case inventory with two explicit views.** Keep the 150-case allocation as initial coverage planning, then report each MOD-10 suite and domain separately against its minimums. Require unique IDs per suite, disclose overlap and count overall distinct IDs once. Keep ≥20% held out and ≥10 cross-domain unanswerable cases. Report Recall@5 and @10 at ≥0.80 each, relevant-memory precision ≥0.85 on its scoped benchmark and fixed-denominator Precision@5 ≥0.60, grading MAE ≤0.10 and rubric agreement ≥90% separately as calibration targets. Publish formulas and reviewed case memberships before scoring. Report eligible/attempted/skipped/unavailable counts and fail any observed critical invariant independently. Preserves approved measures and avoids duplicate fixture maintenance. Requires labeling discipline and separate per-suite reporting.
- **B — Run independent fixture inventories or replace a planning target by amendment.** Independent sets can simplify split ownership but duplicate maintenance. Replacing a target reduces evaluation effort and requires explicit trade-off approval. Deterministic gates remain mandatory in either case.
- **Original rationale and remaining gates.** Owner approval was required for reporting protocol and later material target changes. For the scoped relevant-memory precision metric, propose relevant permitted memories divided by returned memories on applicable queries, with empty-result and coverage reporting alongside fixed-denominator Precision@5. Freeze this definition, exact corpus membership, rubric labels and evaluator versions before acceptance.

### P2-12 — Zero-cost scope, private AI processing and availability

**Disposition — Owner approved A on 2026-12-20.** Local-first at zero incremental cost leaves future deployment on verified suitable free-tier resources eligible, subject to separate authorization and provider qualification.

- **Affected.** `BR-UA-009`, `FR-AS-001`, `FR-AS-009`, `FR-AS-023`, `BR-AS-004`, `NFR-006`, `NFR-008`, `NFR-009`, `NFR-017`, `NFR-020`–`NFR-022`, `FR-KI-021`, `NFR-KI-003`–`NFR-KI-007`.
- **Evidence.** Eight logical CPUs, about 7.8 GiB RAM, integrated graphics and about 31.5 GiB free disk were observed locally. Runtime footprint and current provider entitlements are unknown. MOD-10 commits to ₹0 incremental spend and no mandatory always-on stack, with availability aspirations tied to monitored windows. [Audit feasibility](../../audit/CODEBASE_AUDIT.md#ai-feasibility-at-zero-incremental-spend) · [MOD-10](../10_NON_FUNCTIONAL_REQUIREMENTS(1).md) · Audit D-FREE/D-NFR/D-SECRET.
- **A — Set a local-first, scheduled demo envelope.** Sequence a conventional baseline and verified public/authorized fixture flows before restricted processing and transactions. Benchmark one heavy workload at a time. Use public or synthetic input by default for any qualified external service. Permit private inputs only after explicit owner approval of purpose/data class, verified retention/deletion and usage terms, and provable zero-cost controls. Apply data minimization and redaction regardless of provider. If a required capability cannot run safely within the envelope, report it blocked and return for scope approval. Preserves objectives and limits operational load. Slower coverage, no standing public demo promise, and conditional integrations may wait.
- **B — Require broader deployment or private-provider capability earlier.** A better online demo may be possible with proven free hosting and approved data handling. Adds resource and provider risk. If those prerequisites fail, a separate scope/budget amendment would be required.
- **Original rationale and remaining gates.** Owner approval was required for the product operating envelope. Architecture compares feasible options only after privacy and cost constraints are set. Actual provider or deployment permission requires separate authorization. Applies across modules.

## Carried-forward technical and evidence decisions

The [Phase 1 blocker register](../../audit/AUDIT_DECISIONS_AND_BLOCKERS.md#decisions-and-blockers) retains original D IDs. This crosswalk assigns each a disposition without treating an evidentiary blocker as an owner policy question. The [readiness record](ARCHITECTURE_READINESS.md) identifies the relevant engineering stage for the remaining decisions.

| Audit IDs | Phase 2 disposition | Remaining decision or evidence |
| --- | --- | --- |
| D-APPROVAL | P2-R01, P2-C01 | Effective approvals recorded. Feature applicability follows the normative priorities and owner decisions. |
| D-CORE, D-AUTH | P2-01, P2-03, P2-05 | Architectural options and compatibility strategy in Phase 3. Verify actual identity, expiry, role, object scope and live routing in controlled follow-up. |
| D-SECRET, D-BASE | Evidence/remediation open | Owner/provider administrator handles credential disposition. Supported Node, reproducible dependencies, isolated fixtures, environment evidence and fresh-client checks remain open. |
| D-FIN, D-REFUND | P2-02, P2-03, P2-04, P2-08 | Detailed rounding for any future deduction policy, replay horizon, provider event semantics, atomicity, state transitions and recovery tests remain gated on approved terms and verification. |
| D-SUPPORT | P2-05, P2-06 | Define tier/role permissions, transition matrix and policy artifacts for acceptance once owner agrees to behavior. |
| D-CATALOG, D-LEARNING | P2-07, P2-10 | Metadata and graph corpus audit, taxonomy and evidence mapping, exact rubrics, valid roadmap/diagnostic fixtures and tests later. |
| D-CONTENT, D-MEMORY | P2-07, P2-08, P2-09 | Section-level source rights, verified provider retention/revocation, lineage, cleanup and version/access mechanisms later. |
| D-AI, D-UI | P2-R03/P2-R04 and P2-03, P2-12 | Phase 3 evaluates bounded orchestration and lifecycle boundaries. Phase 4 specifies event and component contracts, reconnection, accessibility and input/output validation. |
| D-EVAL, D-NFR, D-FREE | P2-11, P2-12 | Verify provider entitlement and actual workload before selecting allocations or revising provisional targets. No paid fallback. |
