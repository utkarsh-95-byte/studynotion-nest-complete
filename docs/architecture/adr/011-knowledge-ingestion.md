# ADR-011 — Activate coherent, reviewed knowledge generations

**Status** — Proposed · 2026-12-20 · Owner approval pending

**Relevant requirements** — P2-07, P2-08, P2-12, `FR-KI-002`–`FR-KI-021`, `NFR-KI-003`–`NFR-KI-010`, `FR-AT-019`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

A conventional lesson URL cannot establish permission for transcription or AI publication. Long processing can finish after withdrawal, replacement or cancellation. ADR-005 requires current rights at every use.

## Proposed decision

Use synchronous rights checks and durable intake, bounded asynchronous processing in the FastAPI release and scheduled rebuilds. Prefer protected local fixtures, contained digital document parsers, FFmpeg and whisper.cpp. Preserve source, generation and anchor lineage. Nest authorizes reviewed activation and denies affected uses immediately on revocation.

## Alternatives

Synchronous processing couples uploads to ASR latency. Batch-only processing delays freshness. Compare faster-whisper CPU INT8 and qualified public remote ASR if local speed or accuracy fails. Consider independent worker isolation only with evidence under ADR-001.

## Trade-offs and consequences

Jobs and staged copies use disk and complicate restart. Earlier versions remain available only while current and safe. Manual transcripts support fallback without proving automatic ASR. Uncontained inputs and unverifiable delivery remain blocked.

## Verification needs

Verify rights, isolated parsing, timestamp and page support, word error rate, real-time factor, three chunking strategies, stage retries, cancelled and stale jobs, withdrawal during activation and old-link denial. Demonstrate deletion-safe restore and backpressure on the reference host.

[Design and comparison](../ai/KNOWLEDGE_INGESTION_ARCHITECTURE.md) · [Owner review](../ai/TECHNOLOGY_DECISION_MATRIX.md)
