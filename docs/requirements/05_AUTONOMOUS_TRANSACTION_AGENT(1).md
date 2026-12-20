# StudyNotion AI — Autonomous Transaction Agent

## 1. Document Metadata

- Module ID: MOD-05
- Module Name: Autonomous Transaction Agent
- Version: 1.0
- Requirement Status: Approved (functional scope)
- Implementation Status: Not Verified
- Priority: P0
- Document Type: Functional Requirement Specification
- Approval Basis: Project owner approval on 16 December 2026 of the functional proposal, seven selected business decisions and seven subsequent functional clarifications.

References: `project_context.md`, `Utkarsh_Raghuvanshi_Resume_Context.md`, `01_AI_ASSISTANT.md`, `02_COURSE_DISCOVERY_AND_GRAPHRAG.md`, `03_ADAPTIVE_AI_TUTOR.md`, `04_INTELLIGENT_CUSTOMER_SUPPORT.md`. Supplied copies may have filename suffixes.

This specification defines approved behavior, not final architecture. No codebase audit or provider capability verification has occurred. Existing pricing, snapshots, cart, order, payment, enrollment and refund functionality must be verified. Approval of scope does not approve unspecified financial policies or exceptions.

## 2. Objective

Enable students to accomplish purchase and refund objectives conversationally through dynamic planning, authoritative validation, explicit approval, permitted execution and verified recovery. The assistant must do more than redirect to an existing checkout page.

**Understand → Plan → Validate → Propose → Approve → Execute → Verify → Recover.**

The AI determines what steps are useful; NestJS determines what is permitted and executes deterministic financial operations. All financial activity is Razorpay test mode. The module complements Invoice Auditor with customer-facing commerce, external financial side effects, operation-bound authorization, transaction consistency and reconciliation.

## 3. Design Principles

1. One Unified AI Assistant; no independent transaction chatbot.
2. Dynamic, bounded planning with mandatory deterministic gates.
3. NestJS is authoritative for identity, authorization, prices, orders, payments, enrollments and refunds.
4. Recommendations, memory and model output never authorize financial operations.
5. Explicit, operation-specific, expiring approval for consequential operations.
6. Preserve approved terms and historical financial evidence.
7. Distinguish failed, pending, uncertain and completed outcomes.
8. Prevent duplicate effects and verify postconditions; recover safely.
9. Keep initiated financial processing independent of AI availability.
10. Share conventional and conversational commerce services; preserve existing functionality.
11. No paid dependencies or unnecessary infrastructure.

## 4. Target Users

Authenticated students may manage their own cart, prepare purchases and refunds, approve transactions and resume unfinished operations. Guests may use public discovery through MOD-02 but cannot execute transactions. Instructors and administrators have no new transaction privileges merely because of their role; exceptional operator actions require separately approved permissions. Human support staff use MOD-04 for investigation and escalation, not unrestricted financial execution.

## 5. Functional Requirements

### FR-TA-001: Transaction intent and reference resolution

Priority: P0

Requirements: Distinguish purchase, refund execution, preliminary eligibility, cart changes, cancellation, informational questions and support complaints. Resolve references such as “buy the second recommendation”, “refund my last purchase” and “buy this course” from authorized context and current records. Clarify ambiguous identities, quantities or objectives; never infer approval. Route policy questions, status assistance and complaints to MOD-04; discovery to MOD-02.

Acceptance criteria: Correctly resolve current-page and prior-result references; ambiguous requests trigger clarification; a refund eligibility question does not execute a refund; guest execution is rejected.

Engineering and integration objectives: Structured intent extraction, entity resolution and risk-aware routing; open-ended commerce goals complement document-centric auditing. MOD-01/02/04.

---

### FR-TA-002: Autonomous planning and constrained tool selection

Priority: P0

Requirements: Dynamically select relevant authorized capabilities, decompose goals, evaluate intermediate results and replan within bounded execution. Conceptual tools include course resolution, cart reads/mutations, ownership, eligibility, pricing, proposal preparation, approved checkout, payment inspection, enrollment verification, refundable purchase lookup, refund validation/execution and reconciliation. Simple requests must avoid unnecessary discovery or profile retrieval. Mandatory authorization, approval, revalidation and verification cannot be skipped by any plan.

Acceptance criteria: A direct purchase uses fewer relevant steps than a budget-constrained roadmap purchase; unavailable courses or budget failures trigger safe replanning or clarification; a malicious plan cannot bypass gates.

Engineering and integration objectives: Dynamic tool calling, conditional planning and constrained autonomy; runtime flexibility beyond predefined invoice workflows. MOD-01 supervisor; AGNO/LangGraph candidates only.

---

### FR-TA-003: Conversational cart management

Priority: P0

Requirements: View current cart and authoritative total; add, remove, replace or clear identifiable items on explicit request; support multiple items and conditional filtering. Identify duplicates, ownership, availability and changed prices. Synchronize with conventional cart. Reversible cart mutations need explicit intent and authorization, not a separate financial approval card; clarify ambiguous destructive changes. Cart additions never authorize payment.

Acceptance criteria: Cart changes appear in conventional UI and assistant; duplicate items do not create unintended charges; removing the most expensive item uses current verified prices; no checkout follows a mere add request.

Engineering and integration objectives: Shared mutable state, authorized CRUD and concurrent edits; interactive commerce rather than document state. MOD-01/02/09.

---

### FR-TA-004: Single-course and multi-course purchase

Priority: P0

Requirements: Support direct course purchase, selected courses, full cart, cart subset, recommendations and unowned roadmap courses. Preserve identifiable order line items and their historical financial allocation. Prefer one order and one checkout for a selected multi-course purchase, subject to existing model/provider verification. Validate the entire selection before payment; never silently drop, substitute or split items into payments. Revised contents require fresh approval. After payment recover missing individual entitlements rather than automatically reversing the entire order.

Acceptance criteria: Single and multi-course orders have correct contents and totals; an unavailable item blocks the original proposal; a revised subset requires approval; a missing enrollment after payment is recoverable without another charge.

Engineering and integration objectives: Order modeling, aggregate payments and line-item allocation; MOD-02 recommendations and MOD-04 investigation.

---

### FR-TA-005: Authoritative purchase eligibility

Priority: P0

Requirements: Validate authenticated identity, eligible role, course existence, availability/publication, ownership or existing access, duplicates, current prices, conflicting pending transactions, approved restrictions and strict budget. Revalidate before consequential execution. Advisory prerequisites and inferred readiness are not new purchase restrictions. Unknown mandatory facts block execution.

