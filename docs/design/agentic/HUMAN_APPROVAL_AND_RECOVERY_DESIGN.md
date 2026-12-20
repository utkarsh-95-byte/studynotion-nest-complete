# A human decision with one bounded effect

Phase 4C proposal · FR-UA-008, FR-UA-009, FR-AS-016, FR-TA-007, FR-TA-018, FR-TA-024, FR-CS-011. Extend [v1 decisions](../foundation/SERVICE_INTEGRATION_CONTRACTS.md) in `nest-server/src/actions/`. Both assistant and conventional screens call the same domain services.

## Lifecycle

Nest builds immutable terms from live records. Allow only own student checkout, refund, exact missing purchase repair and verified own display-name edit. Compensation needs a distinct approved policy, actor, consequence and decision and stays disabled. Case filing uses recorded consent and cart edits use direct explicit intent. No approval can enable an unlisted operation.

```text
Action {actionRef, owner, taskRef?, kind, purpose, resources:[{ref,version}],
  termsRef, termsDigest, policyRev, authRequirement, expiresAt, version, status,
  decisionAt?, decidedBy?, consumedAt?, operationRef?, reasonCode?}
Terms {termsRef, kind, resourceLabels, changes, consequences, policyRev,
  financial?:{mode:test,lines,currency,totalMinor,budgetMinor?,orderRef?}}
```

Discriminate changes by kind, reject unknowns. Financial lines come from [commerce](TRANSACTION_AGENT_TECHNICAL_DESIGN.md), including historical and remaining allocations for refunds. Repair names missing lines only. Show before/after field for profile. Keep protected terms and append-only audit in Mongo under Nest controls. Unique actionRef, immutable termsRef, sparse unique operationRef, unique command by actor, route and key. Index status and expiry for recovery. No automatic TTL deletion of evidence. Use the 4A canonical digest and retain key version.

```mermaid
stateDiagram-v2
    [*] --> pending
    pending --> rejected
    pending --> expired
    pending --> approved
    approved --> expired
    approved --> processing
    processing --> unknown
    processing --> succeeded
    processing --> failed
    unknown --> processing: verified continuation
    unknown --> failed: confirmed failure
    unknown --> succeeded: verified outcome
```

Only pending or unused approved may expire or be invalidated (expired with reason stale, withdrawn or timeout). Aborting chat suppresses further proposals and withdraws undecided task offers under a Nest task fence. A committed decision can race cancellation. If it won, show independent domain status. Reject a pending offer through the reject decision. An explicit domain withdrawal before consumption fences dispatch. After consumption use domain reconciliation. No status rewrite on elapsed time alone after dispatch.

1. [SSE approval](../foundation/STREAMING_PROTOCOL_DESIGN.md) parks the **run** with its version. React reads `GET /api/v1/actions/:a` and `GET /api/v1/actions/:a/terms` (authorized domain projection, `Reply<Terms>`). Require matching termsRef, usable pending state and current versions. Display expiry, consequences, mode and explicit reject and approve controls without defaults. No action through chat text.
2. `POST /api/v1/actions/:a/decisions` with Idempotency-Key, CSRF and the **action** version. Propose recent conventional reauthentication within five minutes for sensitive approval, bound to actor, session, purpose and terms. Force fresh verification after risk change. No credentials in chat. Deny unavailable identity checks. Reject remains accessible to authenticated owner without heightened execution proof.
3. Proposed pending TTL ten minutes capped by policy validity. For checkout set approval-to-initiation deadline at approval +15 minutes subject to provider proof. For other grants use the earlier of pending expiry and approval +5 minutes, capped by policy. Use server time, expire at equality. These are separate from checkout access and refund eligibility.
4. Record time, actor tag, command, correlation, old/new version, binding digest, policy, re-verification result, rejection or expiry reason and operation link. Store no reusable proof in logs.

```json
{"version":7,"termsRef":"terms_0001","choice":"approve"}
```

```text
decide(actor, id, dto, key):
  authenticate, check owner, CSRF and request shape
  in local transaction, return authorized prior receipt on exact replay
  require pending, matching version and terms, unexpired
  if approve require current policy, live versions, eligibility and step-up
  CAS decision, increment version, persist key, audit and approved work together
consume(work):
  recheck revocation, session proof validity, policy, live resources and terms
  on drift expire unused approval and require a new offer
  atomically claim approved + unused + fresh with versioned domain reservation
  set consumedAt, processing and unique operationRef, append evidence
  run only that domain operation, reconcile uncertain delivery by operationRef
```

Use shared resource version fences on both transactions. If session or proof expires before use require fresh verification and reoffer. Replays after lost replies retrieve the original decision and decision version with current access, then GET current status. Conflicting key or losing CAS returns 409. A successful checkout action means initiation only. Inspect order separately.

## Resume

After either decision send `POST /api/v1/assistant/executions/:e/resume` with `{version,actionRef}` under new key and delegation. Nest and AI check link and [private action status](../foundation/SERVICE_INTEGRATION_CONTRACTS.md), including rejection or expiry. No private decision route. Pending or unavailable stays blocked. Report processing or unknown as such. Rejection ends that branch. Clarification requires `{version,answer}` against the requested slot with bounded text and refreshed refs. For interruption use `{version}` after reconciliation. [SQLite CAS](../foundation/AI_PERSISTENCE_AND_JOB_DESIGN.md) admits one resume, retaining counters, exclusions and cursor. Missing proof never restarts an effect. Domain status and recovery work without FastAPI.
