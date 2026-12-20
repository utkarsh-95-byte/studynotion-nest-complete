# StudyNotion AI Development Roadmap

The owner controls requirements and phase scope. Use [PROJECT_STATUS.md](PROJECT_STATUS.md) to record engineering verification, owner-confirmed learning and explicit authorization before starting each phase or subphase. The owner defined the three Phase 3 subphases on 2026-12-20 and authorized 3A only. The previous Phase 2 system design heading is superseded by the reconciliation and architecture sequence below. Later implementation work remains proposed.

## Phase 0 — Shared Coding Agent Development Environment

- **Objective and scope.** Set up shared instructions, secure project defaults, reusable audit instructions, and development records. Limit source inspection to identifying existing entry points.
- **Dependencies and deliverables.** Use the owner's `AGENTS.md`, available source documents, and the current checkout. Deliver the compatibility files, skill, ignore rules, and development records listed in project status.
- **Acceptance.** Verify config syntax, skill and document paths, preservation of source documents and application code, and ignore rules for private files. In a fresh session of each client, confirm that instructions load, the skill is discoverable, and invoking it reports Phase 0 without starting the audit. Check effective permissions before permitting shell actions.
- **Prerequisite concepts.** Instruction discovery, settings precedence, workspace trust, sandboxing, and Git ignore behavior.
- **Implementation walkthrough.** Open the repository root in the client. Use the discovery and invocation steps below. Then read project status for the phase gate, the log for the task history, and system understanding for current source evidence.
- **Learning checkpoint.** The owner can explain where project instructions, permissions, and skill instructions come from and demonstrate the Phase 0 gate. Record the owner's confirmation separately from engineering checks.

### Agent discovery and invocation

Start a fresh local session from the repository root. Review project status before invoking the skill. It uses the active phase to determine authorized scope.

| Agent | Discovery | Invoke |
| --- | --- | --- |
| Codex | Reads root `AGENTS.md`, loads `.codex/config.toml` for trusted projects, and discovers the shared skill in `.agents/skills/`. | Select the skill from `/skills` or mention `$codebase-audit`. |
| Claude Code | Reads root `CLAUDE.md`, which imports `AGENTS.md`. Loads `.claude/settings.json` and discovers the forwarding skill under `.claude/skills/`. | Use `/codebase-audit`. Check `/memory` for instructions and `/status` for settings sources. |
| Google Antigravity | Discovers root `AGENTS.md` as workspace rules and the shared skill in `.agents/skills/`. Review workspace tool permissions in the client. | Use `/codebase-audit` in the CLI, or select the skill if offered in your client and ask to use it. Inspect skills in the IDE's Customizations panel. |

For any client, you can ask it to follow `.agents/skills/codebase-audit/SKILL.md` explicitly if the picker is unavailable. Workspace trust, client version, local overrides, and managed policy can affect loading or permissions. Codex uses workspace-write, network off inside that sandbox, and on-request approvals. Claude Code uses default prompts and disables bypass mode at project scope. Its file-tool deny rules provide targeted protection. Shell commands approved through the client may still access local files. Keep secrets outside the checkout where practical. Keep machine-specific settings and private records local. Executable hooks are deferred pending verification.