Acceptance criteria: Owned or unavailable courses cannot be redundantly purchased; invalid identities and roles fail; strict budget is enforced; advisory prerequisites alone do not block purchase.

Engineering and integration objectives: Deterministic rules and TOCTOU protection; MOD-02/03 evidence is advisory unless approved rules say otherwise.

---

### FR-TA-006: Pricing, snapshots and approved terms

Priority: P0

Requirements: Reuse existing dynamic pricing and price snapshotting if verified; do not invent pricing algorithms. Distinguish discovery price, current authoritative price, approved checkout amount and historical paid amount. Calculate monetary values deterministically using exact monetary representation (integer minor units preferred). Preserve sufficient historical line-item allocation, currency and actual paid amounts for refund calculations. Changed price before checkout initiation requires fresh approval. Honor valid initiated checkout terms despite later catalogue price changes, subject to verified order validity and payment matching. Never silently modify an existing payment order.

Acceptance criteria: A change from 999 to 1199 before initiation invalidates approval; a valid initiated 999 checkout is honored despite a later catalogue change; refunds use historical payment rather than current catalogue price; model-generated discounts are rejected.

Engineering and integration objectives: Temporal consistency, monetary precision, immutable snapshots and price versioning; MOD-02 current prices and MOD-04 historical evidence.

---

### FR-TA-007: Transaction proposals and approval cards

Priority: P0

Requirements: Use shared MOD-01 FR-UA-009 approval workflow. Present operation, exact course identities, item amounts, total, currency, applicable budget, relevant validation results, refund basis and consequences where applicable, test-mode indication and confirm/cancel actions. Bind approval to authenticated user, exact proposal/version, terms, consequences, validity and execution status. Revalidate on execution. Reject forged, expired, unrelated or replayed approvals; changed material terms, eligibility, policy, amount or consequences require fresh approval. No standing authorization.

Acceptance criteria: Rejecting or expiring approval prevents initiation; repeated approval produces one logical effect; changed terms require new approval; another user cannot reuse approval; approval is auditable.

Engineering and integration objectives: HITL, replay protection, secure structured UI and operation binding; MOD-01/09. Financial authorization differs from audit review.

---

### FR-TA-008: Razorpay test checkout initiation

Priority: P0

Requirements: After approval and revalidation, NestJS creates or safely reuses the appropriate provider order and supplies authorized checkout interaction to React. Student completes payment in Razorpay test checkout; approving the proposal is not payment completion. Never collect card details, CVV, UPI PIN, passwords or OTPs; provider secrets remain server-side and outside AI context. Do not activate live mode or paid fallback.

Acceptance criteria: Checkout opens for approved terms without restarting purchase manually; no provider initiation without approval; live mode rejected; sensitive credentials never enter AI inputs or traces.

Engineering and integration objectives: Payment integration, external trust boundaries and constrained execution; MOD-01/09.

---

### FR-TA-009: Transaction lifecycle and durable state

Priority: P0

Requirements: Represent separate logical agent, approval, order, payment, enrollment and refund lifecycles. Illustrative purchase progression: requested, validated, awaiting approval, checkout initiated, payment pending, verified payment, enrollment processing, completed; rejected, expired, failed, uncertain and reconciliation states as applicable. Persist sufficient business state independently of conversation and model execution. Validate transitions; never infer financial state from text or HTTP success alone.

Acceptance criteria: Payment pending is not completed; payment verified with missing entitlement is partial; invalid transitions rejected; agent restart does not erase state.

Engineering and integration objectives: State machines, durable workflows and asynchronous state; distinct external payment and entitlement lifecycles.

---

### FR-TA-010: Payment verification and secure callbacks

Priority: P0

Requirements: NestJS verifies callback authenticity, correlates provider payment and expected order, and verifies relevant provider state, amount, currency and identifiers before granting paid access. Browser success is not sufficient. Verify provider mechanisms during design; no assumed API support.

Acceptance criteria: Forged or mismatched callbacks fail; verified successful payment can proceed; frontend success without authoritative evidence grants no paid access.

Engineering and integration objectives: Cryptographic verification and deterministic trust boundaries; MOD-04 consumes verified evidence.

---

### FR-TA-011: Webhook processing and replay protection

Priority: P0

Requirements: Authenticate relevant payment/refund events using provider-required original request representation and signing mechanism. Correlate known resources, deduplicate reliable event identities, persist processing evidence, handle delayed/out-of-order events and reconcile conflicts with provider state. Prevent repeated business effects even when callback and webhook overlap. Do not expose secrets or raw sensitive payloads to the model.

Acceptance criteria: Invalid signature rejected; webhook before callback works; repeated events do not duplicate enrollments; late events after disconnect remain processable; conflicting events do not blindly overwrite valid state.

Engineering and integration objectives: Event-driven workflows, HMAC concepts, deduplication and ordering; external events complement agent communication.

---

### FR-TA-012: Enrollment creation and purchase postconditions

Priority: P0

Requirements: After verified successful payment, NestJS creates expected paid entitlements idempotently. Verify payment/order correspondence, expected line items, all required enrollments, absence of unintended duplicates and effective access where verifiable. Report partial completion accurately. Preserve legitimate free/preview access mechanisms.

Acceptance criteria: Failed payment grants no paid entitlement; all expected enrollments are verified before declaring complete; two of three enrollments is partial; no second payment requested for missing enrollment.

Engineering and integration objectives: Postcondition verification and entitlement consistency; MOD-02/03 consume current access, MOD-04 investigates discrepancies.

---

### FR-TA-013: Cart cleanup after payment

Priority: P0

Requirements: Following verified payment remove successfully purchased items without clearing unrelated or newly added items unintentionally. Cleanup must be idempotent and concurrency-safe. Failed or abandoned payment does not automatically clear cart.

Acceptance criteria: Subset checkout retains unrelated items; concurrent cart additions survive; replayed cleanup is harmless; failed checkout retains cart.

Engineering and integration objectives: Idempotent shared-state mutations; MOD-09 conventional cart.

---

### FR-TA-014: Refund request preparation and handoff

Priority: P0

Requirements: Resolve the intended owned purchase and course or whole order; consume MOD-04 preliminary evidence and policy guidance where available. Retrieve authoritative payment history, line-item allocation and prior/pending refunds. Clarify ambiguous targets. Preliminary eligibility is not final validation or authorization.

