# ADR-007 — Use one bounded Agno workflow

**Status** — Proposed · 2026-12-20 · Owner approval pending

**Relevant requirements** — P2-03, P2-06, `FR-UA-003`, `FR-UA-004`, `FR-UA-008`, `FR-UA-009`, `FR-AS-014`, `FR-AS-015`, `NFR-004`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

ADR-001 and ADR-003 give one private FastAPI runtime and scoped REST through Nest. A question about a missing enrollment may need diagnosis, clarification and a handoff. Only an eligible request can enter the repair flow.

## Proposed decision

Use an Agno Workflow to coordinate scoped discovery, tutor, support and transaction specialists. Permit planning and replanning inside an explicit action set. Code enforces dependencies, bounds and stop conditions. Park clarification and approval waits. Receive decisions directly in Nest under ADR-004. Keep local module calls and scoped REST. Defer MCP and A2A.

## Alternatives

LangGraph offers explicit checkpoint and interrupt semantics. Google ADK provides session-aware workflows. Plain Python works well for fixed steps. Use those steps inside the chosen workflow and avoid a second orchestrator.

## Trade-offs and consequences

Delegation adds calls and data exposure. Simple actions should skip model planning. Reject inherited permissions, automatic tool execution outside policy, unbounded teams and duplicate stores. Revisit interoperability only for an independent consumer with demonstrated benefit.

## Verification needs

Prove one dynamic route change and a short deterministic path. Interrupt, restart and race two resumes. Test unsupported handoffs, quota exhaustion, cancellation and trace redaction. Prefer LangGraph if safe durable resumption would otherwise require a second engine.

[Design and comparison](../ai/AGENT_ORCHESTRATION_OPTIONS.md) · [Owner review](../ai/TECHNOLOGY_DECISION_MATRIX.md)