[Codex instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md), [config](https://learn.chatgpt.com/docs/config-file/config-basic), [skills](https://learn.chatgpt.com/docs/build-skills) · [Claude Code instructions](https://code.claude.com/docs/en/memory), [permissions](https://code.claude.com/docs/en/permissions), [skills](https://code.claude.com/docs/en/skills) · [Antigravity rules](https://antigravity.google/docs/rules/), [skills](https://antigravity.google/docs/skills/).

## Phase 1 — Codebase Audit

Use the [audit plan](../audit/CODEBASE_AUDIT_PLAN.md) for evidence criteria. Application source stays read-only throughout Phase 1. Each subphase requires explicit owner authorization.

### 1A — Core Application Audit

- **Objective and scope.** Establish the checkout's repository structure, dependencies, frontend and backend architecture, identity and authorization, data models, and core course and learning flows.
- **Dependencies and deliverables.** Owner authorization and a pinned source baseline. Produce `docs/audit/01_CORE_APPLICATION_AUDIT.md`, update relevant matrix rows, and refresh development records.
- **Acceptance.** Trace reachable flows using source paths and symbols. Record available tests and separate source evidence from runtime verification.
- **Prerequisite concepts.** HTTP request routing, dependency injection, client session state, document models, and ownership checks.
- **Implementation walkthrough.** Trace authentication, course authoring and publication, and a student learning request across their entry points and persistence.
- **Learning checkpoint.** The owner can explain the Express and NestJS relationship and locate the checks governing identity, ownership, and course access.

### 1B — Business Logic and Engineering Readiness

- **Objective and scope.** Audit commerce and other business workflows, integrations, testing, operations, and engineering readiness using 1A's verified baseline.
- **Dependencies and deliverables.** Accepted 1A evidence and owner authorization. Produce the readiness findings and supporting traceability evidence.
- **Acceptance.** Explain reachable business paths, policy blockers, failure handling, and safe verification limits.
- **Prerequisite concepts.** Transaction consistency, integration boundaries, failure recovery, and observability.
- **Implementation walkthrough.** Trace a representative business operation from its entry point to persisted state and failure handling.
- **Learning checkpoint.** The owner can explain the operation's guarantees and gaps using evidence.

### 1C — Requirements and Gap Analysis

- **Objective and scope.** Reconcile requirements against the evidence and identify gaps, reusable capabilities, and owner decisions.
- **Dependencies and deliverables.** Accepted 1A and 1B evidence and owner authorization. Complete the traceability matrix, gap and reuse registers, and blocker/decision record.
- **Acceptance.** Apply the audit plan exit checklist across the three subphases, preserving approval labels and documenting blocked checks.
- **Prerequisite concepts.** Evidence levels, requirements traceability, and acceptance criteria.
- **Implementation walkthrough.** Follow a requirement through its source and test evidence to a gap or reuse decision.
- **Learning checkpoint.** The owner can explain a traceability decision and the verification needed to raise confidence.

## Phase 2 — Requirements Reconciliation and Scope Finalization

- **Objective and dependencies.** Reconcile the accepted Phase 1 source audit with product scope and owner decisions.
- **Deliverables and acceptance.** [Revision 1](../requirements/reconciliation/REQUIREMENT_CHANGE_LOG.md) preserves the original IDs and audit evidence and records twelve approved decisions and five clarifications. [Architecture readiness](../requirements/reconciliation/ARCHITECTURE_READINESS.md) distinguishes product approval from remaining verification.
- **Learning checkpoint.** Trace a requirement to its audit gap, approved disposition and acceptance evidence.

## Phase 3 — Architecture

Each subphase requires separate owner authorization. Record design review, engineering evidence and learning independently.

### 3A — High-Level System Architecture

- **Objective and dependencies.** Use Phase 2 revision 1 and Phase 1 evidence to compare topology, reuse, communication, trust, data ownership and zero-cost feasibility.
- **Deliverables and acceptance.** Provide a [high-level proposal](../architecture/HIGH_LEVEL_ARCHITECTURE.md), drivers, alternatives, service and data boundaries, four diagrams, proposed ADRs and a [learning guide](../architecture/PHASE_3A_LEARNING_GUIDE.md). Check traceability and distinguish source evidence, design and future verification. Submit major decisions for owner review.
- **Learning checkpoint.** Trace a purchase and a revoked citation across boundaries. Explain one failure, its accountable owner and a trade-off.

### 3B — AI Architecture and Technology Selection

- **Dependency and scope.** Await owner decisions on 3A and explicit 3B authorization. Compare AI architecture, frameworks and technology allocation including storage against requirements, rights, evidence and resource constraints.
- **Review and learning focus.** Explain the evidence, limitations and alternatives for each proposed selection. Keep owner approval separate.

### 3C — Architecture Consolidation and Review

- **Dependency and scope.** Await 3B review and explicit 3C authorization. Consolidate the architecture and decisions, check requirement coverage, compatibility, verification needs and open risks, and present for owner review.
- **Review and learning focus.** Walk through the consolidated design and its failure boundaries. Detailed technical design and implementation need separate authorization.

## Later phases — Incremental Implementation and Release Readiness

- **Objective and scope.** Deliver owner-approved slices while preserving existing application behavior. Set detailed scope after the audit and system design.
- **Dependencies and deliverables.** Owner-approved design and authorization per slice. Deliver requirement-linked code, tests, evidence, and learning notes, followed by release-readiness evidence as separately authorized.
- **Acceptance.** Meet the approved criteria for the slice, document limitations, verify relevant regressions, and obtain separate owner permission for deployment.
- **Prerequisite concepts.** Incremental delivery, integration testing, observability, and rollback.
- **Implementation walkthrough.** Trace a requirement from design through code, tests, and verification results.
- **Learning checkpoint.** The owner can explain the change, verify its behavior, and identify its failure handling.