Acceptance criteria: Support handoff preserves relevant evidence but final validation runs again; ambiguous purchases clarified; no refund from preliminary assessment alone.

Engineering and integration objectives: Typed handoffs and historical evidence; MOD-04 owns investigation, policy explanation and escalation.

---

### FR-TA-015: Final refund eligibility and amount

Priority: P0

Requirements: NestJS applies applicable approved policy to verified payment, purchase date, historical allocation, previous/pending refunds and any explicitly required reason or learning evidence. Determine refundable amount and remaining balance deterministically. Support individual course and whole-order refunds, including deductions required by eventual approved policy. No invented window, usage threshold, exception or amount. Block execution until applicable policy exists; escalate through MOD-04.

Acceptance criteria: Missing policy blocks execution; amount matches historical payment and approved rules; prior/pending refunds prevent excess; LLM cannot override eligibility or amount.

Engineering and integration objectives: Versioned business rules, monetary invariants; MOD-03 evidence only if policy requires it.

---

### FR-TA-016: Authorized refund execution

Priority: P0

Requirements: Present verified refund proposal with target, original paid amount, previous refunds, policy-determined amount and actual expected access consequences. Obtain separate bound approval; revalidate ownership, policy, balance, pending operations and terms before NestJS initiates test-mode refund. Preserve provider correlation and execution evidence.

Acceptance criteria: Changed amount requires fresh approval; unauthorized or duplicate requests cannot create duplicate refunds; timeout triggers reconciliation, not blind resubmission.

Engineering and integration objectives: Reverse financial operations, approval binding and provider integration; MOD-01/04.

---

### FR-TA-017: Refund lifecycle and access consequences

Priority: P0

Requirements: Distinguish requested, validated, awaiting approval, initiated, provider processing, verified outcome, entitlement verification, rejected, expired, failed, uncertain and reconciliation states as applicable. Never equate submission or acceptance with completed refund. Apply only approved entitlement timing and progress retention policy; these remain business gates. Once access is revoked, restrict course content and protected historical/cached tutor outputs; do not automatically delete all learning history.

Acceptance criteria: Pending refund is reported pending; verified refund and expected access are checked separately; revoked access prevents protected tutor disclosure; no invented revocation timing.

Engineering and integration objectives: Asynchronous refund and authorization consistency; MOD-02 reassesses roadmap access; MOD-03 enforces authorization; MOD-04 tracks status.

---

### FR-TA-018: Idempotency and duplicate requests

Priority: P0

Requirements: Protect order creation, approval consumption, payment processing, webhook handling, enrollment creation, refund initiation and recovery using durable logical operation identity and atomic enforcement. Repeated requests return existing result/state; reused key with materially different terms is rejected or safely resolved. Verify provider-specific idempotency support; local keys alone do not prove external non-execution.

Acceptance criteria: Repeated clicks create one logical order; duplicate webhook creates no duplicate entitlement; repeated refund request has no duplicate financial effect; conflicting key reuse rejected.

Engineering and integration objectives: Idempotency keys, atomic updates and unique constraints; direct financial effect prevention.

---

### FR-TA-019: Concurrency and transaction consistency

Priority: P0

Requirements: Protect simultaneous tabs, concurrent cart edits, price changes, callback/webhook overlap, simultaneous refunds and recovery. Enforce approved charge, historical amount integrity, paid entitlement prerequisites, no duplicate entitlement, refund balance and valid state transitions using deterministic concurrency controls. Choose local atomicity/optimistic concurrency/locks only during design.

Acceptance criteria: Concurrent purchase attempts prevent unintended duplicate effects; simultaneous refunds cannot exceed refundable balance; concurrent recovery does not repeat effects; price race cannot alter approved charge.

Engineering and integration objectives: Race conditions, local atomicity, optimistic concurrency and distributed consistency.

---

### FR-TA-020: Distinct duplicate successful payments

Priority: P0

Requirements: Distinguish duplicate requests/events from separate successful provider payments for the same intended purchase. Record and verify both actual payments, prevent duplicate entitlement, identify discrepancy, hand off customer investigation to MOD-04 and prepare authorized recovery/refund only where permitted. Do not automatically refund the second payment.

Acceptance criteria: Two distinct successful payments remain recorded; one intended entitlement; discrepancy surfaced; no unapproved refund.

Engineering and integration objectives: Financial reconciliation and duplicate-charge handling; MOD-04 support.

---

### FR-TA-021: Core reconciliation and verified enrollment recovery

Priority: P0

Requirements: Compare provider payment/refund evidence with local orders, snapshots, line items and expected entitlements after processing or explicit recovery requests. Allow narrowly scoped deterministic repair of missing enrollment for a verified paid owned order, subject to explicit allowlist, current eligibility/access state, required approval and idempotency. No arbitrary entitlement grants or repair conflicting with refund state. Escalate unresolved discrepancies.

Acceptance criteria: Verified paid order with missing entitlement can be repaired once under approved rules; mismatched payment or revoked/refunded entitlement is not blindly granted; unsupported repair escalates.

Engineering and integration objectives: Cross-system reconciliation, eventual consistency and forward recovery; MOD-04 investigation and escalation.

---

### FR-TA-022: Safe retries and uncertain outcomes

Priority: P0

Requirements: Classify known failure versus unknown outcome. Bound read retries; stop on failed authorization/eligibility. For uncertain order creation, payment or refund, inspect existing operation/provider state before any retry. Retry mutation only when safe under verified state and operation identity. Persist unresolved state and escalate when certainty cannot be established.

Acceptance criteria: Refund timeout never blindly repeats; order timeout checks existing state; failed lookup does not fabricate price; provider outage leaves truthful pending/uncertain state.

Engineering and integration objectives: Timeouts, backoff, uncertainty-aware recovery and external side effects.

---

### FR-TA-023: Saga principles and controlled compensation

Priority: P0

Requirements: Use recoverable steps and forward recovery for cross-system operations that cannot share a local database transaction. A successful provider payment cannot be undone by local rollback. Prefer completion of missing enrollment; compensating refund is a new financial operation requiring explicit authorization and applicable approved policy. No automatic financial compensation. Dedicated Saga engine not required.

Acceptance criteria: Enrollment failure does not trigger unauthorized refund; approved recovery preserves financial evidence; unresolved cases escalate; compensation requires separate valid approval.

Engineering and integration objectives: Saga concepts, compensation and eventual consistency without unnecessary orchestration infrastructure.

