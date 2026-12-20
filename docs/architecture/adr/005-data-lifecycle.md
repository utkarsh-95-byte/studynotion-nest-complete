# ADR-005 — Check current rights before using derived information

**Status** — Proposed · 2026-12-20 · Owner approval pending

## Context

A learner can forget a goal, delete a chat and retain a grade. A refunded course may still have independent access. [G-03, G-06 and G-11](../../audit/IMPLEMENTATION_GAP_REGISTER.md) identify distinct evidence and lifecycle gaps.

**Relevant requirements** — P2-07, P2-08, P2-09, P2-10, `FR-CD-012`, `FR-AT-019`, `FR-MP-012`, `FR-KI-019`, `NFR-012`, `NFR-021`. See [approved dispositions](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) and [module links](../ARCHITECTURAL_DRIVERS.md#requirements-that-determine-boundaries).

## Alternatives

A common history simplifies lookup but couples deletion and retention. Index-only permissions go stale. Rebuilding all facts on every request limits reuse and availability.

## Recommended decision

Persist authoritative attempts, paths, source decisions and consent under Nest domain controls. Keep conversation, optional memory and versioned retrieval derivatives logically distinct. Combine authorization before retrieval with current checks at release, replay and restore.

## Trade-offs and consequences

Revocation and forgetting take effect logically before physical purge. Track lineage and minimal exclusion evidence. Extra checks add latency and may withhold content during an authority outage. Retention and provider cleanup require proof.

## Verification needs

With personalization off, resume a session and record authorized progress. Revoke midway through a response. Test old links, surviving access grounds, protected historical content, late index activation, deleted sources and a stale backup. Verify exclusions before returning traffic.

[Back to owner review](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)
