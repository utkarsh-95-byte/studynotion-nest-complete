# ADR-008 — Persist minimal AI state and work locally

**Status** — Proposed · 2026-12-20 · Owner approval pending

**Relevant requirements** — P2-08, P2-09, P2-12, `FR-UA-002`, `FR-UA-011`, `FR-KI-015`, `FR-KI-016`, `NFR-008`, `NFR-021`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

Under ADR-004 and ADR-005, a run may outlive a stream but cannot substitute for the order, case, learning or consent record. A process loss must not erase an admitted job or revive withdrawn data.

## Proposed decision

Use persistent private SQLite storage for a single-host AI profile. Separate conversation history, safe versioned checkpoints, work claims and minimal exclusion evidence. Keep writes short, checkpoint verified boundaries and re-read current authority on recovery. Nest retains independent business records, financial recovery and permission decisions.

## Alternatives

In-memory state loses work. A separate AI PostgreSQL or isolated MongoDB database offers greater writer flexibility with more operational work. Redis would require proven durability, isolation and eviction behavior.

## Trade-offs and consequences

Embedded storage saves a daemon but has writer contention and local failure risk. Keep locks out of external waits. Restore behind a closed access boundary. No unfiltered framework snapshots or reusable user credentials.

## Verification needs

Test simultaneous cancel and resume, process loss after a claimed stage, restart after an unknown business result, incompatible checkpoints and a stale backup. Verify fresh exclusions before serving. Measure contention, cleanup, backup cost and recovery time. Reconsider server storage when measured concurrency or durability demands it.

[Design and comparison](../ai/AGENT_ORCHESTRATION_OPTIONS.md) · [Owner review](../ai/TECHNOLOGY_DECISION_MATRIX.md)