---

### FR-TA-024: Cancellation, expiration and changed details

Priority: P0

Requirements: Allow stopping planning and rejecting pending proposals. Expired approvals or materially changed terms require fresh approval. After checkout initiation inspect actual provider state and apply approved cancellation/expiration rules; closing UI does not cancel payment. Do not promise reversal of initiated refund or completed payment. Process late verified events and reconcile.

Acceptance criteria: Cancelled proposal never initiates checkout; late payment after UI closure is processed; cancellation after payment does not mark it unpaid; expired approval rejected.

Engineering and integration objectives: Cancellation semantics, late events and proposal versioning; MOD-01.

---

### FR-TA-025: Recoverable sessions and AI-independent processing

Priority: P0

Requirements: Resume unfinished transactions across conversations by retrieving persisted authorized state. Once checkout/refund is initiated, deterministic business processing continues independently of AI availability, conversation deletion, generation cancellation, browser closure or AI restart. Do not create a second order merely to resume.

Acceptance criteria: AI outage after initiation does not prevent payment verification/enrollment; conversation deletion preserves business history; resumed checkout retrieves existing state.

Engineering and integration objectives: Durable execution and separation of AI from business services; MOD-01/06.

---

### FR-TA-026: Shared conventional and conversational commerce

Priority: P0

Requirements: Use the same authoritative business rules and transaction records for conventional and AI-initiated operations. Existing conventional purchases affect ownership checks once recorded. Do not build parallel AI commerce engine or database.

Acceptance criteria: Conventional purchase is reflected in AI ownership validation; both paths enforce identical financial rules; conventional cart and AI cart remain consistent.

Engineering and integration objectives: Service reuse, single source of truth and integration testing.

---

### FR-TA-027: Multi-agent collaboration

Priority: P0

Requirements: Coordinate MOD-02 discovery, MOD-04 support and MOD-05 execution via MOD-01. Consume MOD-03 authorized learning evidence where relevant. Handoffs carry relevant verified facts, resource references and unresolved questions, not delegated approval. Separate purchase and refund authorizations; no pending refund treated as spendable funds.

Acceptance criteria: Discovery-to-purchase requires explicit approval; support-to-refund revalidates final eligibility; recommendations or roadmap saves never trigger purchases.

Engineering and integration objectives: Specialized coordination and typed evidence handoffs; complements Invoice Auditor with flexible consumer objectives.

---

### FR-TA-028: Context-aware transaction assistance

Priority: P0

Requirements: Resolve prior recommendations, last purchase, remaining roadmap courses and unfinished checkout using authorized conversation context and current business records. Memory is not proof of ownership, price, payment, eligibility or approval. Retrieve only relevant user data. Delegate later status assistance to MOD-04.

Acceptance criteria: Correct owned purchase resolved; stale conversation claims overridden by authoritative state; cross-user references rejected.

Engineering and integration objectives: Context engineering and authoritative retrieval; MOD-01/02/04/06.

---

### FR-TA-029: Structured responses and execution visibility

Priority: P0

Requirements: Extend shared response registry with cart, eligibility, price changes, purchase/refund approval, checkout action, transaction timeline, verified confirmation, pending/partial outcome and recovery warnings. Show actual verified operation progress and next action, not private reasoning or fabricated steps. Provide safe fallback for malformed output.

Acceptance criteria: Cards show authoritative amounts and consequences; pending/partial states accurately displayed; malformed UI cannot bypass approval; refresh retrieves persisted state.

Engineering and integration objectives: Generative UI, typed outputs and streaming; MOD-01/09.

---

### FR-TA-030: Financial authorization, privacy and tool security

Priority: P0

Requirements: Enforce authenticated resource ownership, least privilege, approved service interfaces, bounded execution, appropriate rate limits and test-mode-only operations. Treat retrieved course/policy text and tool output as untrusted instructions. No arbitrary database mutation, code execution, unrestricted refund amount or provider credentials in tools. Redact sensitive data in responses and traces. Backend gates remain effective even if model is compromised.

Acceptance criteria: Cross-user refund rejected; injected instruction cannot execute payment; forged approval/price rejected; secrets excluded; live-mode request blocked.

Engineering and integration objectives: Defense in depth and secure tool calling; MOD-08 shared controls, MOD-07 redacted tracing.

---

### FR-TA-031: Transaction audit evidence

Priority: P0

Requirements: Preserve sufficient durable authorized evidence of proposal, approval, execution, provider correlation, verification, entitlement and recovery outcomes independently of AI traces. Distinguish financial history from conversation and model observability.

Acceptance criteria: Audit evidence survives conversation deletion and AI outage; repeated events are traceable without duplicate effects; access to records is authorized.

Engineering and integration objectives: Business auditability and operational recovery; MOD-07 owns AI observability.

---

### FR-TA-032: Deterministic transaction testing

Priority: P0

Requirements: Use automated assertions and integration fixtures for successful, rejected, duplicate, concurrent, partial, delayed and uncertain operations. Test forged callbacks, invalid signatures, replay, price races, cross-user access, prompt injection and AI outages. No real-money testing.

Acceptance criteria: All P0 scenarios in Section 12 pass using controlled fixtures and verified test-mode integration; financial correctness is not decided by LLM-as-judge.

Engineering and integration objectives: Failure injection, invariant testing and integration testing; MOD-07 evaluation infrastructure.

---

### FR-TA-033: Smart budget-aware cart optimization

Priority: P1

Requirements: Coordinate MOD-02 to propose cart configurations respecting strict budget, relevance, dependencies and ownership. Explain trade-offs; accept changes explicitly and obtain separate purchase approval. Consider simple constrained search/knapsack-style optimization only if useful.

Acceptance criteria: Proposed configuration fits verified budget; alternatives never silently replace cart or execute payment.

Engineering and integration objectives: Constraint satisfaction and optimization; MOD-02/06.

---

### FR-TA-034: Advanced refund-and-repurchase planning

Priority: P1

Requirements: Plan dependent refund and alternative purchase objectives; use MOD-04 eligibility and MOD-02 discovery. Preserve separate approvals and actual states; do not guarantee both succeed or treat pending refund as available money.

Acceptance criteria: Failed or pending refund does not authorize dependent purchase; separate approvals enforced.

Engineering and integration objectives: Dependency-aware orchestration; MOD-01/02/04.

---

### FR-TA-035: Memory-based personalization

Priority: P1

