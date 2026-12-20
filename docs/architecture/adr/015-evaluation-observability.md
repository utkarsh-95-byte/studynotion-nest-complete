# ADR-015 — Keep independent acceptance gates and traceable experiments

**Status** — Proposed · 2026-12-20 · Owner approval pending

**Relevant requirements** — P2-11, P2-12, `FR-EO-001`, `FR-EO-004`, `FR-EO-014`–`FR-EO-023`, `FR-AS-022`, `NFR-013`–`NFR-017`, `NFR-019`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

The 150-scenario planning allocation and independent acceptance minima serve different purposes. Neither a judge nor an average can demonstrate a safe purchase. Full local telemetry hosting puts pressure on the ADR-006 resource profile.

## Proposed decision

Use a versioned inventory with frozen suite membership, reviewed labels and separate denominators. Pair deterministic state and trajectory assertions with real applicable RAGAS and real Langfuse traces and scores. Qualify synthetic-only Hobby tracing before considering heavier hosting. Preserve Nest audit independently.

## Alternatives

OpenTelemetry can propagate context. A local harness and logs cover arithmetic and diagnostics only. Self-host Langfuse if suitable zero-cost resources and operation can be demonstrated.

## Trade-offs and consequences

Trace delivery, redaction, provider deletion, quota and human review require explicit checks. A limited access window cannot prove deletion. Keep integration evidence open when missing. One observed critical violation blocks acceptance regardless of averages.

## Verification needs

Exercise real integrations, held-out comparisons, reference omissions, telemetry loss and forced detector misses. Reproduce scores and denominators. Prove representative integrated scenarios as well as isolated profiles. Measure resource peaks, latency and operating effort.

[Design and comparison](../ai/EVALUATION_AND_OBSERVABILITY.md) · [Owner review](../ai/TECHNOLOGY_DECISION_MATRIX.md)
