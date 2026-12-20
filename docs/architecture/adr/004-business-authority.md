# ADR-004 — Keep policy, approval and recovery together

**Status** — Proposed · 2026-12-20 · Owner approval pending

## Context

[1B-01 and 1B-02](../../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md) found no reliable binding of accepted terms to all fulfillment effects. Chat and provider lifetimes differ. Nest authority is already required. The design choice is placement of coordination.

**Relevant requirements** — P2-02, P2-03, P2-04, P2-05, P2-06, P2-08, `FR-CS-011`, `FR-TA-007`, `FR-TA-018`, `FR-TA-021`, `FR-TA-025`, `FR-AS-016`, `NFR-010`. See [approved dispositions](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) and [module links](../ARCHITECTURAL_DRIVERS.md#requirements-that-determine-boundaries).

## Alternatives

Separate assisted and conventional coordinators would duplicate recovery logic. An independent transaction coordinator could isolate load but adds a new failure boundary between terms and access.

## Recommended decision

Share one deterministic Nest authority for actor and resource policy, approved effects, durable business evidence and recovery. Accept human decisions directly. AI can plan and request scoped operations. Enforce the [approved action limits](../SERVICE_BOUNDARIES_AND_DATA_OWNERSHIP.md#human-decisions-and-financial-safety).

## Trade-offs and consequences

More state and negative testing are necessary before automation. Unknown status remains visible. Protect pending obligations across expiry and outages. No agent writes to business databases, standing approval or automatic compensation.

## Verification needs

Use synthetic cases for changed prices, unauthorized tool substitution, replay, late capture, duplicate payment, partial enrollment, exact repair, refund boundaries and independent grants. Verify checkout windows and provider evidence in separately authorized test-mode work only after credential safety.

[Back to owner review](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)