Requirements: Consume MOD-06 authorized budget preferences and relevant history; current explicit constraints override preferences. Do not duplicate long-term memory or store financial secrets.

Acceptance criteria: Preference improves proposal relevance without changing financial authority; stale preference does not override current budget.

Engineering and integration objectives: Personalized context; MOD-06/Mem0 candidate.

---

### FR-TA-036: Periodic deterministic reconciliation

Priority: P1

Requirements: Include bounded deterministic jobs for unresolved transactions subject to technical design and approved recovery scope. No background LLM agent. Consider durable job state, outbox or dead-letter handling only if justified.

Acceptance criteria: Repeated jobs do not duplicate effects; unresolved provider state remains pending or escalates; job scope cannot authorize compensation.

Engineering and integration objectives: Eventual consistency, background recovery and reliable event publication.

---

### FR-TA-037: Enhanced audit timeline and failure simulator

Priority: P1

Requirements: Expose richer authorized business event timeline and optional development-only simulator for duplicate approval, payment success/enrollment failure, refund timeout, price changes, webhook replay and AI outage. Clearly label synthetic scenarios; do not expose production mutation controls.

Acceptance criteria: Simulator reproduces expected failure handling without real financial effects; timeline respects ownership and redaction.

Engineering and integration objectives: Demonstrable reliability and debugging; MOD-07/09.

---

### FR-TA-038: Advanced refund combinations

Priority: P1

Requirements: Consider discretionary partial-amount refunds and advanced multiple-item combinations only under approved policy and operator permissions. P0 still supports policy-required deductions, individual course and whole-order refunds.

Acceptance criteria: No arbitrary amount from LLM; approved combinations preserve refundable balance and correct entitlement consequences.

Engineering and integration objectives: Financial allocation and complex policy enforcement.

---

### FR-TA-039: Future expansion candidates

Priority: P2

Requirements: Advanced reconciliation analytics, additional test payment providers, fraud-risk assistance, group purchasing/gifting and promotion/coupon workflows are future candidates requiring separate scope and business approval. No live financial activity.

Acceptance criteria: No P2 candidate is treated as approved execution policy or required P0 dependency.

Engineering and integration objectives: Optional commerce extensions; avoid unnecessary infrastructure.

---

## 6. Cross-Cutting Business Rules

| ID | Rule |
|---|---|
| BR-TA-001 | NestJS is authoritative; AI uses authorized interfaces and never directly mutates business records. |
| BR-TA-002 | All financial operations use Razorpay test mode; no real money or sensitive payment credential collection. |
| BR-TA-003 | MOD-02 recommends; MOD-03 tutors; MOD-04 investigates, explains policy, assesses preliminary eligibility, tracks status and escalates; MOD-05 executes permitted transactions. |
| BR-TA-004 | Explicit operation-bound MOD-01 approval and final backend validation precede consequential operations. |
| BR-TA-005 | Expired, rejected, changed or unrelated approvals cannot authorize execution; repeated approval cannot duplicate effects. |
| BR-TA-006 | Price changes before checkout require fresh approval; valid initiated checkout terms are honored. |
| BR-TA-007 | Validate complete selection before payment; no silent substitution, removal or splitting. |
| BR-TA-008 | Historical actual paid amounts and allocations are preserved; model output is never financial authority. |
| BR-TA-009 | Paid purchase access requires verified payment; legitimate other access mechanisms remain unaffected. |
| BR-TA-010 | No complete purchase claim until expected postconditions verified. |
| BR-TA-011 | Refund execution blocked until applicable approved policy exists; individual course and whole-order refunds supported. |
| BR-TA-012 | Refund amount and access consequences follow approved policy; pending is not completed. |
| BR-TA-013 | Previous and pending refunds constrain refundable balance; no duplicate or excess financial effects. |
| BR-TA-014 | Narrow verified enrollment recovery permitted under explicit allowlist and applicable approvals; no arbitrary grants. |
| BR-TA-015 | Compensating refunds require explicit authorization; forward recovery preferred. |
| BR-TA-016 | Unknown external outcome requires reconciliation before retry; no blind financial retries. |
| BR-TA-017 | Cancellation of agent or UI does not reverse completed financial effects. |
| BR-TA-018 | Initiated financial processing is independent of AI availability and conversation lifetime. |
| BR-TA-019 | Cart cleanup removes purchased items only, preserving unrelated/concurrent additions. |
| BR-TA-020 | Distinct duplicate payments are recorded and investigated; no automatic refund. |
| BR-TA-021 | Conventional and AI commerce share authoritative records and rules. |
| BR-TA-022 | Memory, recommendation and learning evidence never substitute for authorization or financial truth. |
| BR-TA-023 | No paid dependency without explicit approval; preserve existing functionality. |

## 7. Non-Functional Expectations, Failure Handling and Evaluation

Reliability, privacy, bounded execution, maintainability, auditability, resource efficiency and graceful degradation are required. Quantitative latency, retry, retention, throughput and resource targets remain for MOD-10 and technical design. Use exact financial arithmetic, durable evidence, deterministic transitions and authorization checks. No claim of exactly-once external execution without verified provider guarantees.

| Failure or edge case | Required response |
|---|---|
| Ambiguous course or refund target | Clarify before execution |
| Unavailable item or budget violation | Block original proposal; revised selection requires approval |
| Price changes before initiation | Revalidate and obtain fresh approval |
| Price changes after valid initiation | Honor approved valid order terms |
| Invalid/expired approval | No initiation |
| Repeated approval or concurrent requests | One logical operation; inspect existing state |
| Invalid callback/webhook | Reject untrusted evidence |
| Duplicate/out-of-order event | Deduplicate; preserve valid state or reconcile |
| Payment outcome unknown | Inspect provider; no blind retry |
| Verified payment, missing enrollment | Partial outcome; permitted forward recovery or escalation |
| Distinct duplicate payments | Record both; prevent duplicate entitlement; investigate |
| Refund policy missing | Block execution; MOD-04 escalation |
| Refund timeout | Uncertain state; reconcile before further action |
| Refund pending | Report pending, not completed |
| AI unavailable or browser closed | Deterministic processing continues |
| Revoked course access | Enforce current authorization across tutor and content |
| Cross-user request or injected instruction | Reject unauthorized action |

MOD-07 owns evaluation infrastructure. Supply controlled fixtures for intent accuracy, tool selection, unnecessary calls, false success reports, policy compliance, recovery correctness, transaction completion and authorization violations. Financial correctness requires deterministic assertions, not model judgment. Trace relevant operation outcomes with redaction, never private reasoning or secrets. No unmeasured performance claims.

