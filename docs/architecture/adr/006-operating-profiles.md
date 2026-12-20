# ADR-006 — Schedule bounded workloads and separate evidence

**Status** — Accepted · 2026-12-20 · Approved by owner

**Owner condition** — Scheduled workload profiles supplement representative integrated acceptance tests. Those tests remain required.

## Context

The [feasibility review](../../requirements/reconciliation/REQUIREMENTS_RECONCILIATION.md#scope-and-feasibility) identifies a limited machine, conditional providers and independent acceptance obligations. No workload benchmark establishes concurrent fit.

**Relevant requirements** — P2-11, P2-12, `FR-EO-017`, `FR-AS-022`, `FR-AS-023`, `FR-KI-021`, `NFR-006`, `NFR-008`, `NFR-013`, `NFR-014`, `NFR-020`–`NFR-022`. See [approved dispositions](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) and [module links](../ARCHITECTURAL_DRIVERS.md#requirements-that-determine-boundaries).

## Alternatives

An always-on local deployment simplifies combined testing but risks resource exhaustion. Hosted-first requires verified free capacity and data handling. Mock-only demonstrations leave real integration unproven.

## Accepted decision

Use [scheduled profiles](../HIGH_LEVEL_ARCHITECTURE.md#local-feasibility-and-deployment) and one heavy workload at a time. Maintain a shared versioned inventory with independent suite evidence. Admit only qualified zero-cost processing. Keep cloud deployment conditional.

## Trade-offs and consequences

One developer can isolate expensive work but must repeat representative combined scenarios. Report unavailable integrations and dropped telemetry. No aggregate can override a critical failure. Never spend to hide a blocked requirement.

## Verification needs

Measure cold and warm behavior, resource peaks, mixed load, ingestion backlog, provider limits, telemetry overhead, restore and maintenance. Demonstrate quota refusal and safe fallback. Verify separate denominators, held-out coverage, missing cases and real integration evidence.

[Back to owner review](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)
