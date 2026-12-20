# ADR-009 — Fuse permitted lexical and dense evidence before reranking

**Status** — Accepted with amendments · 2026-12-20 · Verification pending

**Relevant requirements** — P2-02, P2-07, P2-08, `FR-CD-002`, `FR-CD-013`, `FR-KI-008`, `FR-KI-009`, `FR-EO-005`, `NFR-011`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

Course titles and exact framework names benefit from keyword matches. Concept questions often use different words from the instructor. Access, publication and strict constraints must survive both paths.

## Decision

Use scoped SQLite FTS5 BM25 and Qdrant local dense search. Begin with local BGE-small-en-v1.5 for English. Fuse stable ranked identities through RRF and keep the simple second pass as baseline. Compare a local MiniLM cross-encoder against an explicit feature-based second pass. Enable the cross-encoder only for query classes where measured relevance gains justify p95 latency and peak memory.

Assign each persistent local path to one process. Queue access and serialize writes. Require a tested server migration and rollback for independent processes or contention beyond the local budget. Pin the query encoder to the active index generation. Compare Gemini Embeddings against BGE on identical permitted cases for quality, latency, API quotas, privacy and local resource use under ADR-014. Recheck Nest facts before use and release.

## Alternatives

Use exact dense scans for reference, MiniLM or multilingual E5 for alternative encoders, and compare Qdrant server or pgvector if filtering or concurrency requires them. Single-channel retrieval is a labeled degraded mode and experimental control.

## Trade-offs and consequences

Two rankings need coherent generation management and deduplication. RRF loses score margins. The reranker can consume the latency and RAM budget. An encoder change requires compatible reindexing. No fallback may widen scope.

## Verification needs

Compare sparse, dense, fused and reranked results on identical fixtures. Verify filters before scoring, hidden metadata isolation, aliases, exact IDs, multilingual terms, revoked evidence and cold restart. Measure Recall@5, Recall@10, nDCG@10, combined p95 and peak memory before selecting a ranking configuration.

[Design and comparison](../ai/GRAPHRAG_AND_RETRIEVAL_ARCHITECTURE.md) · [Decision matrix](../ai/TECHNOLOGY_DECISION_MATRIX.md)