## 8. Technology and Learning Objectives

### 8.1 Candidate technologies

| Technology | Intended learning or responsibility |
|---|---|
| AGNO / LangGraph | Dynamic planning, bounded orchestration, approval interruption; select responsibilities later, avoid redundant frameworks |
| Python / FastAPI / Pydantic | AI service and validated structured tool/proposal data |
| NestJS | Authoritative business operations and provider integration |
| MongoDB | Existing storage candidate; durable records and atomicity subject to audit |
| Redis | Optional coordination or jobs only where justified |
| Razorpay | Test-mode checkout, verification, callbacks, webhooks and refunds |
| React / TypeScript | Shared interactive approval cards and checkout |
| Langfuse | MOD-07 tracing integration |
| Lakera Guard | MOD-08 shared defenses, subject to free availability |
| Docker | Local development and integration testing |

GraphRAG/Neo4j remain discovery capabilities; Mem0 belongs to MOD-06; RAGAS may evaluate grounded explanations, not financial correctness. MCP/A2A are not mandatory merely to repeat existing experience.

### 8.2 Necessary engineering versus overengineering

P0: logical state machines, idempotency, atomic local updates, concurrency protection, signature verification, replay protection, event-driven processing, eventual consistency, reconciliation, HITL, postconditions, constrained tools, durable recovery and Saga principles where applicable. P1 candidates: transactional outbox, durable job queue, dead-letter handling and richer recovery tooling if justified. Exclude dedicated Saga platforms, Kafka clusters, distributed two-phase commit with payment provider, full event sourcing, CQRS without demonstrated need, blockchain ledgers and per-operation microservices.

### 8.3 Differentiation from AI Invoice Auditor

The resume describes Invoice Auditor as LangGraph orchestration, Google ADK agents, MCP servers, A2A, ERP validation, multilingual processing, RAG and HITL. MOD-05 adds flexible customer goals, operation-bound financial approval, external payment lifecycle, event-driven processing, order/entitlement consistency, duplicate-payment handling and verified recovery. Interactive transaction UI and failure demonstrations are stronger incremental learning than payment integration alone. These are intended targets, not claims of implementation.

### 8.4 Zero-cost direction

Reuse existing NestJS/React and agreed Python backend; local or existing free storage, free model access where available, Razorpay test mode and controlled fixtures. Verify licensing, quotas, webhook testing arrangements, provider capabilities and local resources before selection. No paid fallback. Logical responsibilities need not be separate deployed services.

## 9. Dependencies and User Workflows

| Dependency | Responsibility |
|---|---|
| MOD-01 | Routing, planning, context, approvals, structured responses, streaming and cancellation |
| MOD-02 | Discovery, recommendations, learning paths and budget-aware alternatives |
| MOD-03 | Authorized learning evidence and current entitlement enforcement |
| MOD-04 | Investigation, policy explanation, preliminary eligibility, status assistance and escalation |
| MOD-06 | Authorized preferences and persistent personalization; not financial authority |
| MOD-07 | Evaluation, traces and monitoring |
| MOD-08 | Shared security and prompt injection defenses |
| MOD-09 | Shared UI, cart, checkout and approval presentation |
| MOD-10 | Quantitative non-functional targets |
| MOD-11 | Approved policy document ingestion where applicable |
| Existing services | Identity, catalogue, cart, pricing, orders, payments, enrollments, refunds and approved business rules |

Core transaction functionality can be exercised before advanced dependent AI modules are complete, provided mandatory authorization, policy and financial gates are satisfied.

### Workflow A: Direct or multi-course purchase

1. Resolve selected course(s), current user and explicit constraints.
2. Validate complete selection, ownership, availability, prices and budget.
3. Present exact proposal; obtain specific approval.
4. Revalidate and initiate test checkout; user completes provider interaction.
5. Verify payment through authoritative services; create expected enrollments and clean purchased cart items.
6. Verify postconditions and report complete or partial outcome; recover safely if needed.

### Workflow B: Discovery to purchase

MOD-02 recommends courses or roadmap; student selects intended items; MOD-05 validates current terms and follows Workflow A. Recommendations and saved plans never authorize purchases.

### Workflow C: Support to refund

MOD-04 investigates and explains preliminary eligibility. Student requests execution. MOD-05 resolves purchase, performs final policy validation, prepares exact amount and access consequences, obtains approval, revalidates and initiates test refund. Verify provider outcome and applicable entitlement state; MOD-04 handles subsequent status assistance or escalation. Missing policy blocks execution.

### Workflow D: Partial purchase completion

Verified payment exists but one expected enrollment is missing. Persist partial outcome, compare authoritative records, perform allowlisted idempotent enrollment recovery if permitted, verify access or escalate. No new charge or automatic refund.

### Workflow E: Uncertain refund or duplicate payment

Inspect existing provider/local records; preserve actual financial events; do not repeat uncertain refund or discard distinct successful payments. Prevent duplicate entitlements, report uncertainty/discrepancy, escalate through MOD-04 and obtain separate authorization for permitted financial compensation.

### Workflow F: Resume or cancel

Retrieve existing durable transaction state from authenticated context. Stop unexecuted planning or reject proposal; after initiation use actual provider state and approved cancellation rules. Resume without duplicate order. Process late events even if conversation is deleted.

### Workflow G: Refund and replacement (P1)

Coordinate support and discovery, evaluate dependent objectives and present separate refund and purchase proposals. Do not count pending refund as available money; each operation requires independent authorization and verified outcome.

## 10. Implementation Priorities

- **P0:** FR-TA-001 through FR-TA-032: core intent, planning, cart, purchase/refund, pricing, approval, test checkout, lifecycle, callbacks/webhooks, enrollment, cart cleanup, idempotency, concurrency, duplicate payments, reconciliation, retries, compensation controls, cancellation, recovery, shared commerce, collaboration, context, structured UI, security, audit evidence and deterministic tests.
- **P1:** Smart cart optimization, advanced refund-and-repurchase, memory personalization, periodic deterministic reconciliation, enhanced timeline/failure simulator and advanced refund combinations (FR-TA-033 through FR-TA-038).
- **P2:** Future expansion candidates (FR-TA-039), subject to separate approval.

P0 means essential completed-module behavior, not first development phase. A sensible implementation progression is deterministic single-course purchase, multi-course flows, refunds after policy approval, reliability/recovery and AI integration; final roadmap follows audit and design.

