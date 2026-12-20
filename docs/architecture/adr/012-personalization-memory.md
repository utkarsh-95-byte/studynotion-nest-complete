# ADR-012 — Mediate Mem0 through explicit user and lifecycle controls

**Status** — Proposed · 2026-12-20 · Owner approval pending

**Relevant requirements** — P2-09, P2-12, `FR-MP-001`–`FR-MP-005`, `FR-MP-010`–`FR-MP-014`, `FR-AS-013`, `NFR-012`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

A student can prefer visual examples without consenting to store all conversations. Disabling personalization must leave authorized learning, orders, cases and session history usable under ADR-005.

## Proposed decision

Place one Mem0 OSS integration behind MOD-06 policy in FastAPI. Nest owns consent. Default persistent use off, guests session-only. Configure explicit local embeddings and private isolated persistence. Admit only permitted self-owned facts with clear intent and provenance. Prevent stale retrieval, writes and replay at the moment of exclusion.

## Alternatives

Structured preferences give an exact baseline. A custom vector memory or agent-framework memory duplicates lifecycle responsibilities. A permanent replacement would require owner review of `FR-MP-002`.

## Trade-offs and consequences

Semantic matching helps paraphrased requests. Inference, history, concurrent edits and provider defaults require controls outside the library. Keep enablement, disabling, clearing and forgetting distinct. Use minimal deletion markers and report physical cleanup separately.

## Verification needs

Demonstrate real scoped add, search, retrieve, update and delete across sessions with two users. Test conflicting edits, source deletion, disable mid-run, backup restoration, implicit network calls and both precision measures. Withhold the feature if scope or purge cannot be demonstrated.

[Design and comparison](../ai/MEMORY_AND_TUTOR_ARCHITECTURE.md) · [Owner review](../ai/TECHNOLOGY_DECISION_MATRIX.md)
