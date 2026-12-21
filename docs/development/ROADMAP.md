# StudyNotion AI Development Roadmap

The owner controls requirements and phase scope. Use [PROJECT_STATUS.md](PROJECT_STATUS.md) to record engineering verification, owner-confirmed learning and explicit authorization before starting each phase or subphase. The owner defined the three Phase 3 subphases on 2026-12-20 and subsequently authorized 3A, 3B and 3C separately. The previous Phase 2 system design heading is superseded by the reconciliation and architecture sequence below. Later implementation work remains proposed.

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
- **Deliverables and acceptance.** Phase 3A engineering complete on 2026-12-20. The owner accepted the [architecture and six ADRs](../architecture/HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review) with three conditions. Drivers, alternatives, boundaries, four diagrams and the [learning guide](../architecture/PHASE_3A_LEARNING_GUIDE.md) are recorded. Runtime verification and learning remain pending.
- **Learning checkpoint.** Trace a purchase and a revoked citation across boundaries. Explain one failure, its accountable owner and a trade-off.

### 3B — AI Architecture and Technology Selection

- **Dependency and scope.** Authorized and reviewed on 2026-12-20. Phase 3B engineering is complete. The owner accepted [ADR-007 through ADR-016](../architecture/ai/TECHNOLOGY_DECISION_MATRIX.md) with amendments to retrieval, graph and provider selections. Scope was to compare AI architecture, frameworks and technology allocation including storage against requirements, rights, evidence and resource constraints.
- **Review and learning focus.** Explain the evidence, limitations and alternatives for each proposed selection. Keep owner approval separate.

### 3C — Architecture Consolidation and Review

- **Dependency and scope.** Authorized after 3B review on 2026-12-20. [Consolidation and consistency review](../architecture/ARCHITECTURE_CONSISTENCY_REVIEW.md) reported complete at documentation level. Owner approval of the [architecture](../architecture/CONSOLIDATED_SYSTEM_ARCHITECTURE.md) depends on verifying the committed baseline and its [coverage and consistency](../architecture/PHASE_4_READINESS.md). See [current evidence](PROJECT_STATUS.md#phase-3c-checklist).
- **Review and learning focus.** Use the [walkthrough](../architecture/PHASE_3C_LEARNING_GUIDE.md) to explain state ownership and failure boundaries. Owner learning remains pending. Detailed technical design and implementation need separate authorization.

## Phase 4 — Technical Design

The owner approved 4A and 4B as design baselines and explicitly authorized 4C and 4D together on 2026-12-20. The 4C check preceded 4D. Final Phase 4 approval and separate Phase 5 authorization were recorded on 2026-12-21. The owner conditioned 4A on a verified Phase 3C commit in the current checkout. Track [authorization and evidence](PROJECT_STATUS.md) separately from owner learning. The [architecture handoff](../architecture/PHASE_4_READINESS.md#expected-phase-4-scope) frames design questions. Implementation requires separate authorization.

| Subphase | Owner-defined scope |
| --- | --- |
| 4A | Foundation and Integration Contracts |
| 4B | Knowledge, Retrieval and Learning Technical Design |
| 4C | Agentic Workflows, Transactions and UI Technical Design |
| 4D | Integration, Security and Final Technical Review |

**Design exit** — [4C](PROJECT_STATUS.md#phase-4c-checklist) and then [4D](PROJECT_STATUS.md#phase-4d-checklist) completed at engineering design level on 2026-12-20. Use the [index](../design/TECHNICAL_DESIGN_INDEX.md), [consistency review](../design/integration/FINAL_TECHNICAL_DESIGN_REVIEW.md) and [readiness handoff](../design/integration/PHASE_5_READINESS.md) as the approved baseline verified at `34173fc`. Learning and runtime verification remain separate.

## Phase 5 — Implementation Planning

Authorized 2026-12-21. Convert approved requirements, architecture and technical designs into [proposed milestones](../implementation/IMPLEMENTATION_ROADMAP.md) and [coding sessions](../implementation/IMPLEMENTATION_TASK_BACKLOG.md). Check [dependencies](../implementation/IMPLEMENTATION_DEPENDENCIES.md), [owner setup](../implementation/ENVIRONMENT_AND_OWNER_ACTIONS.md), coverage, references, [verification gates](../implementation/IMPLEMENTATION_VERIFICATION_PLAN.md) and the first reversible slice. [Planning checks](PROJECT_STATUS.md#phase-5-checklist) passed. Stop for owner review. The learning checkpoint is to trace a requirement through a task, denial test, rollback and owner gate.

## Phase 6 — Incremental Implementation

Start only with explicit authorization for [M01](../implementation/M01_EXECUTION.md). Apply the [agent workflow](../implementation/CODING_AGENT_WORKFLOW.md) and [owner labs](../implementation/IMPLEMENTATION_LEARNING_PLAN.md). Require fresh authorization between milestones. Begin regression testing, observability and evaluation with each capability. M11 reports readiness for a separately authorized Phase 7 covering comprehensive evaluation, optimization and remaining gaps. Deployment remains separate.

### Conventional implementation sessions

The owner approved Phase 5, accepted Session A's isolated slice at `71496eb`, and explicitly authorized Session B followed by Session C on 2026-12-21. Stop after conventional work for owner review of M02 entry.

| Session | Scope and review gate |
| --- | --- |
| A | Core environment, credential cleanup, isolated MongoDB, identity, route compatibility and protected course/media access. Execute M01 and stop for review with its acceptance evidence and open blockers. |
| B | Conventional payments, refunds, enrollment, commerce, account and support. Use the simulator while the owner defers Razorpay containment. Preserve the approved synthetic refund policy, owner/operator approvals and transaction evidence. |
| C | Remaining migration and frontend integration, security verification, regression and writer cutover rehearsal, and AI integration readiness. Verify the applicable release obligations and capture any remaining owner decisions. |

The [implementation roadmap](../implementation/IMPLEMENTATION_ROADMAP.md) retains the M01–M11 milestone sequence, requirement ownership and AI entry gates. See the [conventional implementation evidence](../implementation/IMPLEMENTATION_VERIFICATION_PLAN.md#session-b-conventional-engineering-record).

### Continuing implementation and release conditions

- **Objective and scope.** Deliver owner-approved slices while preserving existing application behavior. Use the Phase 5 plan subject to milestone approval.
- **Dependencies and deliverables.** Owner-approved design and authorization per slice. Deliver requirement-linked code, tests, evidence, and learning notes, followed by release-readiness evidence as separately authorized.
- **Acceptance.** Meet the approved criteria for the slice, document limitations, verify relevant regressions, and obtain separate owner permission for deployment.
- **Prerequisite concepts.** Incremental delivery, integration testing, observability, and rollback.
- **Implementation walkthrough.** Trace a requirement from design through code, tests, and verification results.
- **Learning checkpoint.** The owner can explain the change, verify its behavior, and identify its failure handling.
