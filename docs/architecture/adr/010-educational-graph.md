# ADR-010 — Ground learning paths in reviewed educational dependencies

**Status** — Accepted with amendments · 2026-12-20 · Verification pending

**Relevant requirements** — P2-07, P2-10, `FR-CD-006`–`FR-CD-012`, `FR-AT-008`, `FR-KI-010`, `FR-EO-006`, `NFR-011`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

Similarity alone cannot justify a prerequisite. MOD-11 sources may change independently of saved plans. Neo4j and Cypher are learning targets, and ADR-006 requires a measured resource fit.

## Decision

Make integrated Neo4j Community and Cypher the primary implementation and learning target. MOD-02 alone publishes a canonical versioned graph of reviewed assertions. Derive both engines from that revision without independent writers. Run Neo4j on demand with FastAPI. Keep indexed SQLite adjacency with bounded Python traversal for low-resource execution. Continuous co-residency with the full stack is unnecessary. Validate mandatory closure and order before calling a roadmap feasible. Keep learner state outside shared graph data.

## Alternatives

Interactive Neo4j gives expressive path queries at JVM and operations cost. Recursive SQL on an AI-owned server becomes attractive if that server is justified elsewhere. Text-only search remains a fallback for ordinary discovery.

## Trade-offs and consequences

The lean option needs explicit path validation and cycle tests. A derived projection must not become a second writable graph. Truncated or contradictory paths can yield only qualified advice. No prerequisite creates an enrollment restriction.

## Verification needs

Require a FastAPI → Neo4j Cypher → graph evidence → grounded response demonstration on real reviewed prerequisite paths. Prove a multi-hop contribution missing from ordinary retrieval, withdraw one supporting source, preserve independent evidence and repeat. Compare Cypher and adjacency correctness, visibility, revocation, retrieval quality, update latency, CPU, memory and maintenance. Adjacency alone cannot satisfy this demonstration.

[Design and comparison](../ai/GRAPHRAG_AND_RETRIEVAL_ARCHITECTURE.md) · [Decision matrix](../ai/TECHNOLOGY_DECISION_MATRIX.md)
