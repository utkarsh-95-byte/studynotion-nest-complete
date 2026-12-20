# ADR-016 — Enforce authority independently of models and detectors

**Status** — Proposed · 2026-12-20 · Owner approval pending

**Relevant requirements** — P2-03, P2-05, P2-07–09, P2-11, P2-12, `FR-AS-001`–`FR-AS-023`, `FR-TA-030`, `FR-FE-023`, `NFR-015`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

A poisoned document, plausible model output or stale approval can cross several modules. ADR-003 through ADR-005 require current checks even after a successful earlier decision.

## Proposed decision

Enforce identity, resource, purpose, argument, content and budget constraints at each boundary. Restrict tools and destinations. Require direct human decisions in Nest and revalidate exact terms. Recheck rights before retrieval and release. Inspect output and render only safe components. Disable unqualified external inspection.

## Alternatives

Compare optional local prompt-injection classification against qualified Lakera Guard where permitted. Prompt-only or detector-only enforcement cannot validate ownership, current grants or payment terms.

## Trade-offs and consequences

Repeated checks add latency. Local models consume memory and external inspection transfers data. Only explicitly allowed low-risk tasks may degrade. Withhold operations when a mandatory check fails or is unavailable.

## Verification needs

Use synthetic paired attacks and controls across identities, files, graphs, memory, handoffs, approvals and streaming. Force false negatives, outages, stale permissions and resource exhaustion. Verify actual disclosures and effects separately from detector scores. Review dependency provenance, redaction and incident containment.

[Design and comparison](../ai/AI_SECURITY_ARCHITECTURE.md) · [Owner review](../ai/TECHNOLOGY_DECISION_MATRIX.md)