## 11. Scope Exclusions

Real-money operations; standing or unattended purchase authorization; unapproved compensation; subscriptions, recurring payments, EMI and wallets; AI-generated discounts or policies; arbitrary financial or database tools; separate AI commerce databases; autonomous background LLM transaction agents; full fraud/accounting systems; dedicated Saga platforms or Kafka infrastructure; duplicate memory, ingestion, evaluation, security, frontend or support systems. P2 candidates are not approved initial implementation commitments.

## 12. Module Acceptance Checklist

- [ ] FR-TA-001 (P0): Correctly resolve current-page and prior-result references; ambiguous requests trigger clarification; a refund eligibility question does not execute a refund; guest execution is rejected.
- [ ] FR-TA-002 (P0): A direct purchase uses fewer relevant steps than a budget-constrained roadmap purchase; unavailable courses or budget failures trigger safe replanning or clarification; a malicious plan cannot bypass gates.
- [ ] FR-TA-003 (P0): Cart changes appear in conventional UI and assistant; duplicate items do not create unintended charges; removing the most expensive item uses current verified prices; no checkout follows a mere add request.
- [ ] FR-TA-004 (P0): Single and multi-course orders have correct contents and totals; an unavailable item blocks the original proposal; a revised subset requires approval; a missing enrollment after payment is recoverable without another charge.
- [ ] FR-TA-005 (P0): Owned or unavailable courses cannot be redundantly purchased; invalid identities and roles fail; strict budget is enforced; advisory prerequisites alone do not block purchase.
- [ ] FR-TA-006 (P0): A change from 999 to 1199 before initiation invalidates approval; a valid initiated 999 checkout is honored despite a later catalogue change; refunds use historical payment rather than current catalogue price; model-generated discounts are rejected.
- [ ] FR-TA-007 (P0): Rejecting or expiring approval prevents initiation; repeated approval produces one logical effect; changed terms require new approval; another user cannot reuse approval; approval is auditable.
- [ ] FR-TA-008 (P0): Checkout opens for approved terms without restarting purchase manually; no provider initiation without approval; live mode rejected; sensitive credentials never enter AI inputs or traces.
- [ ] FR-TA-009 (P0): Payment pending is not completed; payment verified with missing entitlement is partial; invalid transitions rejected; agent restart does not erase state.
- [ ] FR-TA-010 (P0): Forged or mismatched callbacks fail; verified successful payment can proceed; frontend success without authoritative evidence grants no paid access.
- [ ] FR-TA-011 (P0): Invalid signature rejected; webhook before callback works; repeated events do not duplicate enrollments; late events after disconnect remain processable; conflicting events do not blindly overwrite valid state.
- [ ] FR-TA-012 (P0): Failed payment grants no paid entitlement; all expected enrollments are verified before declaring complete; two of three enrollments is partial; no second payment requested for missing enrollment.
- [ ] FR-TA-013 (P0): Subset checkout retains unrelated items; concurrent cart additions survive; replayed cleanup is harmless; failed checkout retains cart.
- [ ] FR-TA-014 (P0): Support handoff preserves relevant evidence but final validation runs again; ambiguous purchases clarified; no refund from preliminary assessment alone.
- [ ] FR-TA-015 (P0): Missing policy blocks execution; amount matches historical payment and approved rules; prior/pending refunds prevent excess; LLM cannot override eligibility or amount.
- [ ] FR-TA-016 (P0): Changed amount requires fresh approval; unauthorized or duplicate requests cannot create duplicate refunds; timeout triggers reconciliation, not blind resubmission.
- [ ] FR-TA-017 (P0): Pending refund is reported pending; verified refund and expected access are checked separately; revoked access prevents protected tutor disclosure; no invented revocation timing.
- [ ] FR-TA-018 (P0): Repeated clicks create one logical order; duplicate webhook creates no duplicate entitlement; repeated refund request has no duplicate financial effect; conflicting key reuse rejected.
- [ ] FR-TA-019 (P0): Concurrent purchase attempts prevent unintended duplicate effects; simultaneous refunds cannot exceed refundable balance; concurrent recovery does not repeat effects; price race cannot alter approved charge.
- [ ] FR-TA-020 (P0): Two distinct successful payments remain recorded; one intended entitlement; discrepancy surfaced; no unapproved refund.
- [ ] FR-TA-021 (P0): Verified paid order with missing entitlement can be repaired once under approved rules; mismatched payment or revoked/refunded entitlement is not blindly granted; unsupported repair escalates.
- [ ] FR-TA-022 (P0): Refund timeout never blindly repeats; order timeout checks existing state; failed lookup does not fabricate price; provider outage leaves truthful pending/uncertain state.
- [ ] FR-TA-023 (P0): Enrollment failure does not trigger unauthorized refund; approved recovery preserves financial evidence; unresolved cases escalate; compensation requires separate valid approval.
- [ ] FR-TA-024 (P0): Cancelled proposal never initiates checkout; late payment after UI closure is processed; cancellation after payment does not mark it unpaid; expired approval rejected.
- [ ] FR-TA-025 (P0): AI outage after initiation does not prevent payment verification/enrollment; conversation deletion preserves business history; resumed checkout retrieves existing state.
- [ ] FR-TA-026 (P0): Conventional purchase is reflected in AI ownership validation; both paths enforce identical financial rules; conventional cart and AI cart remain consistent.
- [ ] FR-TA-027 (P0): Discovery-to-purchase requires explicit approval; support-to-refund revalidates final eligibility; recommendations or roadmap saves never trigger purchases.
- [ ] FR-TA-028 (P0): Correct owned purchase resolved; stale conversation claims overridden by authoritative state; cross-user references rejected.
- [ ] FR-TA-029 (P0): Cards show authoritative amounts and consequences; pending/partial states accurately displayed; malformed UI cannot bypass approval; refresh retrieves persisted state.
- [ ] FR-TA-030 (P0): Cross-user refund rejected; injected instruction cannot execute payment; forged approval/price rejected; secrets excluded; live-mode request blocked.
- [ ] FR-TA-031 (P0): Audit evidence survives conversation deletion and AI outage; repeated events are traceable without duplicate effects; access to records is authorized.
- [ ] FR-TA-032 (P0): All P0 scenarios in Section 12 pass using controlled fixtures and verified test-mode integration; financial correctness is not decided by LLM-as-judge.
- [ ] FR-TA-033 (P1): Proposed configuration fits verified budget; alternatives never silently replace cart or execute payment.
- [ ] FR-TA-034 (P1): Failed or pending refund does not authorize dependent purchase; separate approvals enforced.
- [ ] FR-TA-035 (P1): Preference improves proposal relevance without changing financial authority; stale preference does not override current budget.
- [ ] FR-TA-036 (P1): Repeated jobs do not duplicate effects; unresolved provider state remains pending or escalates; job scope cannot authorize compensation.
- [ ] FR-TA-037 (P1): Simulator reproduces expected failure handling without real financial effects; timeline respects ownership and redaction.
- [ ] FR-TA-038 (P1): No arbitrary amount from LLM; approved combinations preserve refundable balance and correct entitlement consequences.
- [ ] FR-TA-039 (P2): No P2 candidate is treated as approved execution policy or required P0 dependency.

