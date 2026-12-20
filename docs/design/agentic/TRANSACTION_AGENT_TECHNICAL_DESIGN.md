# From recommendation to verified course access

Phase 4C proposal · MOD-05 FR-TA-001–FR-TA-032, P2-01–04 and P2-08. Synthetic orders and Razorpay **test mode only**. Wallet and subscriptions stay conventional. Keep the [migration gates](../foundation/EXISTING_APPLICATION_MIGRATION_DESIGN.md) before cutover. [CourseService](../../../nest-server/src/course/course.service.ts#L519-L550) currently accepts callback courses. [The React callback](../../../src/services/operations/studentFeaturesAPI.js#L245-L261) clears the whole cart. Neither is a target authority.

## Nest commerce module

Under `nest-server/src/commerce/` share these ports across both channels. Actor, deadline and key come from verified request context. Browser reads `GET /api/v1/commerce/orders/:o` and `GET /api/v1/cart` return [registry projections](SPECIALIST_AND_TOOL_CONTRACTS.md). Controller DTOs reject unknown fields and unsafe integers.

```ts
type Line = {lineRef:Ref, courseId:Ref, courseVersion:number, priceRev:number,
  amountMinor:number, currency:"INR", entryRef?:Ref, entryVersion?:number}
type Selection = {lineRef:Ref, whole?:never}|{whole:true, lineRef?:never}
interface Commerce {
  edit(ctx:Actor, input:CartChange):Promise<CartView>
  quote(ctx:Actor, input:SelectionRequest):Promise<Offer>
  prepareRefund(ctx:Actor, order:Ref, version:number, pick:Selection):Promise<Offer>
  initiate(claim:ConsumedAction):Promise<OperationStatus>
  observe(event:VerifiedNotice):Promise<ReconcileRef>
  reconcile(job:FencedClaim):Promise<OrderView>
  repair(claim:ConsumedAction):Promise<OrderView>
}
```

- Resolve a ranked reference, direct course, selected list, whole cart, subset or proposed unowned roadmap lines to an explicit set. Never treat a prerequisite or recommendation as a purchase. Use a student-owned versioned cart with unique immutable entry refs per addition. Require entryRef and entryVersion together on selected cart lines. `op=add|remove|replace|clear` requires explicit intent and exact IDs. For conditional edits resolve current prices, clarify ties, compare expected version, and refresh both views. Preserve distinct re-additions. No automatic cart import from browser state.
- Reject empty, duplicate, unavailable, owned, unauthorized, currency-mixed, unavailable-price or overlapping pending selections as a unit. Ask for a new selection. Enforce strict budget on the complete payable sum. Prefer a single order and checkout. Never silently split. Preserve the exact selected snapshot through [approval](HUMAN_APPROVAL_AND_RECOVERY_DESIGN.md).
- Nest reads current published price in integer paise, validates supported positive total, records price source, revision, expiry, accepted policy, constraints and exact line amounts. Discovery is indicative. Use dynamic pricing only after independent verification and approval of that source. Reject browser discounts. No invented discount formula. Require exact line sum, no residual rounding. If a future authorized order discount lacks deterministic line allocation, block it. After matching full capture freeze the actual paid amount per line equal to its accepted charge. Partial or unexplained capture goes to review.

## Mongo records and atomicity

Each collection has unique opaque ID, monotonically increasing version, timestamps and restricted scope. `U` means unique index. Provider keys below always include account and test environment.

| Record | Stored facts and additional indexes |
| --- | --- |
| Cart / Reservation | owner, entries and version U(owner). Separate active course reservation U(owner,courseId) while active, linked order and effect. Keep through uncertainty. Release only on confirmed non-settlement or once the effective grant protects against duplicate purchase. |
| Quote / Order | immutable quoteRef, lines, budget, total, policyRev, price validity. Order links the unique actor/operation/key and digest from Command and stores owner, actionRef, quoteRef, providerOrder?, initiatedAt?, checkoutUntil?, payment, fulfillment, allocation[] and flags. U(actionRef), partial U(providerOrder), index owner + createdAt. |
| Payment / Inbox | providerPayment, providerOrder, amount, currency, status, verifiedCapturedAt?, verificationRef, matchedOrder?, discrepancy. U(providerPayment), index order. Inbox U(providerEventId), payload digest, verified type, receivedAt, objectRef and processing stage. |
| Allocation / Refund | order, payment, line, paid, held, returned in minor units, version U(payment,line). Refund stores operationRef, selection, allocation deltas, policy, status, providerRefund?, evidence. U(operationRef), partial U(providerRefund), index payment + status. |
| Grant / learning projection | owner, course, basis, lineRef, active, epoch U(owner,course,basis,lineRef). Canonical enrollment U(owner,course), progress U(owner,course) after parity. Effective access is union of valid grounds. |
| Command / action / work / audit | shared [binding](HUMAN_APPROVAL_AND_RECOVERY_DESIGN.md). Durable work U(effectRef,stage), dueAt, leaseUntil, fence, attempt, dispatchState. Index state + dueAt. Audit U(aggregate,seq), reason, actor, versions, provider reference, transition, correlation and observed time. |

Require verified Mongo transaction support and indexes before enabling effects. In short transactions use write fences on shared eligibility, price, cart and allocation versions so concurrent edits cannot commit on stale reads. Compare expected revision, allowed prior state and command digest, require exact match count. Persist action consumption, order intent, reservations, audit and work atomically. Never hold a transaction over HTTP. Read by stable key after ambiguous commit. Distinct keys for overlapping purchases still hit the reservation. Retain command evidence across retries and restore.

## State and reconciliation rules

| Axis | Allowed progress and exceptions |
| --- | --- |
| Order | quoted → awaiting decision → approved → initiating → initiated. Reject, expire or withdraw before dispatch. Recheck all terms at initiation. Fence the initiation intent and freeze terms at the serialized send boundary. If sending is delayed, repeat validation before dispatch. Provider acceptance must match intent. Ambiguity enters unknown. |
| Payment | pending → authorized → captured, or pending directly to captured on verified evidence. Failed attempt may coexist with a later distinct payment. Unconfirmed dispatch, late capture, mismatch or conflicting proof → review. Only verified resolution can clear review. Never regress captured on stale events. |
| Fulfillment | blocked → due on verified matched capture → partial or complete after readback. Partial → complete after permitted recovery. Track refunds independently of historical fulfillment. |
| Refund | requested → validated → awaiting decision → reserved → submitted → processing → verified completed or verified failed. Reject or expire before reservation. Unknown holds funds until reconciliation. Accept a verified terminal observation even if intermediate notices were missed. |

At initiation require unused timely approval, unchanged resources, policy and totals. Use one test order and store provider binding before issuing access. Pilot checkout validity 30 minutes from initiation, contingent on provider verification alongside the 15-minute initiation target. Only owned `POST /api/v1/commerce/orders/:o/checkout` with command key may retrieve a still-valid bound session from Nest. No provider secrets. Browser close or expiry stops new access and prompts lookup. Do not claim remote cancellation or start a replacement while the provider could still settle. Honor valid initiated terms despite later catalogue changes.

1. `POST /api/v1/commerce/orders/:o/confirmation` accepts only provider order, payment and signature from the owned session. Verify [checkout signature](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) with server-stored provider order, isolated test credentials and approved SDK. Never trust callback lines. Return pending reconciliation.
2. Dedicated `POST /api/v1/commerce/razorpay/events` has bounded raw body and provider authentication. Verify [raw-body signature and event ID](https://razorpay.com/docs/webhooks/validate-test/) before parsing. Support controlled prior key for legitimate retries. Reject invalid signatures without state change. Validate event type, mode, object bindings and digest. Atomically insert inbox and work before 2xx. Same ID and digest acknowledges existing work. Conflicting content quarantined. Different IDs for the same effect still meet object uniqueness.
3. Fetch provider state through the Nest adapter. Match test account, order, owner via stored binding, payment ID, full exact amount, currency, captured state and reliable capture time. Authorization alone never grants access. Block automated fulfillment or refund on incomplete evidence. Record every distinct capture. A second successful payment for the intent raises a discrepancy with both records, one entitlement and no automatic refund.
4. Create expected grants, enrollment references and missing progress idempotently. Preserve existing progress. Read back all lines, effective access and duplicate checks. Show partial if any missing. After verified payment remove only unchanged matching purchased cart entry refs and entry versions. Retry cleanup independently and deduplicate confirmation mail after verified fulfillment by order, notification kind and revision. Never recharge. On verified missing enrollment beyond initial fulfillment require affected student approval of the exact gap and recheck ownership, funding, other access, duplicates and refunds. Stop on ambiguity.
5. Work survives chat, AI or process exit. Trigger on verification, timeout, restart, explicit status recovery or due work. Claim by CAS with bounded lease and incremented fence. Commit send marker before outbound effect. Expired marker means lookup only. Renew and check fence on result commit. Proposed bounded reads after 2, 10 and 60 seconds then visible manual investigation, retaining obligations. Resend only with definitive non-delivery, proven provider idempotency and current authorization. P1 periodic full scans remain separate. No local rollback of provider effects. Prefer forward repair. Any compensation needs separate approved policy and action-specific authorization.

## Conditional write example

```text
reserveRefund(approval, expectedOrderVersion, deltas):
  begin transaction and resolve existing command under current owner
  revalidate exact eligible set, accepted policy, capture age and current authority
  require CAS(order, version=expectedOrderVersion, noDispute=true, increment version)
  for delta in deltas sorted by lineRef:
    require delta.amount > 0 and matching historical currency and payment
    require CAS(allocation, version=delta.version, held=0,
                paid-returned=delta.amount, increment held and version)
  consume exact unused approval and insert one refund, work and audit
  commit all or abort all, query by command key if commit is uncertain
```

Apply these reservations inside the shared consume transaction. On settlement CAS the refund from a nonterminal state using its provider binding. Move each exact hold once in the same commit as revocation and audit. Refuse a late failure that conflicts with verified success and investigate. Check `0 ≤ held + returned ≤ paid` per line and total paid equals matched capture. Provider lookup is outside the transaction.

## Refund arithmetic

Only synthetic test orders under the purchase-accepted policy. At validation and execution require verified capture and `0 ≤ now − capture ≤ 168 elapsed hours`. No consumption restriction or pilot deduction. Block missing timestamps, mismatches, distinct duplicates and uncertainty. One course or all remaining paid lines if all qualify. Reject overlapping pending requests. For every selected line compute `available = paid − returned − held`, require positive and sum within verified unrefunded payment. Reserve all in one conditional transaction on matching allocation versions, action and order. Do not silently shrink an approved refund.

Example paid 70000 and 30000 paise. Returning the first reserves 70000. A concurrent whole request cannot include it. After verified completion the remaining whole is 30000. Failed verified submission releases only its hold. Unknown retains the hold and eligible access. No discretionary partial amount. Verify provider refund identity, original payment, exact amount and terminal result. Move held to returned once, invalidate that purchase ground and advance access epoch atomically with completion evidence. Deny revoked reads immediately, preserve independent grants and minimal authorized progress and score history. Retry downstream cleanup separately. Require verified provider support for partial refunds, timing, lookup and terminal semantics before enabling.

## Six sequence fixtures

### Successful purchase
```mermaid
sequenceDiagram
  Student->>Nest: Approve exact selection
  Nest->>Provider: Create bound test order
  Provider-->>Student: Hosted checkout through bound session
  Student->>Nest: Callback evidence
  Nest->>Provider: Fetch capture
  Provider-->>Nest: Exact captured amount
  Nest->>Nest: Grant and verify every line
  Nest-->>Student: Verified complete
```

### Changed price
```mermaid
sequenceDiagram
  Student->>Nest: Approve 999 INR
  Nest->>Nest: Initiation check finds 1199
  Nest-->>Student: Invalidate and disclose change
  Student->>Nest: Accept new eligible terms
  Nest->>Provider: Initiate at 1199 after recheck
```

### Uncertain outcome
```mermaid
sequenceDiagram
  Nest->>Provider: Send bound request
  Provider--xNest: Response lost
  Nest-->>Student: Pending verification
  Worker->>Provider: Lookup by stable binding
  Worker->>Nest: Record proof or keep unresolved
```

### Duplicate webhook
```mermaid
sequenceDiagram
  Provider->>Nest: Signed event
  Nest->>Store: Commit inbox and work
  Provider->>Nest: Same verified event
  Nest->>Store: Match ID and digest
  Nest-->>Provider: Acknowledge once durable
```

### Missing enrollment
```mermaid
sequenceDiagram
  Worker->>Nest: Two of three paid grants found
  Nest-->>Student: Partial and exact repair terms
  Student->>Nest: Confirm missing line
  Nest->>Nest: Recheck and add only missing grant
  Nest-->>Student: Report readback
```

### Refund completion
```mermaid
sequenceDiagram
  Student->>Nest: Approve eligible lines
  Nest->>Nest: Reserve actual allocation
  Nest->>Provider: Submit test refund
  Provider-->>Nest: Processing
  Nest->>Provider: Verify terminal result
  Provider-->>Nest: Matched completion
  Nest->>Nest: Settle hold and revoke purchase ground
  Nest-->>Student: Actual access and refund status
```
