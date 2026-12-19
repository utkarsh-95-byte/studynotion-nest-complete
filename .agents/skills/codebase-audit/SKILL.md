---
name: codebase-audit
description: Perform an owner-authorized, evidence-based StudyNotion codebase audit using the repository audit plan, MOD-01 through MOD-11, and the requirement traceability matrix.
---

# StudyNotion Codebase Audit

1. From the repository root, read [AGENTS.md](../../../AGENTS.md) and [PROJECT_STATUS.md](../../../docs/development/PROJECT_STATUS.md). Start the audit only when the owner has explicitly authorized the audit phase and it is recorded as active. During Phase 0, report the current phase, the inputs below, and the owner authorization needed, then stop.
2. Follow the [audit plan](../../../docs/audit/CODEBASE_AUDIT_PLAN.md). Read the [product vision](../../../docs/PRODUCT_VISION.md) and the relevant [MOD specifications](../../../docs/requirements/). Use the local project context if available and permitted. Report missing inputs. Preserve the published requirement labels and use the owner decisions recorded in project status for effective approval.
3. Pin the branch, full commit SHA, worktree state, and environment. Trace reachable flows from their entry points into business logic. Use the plan's evidence levels and statuses in the [traceability matrix](../../../docs/audit/REQUIREMENT_TRACEABILITY_MATRIX.csv). Cite paths, lines, symbols, tests, and results where available. State what was inspected and what remains unverified. Treat specification and resume claims as intent.
4. Keep application code read-only. Within the authorized scope, use synthetic local fixtures and Razorpay test mode for permitted checks. Record any blocked checks. Keep credentials, private resume material, personal data, and raw sensitive logs out of evidence and reports.
5. Produce the audit report and update the matrix, gap and reuse registers, and blocker/decision record as defined by the plan. Update the project status and learning records. Leave design and implementation for their authorized phases.

See the [Phase 0 walkthrough](../../../docs/development/ROADMAP.md#phase-0--shared-coding-agent-development-environment) for invocation in Codex, Claude Code, and Google Antigravity.