## 13. Instructions for Implementation Agents

1. Read project context and MOD-01 through MOD-05 before design or implementation.
2. Audit existing source and provider capabilities at the approved stage; mark verified, partial, missing and planned functionality separately.
3. Preserve existing conventional commerce and shared business services; do not assume resume targets are implemented.
4. Do not invent refund policies, access timing, exceptions, approval duration or cancellation rules. Block affected execution until approved.
5. Enforce NestJS authority, test mode, MOD-01 approval and deterministic final validation regardless of AI output.
6. Use durable operation identity, verified provider evidence, safe state transitions and postcondition checks. Never blindly retry uncertain financial operations.
7. Keep MOD-04 investigation/status separate from MOD-05 execution; use MOD-02/03/06 context without granting authority.
8. Implement only approved recovery allowlist and separately authorized compensation; escalate unresolved cases.
9. Verify P0 acceptance criteria with deterministic tests and controlled failure fixtures. Integrate MOD-07/08/09 shared capabilities instead of duplicating them.
10. Keep zero-cost constraint and avoid unnecessary frameworks or infrastructure. Document deviations and request owner approval for new product behavior.

## 14. Pending Business and Technical Decisions

### 14.1 Confirmed owner decisions

| Decision | Approved outcome |
|---|---|
| Refund policy | Defer to business-rule design; block refunds until applicable policy exists |
| Multi-course refunds | Individual course and whole-order support |
| Refund access | Defer access timing and progress retention until policy defined |
| Pre-checkout price change | Fresh approval |
| Reconciliation | Narrow verified enrollment recovery allowed |
| Compensation | Explicit authorization required |
| Periodic jobs | P1 deterministic reconciliation subject to design |
| Post-initiation price | Honor valid initiated terms |
| Multi-course validation | Complete selection before payment; recover missing entitlements afterward |
| Partial amounts | Policy-required deductions P0; advanced discretionary workflows P1 |
| Cart cleanup | Purchased items only, idempotent and concurrency-safe |
| Distinct duplicate payments | Record, verify, prevent duplicate entitlement and investigate; no automatic refund |
| AI independence | Initiated financial processing survives AI outage or conversation deletion |
| Shared commerce | Same authoritative conventional and AI business services |

### 14.2 Business implementation gates

Actual refund windows, eligibility restrictions, usage rules, reasons, deductions, policy version applicability, exceptions and operator permissions; access suspension/revocation timing and learning progress retention; checkout validity/expiration and cancellation rules; explicit reconciliation allowlist, risk classification and approval requirements; exceptional compensation policy. No general scope approval authorizes unspecified exceptions. Refund execution remains blocked until applicable policy and consequences are defined.

### 14.3 Technical decisions deferred

Existing dynamic pricing/snapshot/cart/order/payment/refund implementation verification; provider API and event support, signature and idempotency mechanisms; exact state models, schemas, API/tool contracts and inter-service authentication; approval validity and binding mechanism; monetary allocation and rounding details; concurrency/atomicity strategy; event persistence, retry/backoff and reconciliation job infrastructure; framework allocation; structured UI contracts; trace redaction, retention and evaluation thresholds; local resource needs, free quotas and deployment. No codebase audit or architecture finalization has occurred.

## 15. Change History

| Version | Date | Status | Description |
|---|---|---|---|
| 1.0 | 16 December 2026 | Approved functional scope | Consolidated MOD-05 proposal, seven selected business decisions and seven additional functional clarifications. Implementation unverified; financial policy gates remain open. |

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-01, P2-02, P2-03, P2-04, P2-08 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `BR-TA-021`, `FR-TA-026`. Preserve verified conventional flows and financial history. Keep wallet and subscriptions conventional-only. Test mode remains mandatory for project financial operations.
- `FR-TA-004`–`FR-TA-013`, `FR-TA-024`, `BR-TA-006`–`BR-TA-010`. Use backend-published prices and record course, exact line amounts, currency and actual paid allocations. Reuse dynamic pricing only once independently verified and authorized. Reapprove material changes before initiation and honor valid initiated terms. The pilot targets 15 minutes from approval to initiation and 30 minutes from initiation for the checkout session, both subject to provider capability verification. Stop issuing or reusing expired checkout access. Verify provider state and reconcile late or uncertain outcomes before a new effect or any reversal claim.
- `FR-TA-007`, `FR-TA-021`–`FR-TA-024`, `BR-TA-014`–`BR-TA-017`. Allow approved test checkout and narrowly scoped enrollment repair. Assisted repair may add only missing entitlements for exact verified paid lines, after ownership, access, refund and duplicate-state checks and explicit affected-student confirmation. Escalate mismatches, unknown outcomes and exceptions. Compensation requires separate action-specific authorization and applicable policy.
- `FR-TA-014`–`FR-TA-017`, `BR-TA-008`, `BR-TA-011`–`BR-TA-015`. For synthetic test-mode demonstration orders only, the policy version accepted at purchase allows refunds through 168 elapsed hours from verified capture, independent of consumption. Allow each eligible course or the whole order when all remaining paid lines qualify. Use exact minor units, actual paid allocation less successful and pending refunds, zero pilot policy deductions and explicit affected-student confirmation with deterministic validation. Escalate distinct duplicates, uncertain payments, exceptions and compensation. Production commercial policy requires separate approval. Refund execution still depends on verified provider support and applicable engineering checks.
- `FR-TA-017`, `BR-TA-012`. Keep existing eligible access pending refund. Revoke access granted by the refunded purchase on verified completion while preserving independent access and minimal authorized learning history under MOD-03/10/11.
