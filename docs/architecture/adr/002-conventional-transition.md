# ADR-002 — Transfer one verified capability at a time

**Status** — Accepted · 2026-12-20 · Approved by owner

**Owner condition** — Retain required Express functionality until the corresponding NestJS capabilities are verified and migration is safe.

## Context

[1A-05](../../audit/01_CORE_APPLICATION_AUDIT.md) documents a POST versus DELETE mismatch. The [business audit](../../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md) found differing pricing behavior. A global URL change could alter both access and outcomes.

**Relevant requirements** — P2-01, `BR-UA-001`, `FR-FE-001`, `FR-TA-026`, `BR-TA-021`, `NFR-009`. See [approved dispositions](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) and [module links](../ARCHITECTURAL_DRIVERS.md#requirements-that-determine-boundaries).

## Alternatives

A single cutover is shorter but assumes parity. Permanent dual routing retains both implementations and risks inconsistent mutations. A full rewrite forfeits reusable behavior.

## Accepted decision

Inventory actual routes, clients, data relationships, outstanding effects and actors. Compare isolated copies. Move coherent capabilities to Nest only after behavioral and record parity or an explicit owner exception. Maintain one active writer for each coupled responsibility.

## Trade-offs and consequences

Temporary compatibility mapping takes time. Keep wallet and subscriptions conventional-only. Never route AI to legacy writes. Rollback must reconcile effects and fence obsolete writers before reopening traffic. Preserve unresolved orders with their accountable owner.

## Verification needs

Compare guest, student A/B, instructor and assigned operator behavior, negative permissions, HTTP and body errors, media, account links, enrollment and financial history. Rehearse interrupted cutover and rollback without dual writes or lost records.

[Back to owner review](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)
