# ADR-001 — Keep two modular backends

**Status** — Proposed · 2026-12-20 · Owner approval pending

## Context

The [core audit](../../audit/01_CORE_APPLICATION_AUDIT.md) found Nest feature modules and overlapping Express routes. A separate Python capability fits the learning direction. The host and one developer have limited capacity.

**Relevant requirements** — P2-01, P2-12, `FR-UA-001`, `FR-UA-004`, `FR-KI-015`, `NFR-008`, `NFR-018`, `NFR-022`. See [approved dispositions](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) and [module links](../ARCHITECTURAL_DRIVERS.md#requirements-that-determine-boundaries).

## Alternatives

One Nest process simplifies calls but revisits the Python direction. Domain microservices scale separately but distribute recovery. An independently deployed batch worker improves isolation at extra operating cost.

## Recommended decision

Retain the React shell. Use one modular Nest application for business and one private FastAPI application for AI. Keep specialists and batch capabilities as modules of the AI release.

## Trade-offs and consequences

AI can restart separately. Two runtimes still compete for RAM and require service authentication. Keep business recovery independent. Revisit worker isolation if processing cannot be contained or repeatedly disrupts interactive use.

## Verification needs

Measure startup, peak working set, mixed-load latency and maintenance effort. Stop AI during an active order and verify conventional access, recovery and status. Prove file containment before ingesting untrusted input.

[Back to owner review](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)
