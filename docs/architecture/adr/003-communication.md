# ADR-003 — Use a single browser boundary and scoped internal calls

**Status** — Accepted · 2026-12-20 · Approved by owner

**Owner condition** — Use scoped REST by default for internal integration. Phase 3B may propose MCP or A2A where demonstrated benefits justify the added complexity.

## Context

One assistant spans panel, workspace and player. [R-07 and R-08](../../audit/REUSABLE_CAPABILITIES.md) supply presentation and human chat patterns. Streaming and current authorization need separate proof.

**Relevant requirements** — P2-03, P2-07, `FR-UA-007`, `FR-AS-014`, `FR-FE-005`, `FR-FE-006`, `NFR-003`, `NFR-007`. See [approved dispositions](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) and [module links](../ARCHITECTURAL_DRIVERS.md#requirements-that-determine-boundaries).

## Alternatives

Direct browser-to-AI streaming removes a hop and adds public identity handling. Universal GraphQL or MCP adds contracts that do not remove policy checks. An event bus adds delivery operations to simple reads.

## Accepted decision

Route public application traffic through Nest. Prefer REST for bounded cross-process operations, local interfaces inside each application, safe one-way incremental output and separate controls. Use durable owner-managed jobs and notifications for delayed work.

## Trade-offs and consequences

Nest bears stream and backpressure cost. Keep AI admission separate from domain request capacity. Avoid recursive orchestration and long-held locks. Existing GraphQL needs resolver protection. Exact transport and tool formats remain open.

## Verification needs

Time first safe output through the relay. Test buffering, slow consumers, service identity loss, out-of-order updates, cancelled tasks and reconnect after an effect. Saturate AI and check ordinary requests and callbacks still progress.

[Back to owner review](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)
