# StudyNotion AI Project Status

**Authorized phase** — The owner accepted the isolated Phase 6 Session A slice and authorized conventional Sessions B and C in sequence on 2026-12-21. M02 awaits separate authorization.

**Engineering status** — The isolated conventional application now includes simulated commerce, account, support and course progress. Broader legacy migration, provider qualification and release gates remain open. [Session A](#phase-6-session-a) · [Session B](#phase-6-session-b) · [Session C](#phase-6-session-c).

**Baselines** — The ten [4B documents](../design/knowledge/KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) have owner approval following the committed baseline check. The owner approved [4A](../design/foundation/FOUNDATION_TECHNICAL_DESIGN.md) as the design baseline subject to the [committed document check](#phase-4b-entry-check). Phase 3C has owner architecture approval following [committed baseline verification](#phase-4a-entry-check). [Phase 3B engineering](../architecture/ai/AI_ARCHITECTURE.md) complete at architecture level on 2026-12-20. Owner accepted [ADR-007 through ADR-016](../architecture/ai/TECHNOLOGY_DECISION_MATRIX.md) with amendments to retrieval, GraphRAG and providers. Phase 3A engineering complete. The owner accepted [ADR-001 through ADR-006](../architecture/HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review) with conditions on ADR-002, ADR-003 and ADR-006. Phase 2 engineering is complete with P2-01 through P2-12 and five clarifications approved. Phase 1A–1C remain accepted at source-audit level.
**Owner learning status** — Phase 0, Phases 1A–1C, Phase 2, Phase 3A, Phase 3B, Phase 3C, Phase 4A, Phase 4B, Phase 4C, Phase 4D and Phase 5 pending owner confirmation.
**Authorization** — Conventional local work uses synthetic data, a deterministic payment simulator and isolated verification. The owner deferred Razorpay provider-side containment and live tests. Existing legacy media retirement and independent security gates remain open.

## Phase 0 checklist

- [x] Read the owner instructions and inspect the checkout, existing agent configuration, and application entry points.
- [x] Confirm the project context, product vision, MOD-01 through MOD-11, audit plan, and traceability matrix are already organized under `docs/`. Preserve the supplied files and approval labels.
- [x] Add project-scoped Codex and Claude Code defaults, the Claude instruction import, and the reusable audit skill.
- [x] Set up the roadmap, append-only log, and system snapshot.
- [x] Add Git ignore rules for local credentials, agent settings, private project context, and sensitive logs.
- [x] Confirm Codex loads the project layer with workspace-write, on-request approvals, and sandbox network access disabled. Confirm Codex indexes the shared skill and includes `AGENTS.md` in its prompt input.
- [ ] Confirm effective permissions, instruction loading, and the Phase 0 skill response in fresh Codex, Claude Code, and Antigravity sessions.
- [x] Record the owner's explicit authorization to start Phase 1A.
- [ ] Record the owner's Phase 0 learning confirmation.

## Phase 1A checklist

- [x] Pin the source revision and worktree state.
- [x] Trace core application flows and record available test evidence.
- [x] Write the [core application audit](../audit/01_CORE_APPLICATION_AUDIT.md), update nine traceability rows, and refresh development records.
- [ ] Verify runtime behavior on an appropriate Node toolchain with installed dependencies and isolated data/providers.
- [ ] Record the owner's Phase 1A learning confirmation.

## Phase 1B checklist

- [x] Verify the Phase 1A handoff and pin the unchanged application revision.
- [x] Trace commerce, payments, account/support, and engineering and AI integration readiness.
- [x] Attempt feasible tests and record dependency and runtime limitations.
- [x] Write the [business and engineering audit](../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md), update 20 traceability rows, and refresh development records.
- [ ] Verify business behavior with supported Node, installed local dependencies and isolated synthetic data/providers.
- [ ] Record the owner's Phase 1B learning confirmation.

## Phase 1C checklist

- [x] Record explicit Phase 1C authorization and invoke the shared audit skill.
- [x] Confirm Phase 1A and 1B source-audit acceptance, the unchanged application revision and the outstanding runtime checks.
- [x] Assess all 429 original matrix rows across MOD-01–11. Preserve IDs, published approval labels, priorities and source locations.
- [x] Document criterion coverage, module gaps, cross-module reuse, dependencies, unresolved policies and verification blockers.
- [x] Record MOD-06/11 effective owner approval and inconsistent published labels. Preserve MOD-05 policy decisions and MOD-10 provisional targets.
- [x] Complete the [consolidated audit](../audit/CODEBASE_AUDIT.md) and link the [gap register](../audit/IMPLEMENTATION_GAP_REGISTER.md), [reuse register](../audit/REUSABLE_CAPABILITIES.md) and [decision register](../audit/AUDIT_DECISIONS_AND_BLOCKERS.md).
- [x] Check the Phase 1 audit exit criteria, including reproducible evidence limits and owner learning materials.
- [ ] Record the owner's Phase 1C learning confirmation.

## Evidence and open items

- On 2026-12-20, the [development log](DEVELOPMENT_LOG.md) and [system understanding](SYSTEM_UNDERSTANDING.md) moved to Markdown. [Agent instructions](../../AGENTS.md#7-mandatory-learning-documentation) define the entry and snapshot formats.

- The source documents are in `docs/`, `docs/requirements/`, and `docs/audit/`. All requested source documents are present. The resume context referenced by the originals was unavailable in this checkout. `docs/project_context.md` stays local because it contains personal background. Fresh clones can use `PRODUCT_VISION.md` and the relevant requirements. The supplied vision and specifications retain owner attribution and references to the private resume attachment. Review those references before publishing if they are sensitive.
- The Phase 1 matrix retains original published Proposed labels for MOD-06/MOD-11. The specifications and vision now annotate effective scope approval from root `AGENTS.md` while preserving original version and approval provenance. Applicable policy, rights, integration and provisional target gates remain open. [Phase 2 change log](../requirements/reconciliation/REQUIREMENT_CHANGE_LOG.md).
- Phase 1C retained 429 historical evidence records including compound checks. [Phase 2 decisions](../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) now govern product policy. Quantitative calibration and runtime evidence remain open.
- Express syntax checks passed for all 38 tracked JavaScript files. The targeted Nest test stopped before executing because Jest is missing. The local Node 18 installation is below the declared NestJS 11 engine floor. Deployed backend selection and data/provider behavior remain unverified.
- Phase 1B representative Nest and React test commands stopped before case execution because Jest and React Scripts were unavailable. No financial operations were performed. Price/order binding, payment verification, idempotency, support and protected integration gaps remain. P2-04, P2-06 and P2-08 govern the synthetic refund pilot, operator and access rules. Commercial policy, real-record retention and provider evidence remain open.
- Claude Code and Antigravity CLIs were unavailable on PATH. Their instruction and settings discovery still need a live check. The interactive skill response and permission behavior still need checks in all three clients. Follow the [walkthrough](ROADMAP.md#agent-discovery-and-invocation). Keep executable hooks deferred until the basic workflow is verified.
- A targeted check found a hard-coded Razorpay test-mode secret in tracked `nest-server/src/common/config/razorpay.ts`. Its validity is unverified. Owner follow-up is needed to confirm and rotate any active key, then authorize source cleanup. Keep the value out of notes and logs. [Razorpay key management](https://axisbank-docs.razorpay.com/payments/dashboard/account-settings/api-keys)

## Phase 2 checklist

- [x] Verify the Phase 1 source-audit exit gate, Git baseline and outstanding evidence/learning items.
- [x] Review the vision, project context, all eleven specifications and 429-row audit baseline. Record approval provenance, inconsistencies, dependencies and feasibility constraints.
- [x] Create the [reconciliation](../requirements/reconciliation/REQUIREMENTS_RECONCILIATION.md), [decision register](../requirements/reconciliation/DECISION_REGISTER.md), [change log](../requirements/reconciliation/REQUIREMENT_CHANGE_LOG.md) and [architecture-readiness record](../requirements/reconciliation/ARCHITECTURE_READINESS.md).
- [x] Record all twelve approvals and five clarifications, apply revision 1 to MOD-01–11 and the vision, and verify decision coverage, links, original matrix anchors and cross-module consistency.
- [ ] Record owner learning confirmation when supplied.
- [x] Record explicit authorization for Phase 3A only.

## Phase 3A checklist

- [x] Recheck the audited application paths at `dc43f29`, review revision 1 across MOD-01–11, and map [drivers](../architecture/ARCHITECTURAL_DRIVERS.md) to audit findings and verification needs.
- [x] Compare [four alternatives](../architecture/ARCHITECTURE_ALTERNATIVES.md) and propose [service boundaries and data ownership](../architecture/SERVICE_BOUNDARIES_AND_DATA_OWNERSHIP.md), communication, security and scheduled resource profiles.
- [x] Prepare four Mermaid views, six ADRs and the [learning guide](../architecture/PHASE_3A_LEARNING_GUIDE.md).
- [x] Record acceptance of all six ADRs on 2026-12-20 and preserve all verification requirements.
- [ ] Verify migration safety, runtime behavior and representative integrated acceptance scenarios under separately authorized work.
- [ ] Record owner learning confirmation when supplied.
- [x] Record separate Phase 3B authorization on 2026-12-20.

## Phase 3B checklist

- [x] Verify the unchanged audited application paths at `bdd5fcd`, the working-tree 3A approvals and conditions, revision 1 across MOD-01–11 and P2-01 through P2-12.
- [x] Prepare the [AI architecture and six interaction diagrams](../architecture/ai/AI_ARCHITECTURE.md), seven focused comparisons, the [decision matrix](../architecture/ai/TECHNOLOGY_DECISION_MATRIX.md), ten ADRs and the [learning guide](../architecture/ai/PHASE_3B_LEARNING_GUIDE.md).
- [x] Review [provider documentation](../architecture/ai/LLM_PROVIDER_EVALUATION.md) and local inventory. Check document links and requirement references, initial proposal status and diagram rendering.
- [x] Record acceptance of ADR-007 through ADR-016 with amendments to ADR-009, ADR-010 and ADR-014. Keep approval separate from runtime evidence and authorization to implement.
- [x] Check amended decisions, retained conditions, references and six sequence structures against the approved scope. No runtime acceptance implied.
- [ ] Verify provider eligibility and cost controls, rights, private data handling, deletion, local fit and [integrated scenarios](../architecture/ai/EVALUATION_AND_OBSERVABILITY.md#integrated-acceptance) under separately authorized work. No model or provider account was exercised.
- [ ] Record Phase 3B learning confirmation when supplied.
- [x] Record separate Phase 3C authorization on 2026-12-20.

## Phase 3C checklist

- [x] Verify clean intake `5ba1c1d`, unchanged audited application paths, revision 1 and all sixteen accepted decisions with their conditions and amendments.
- [x] Consolidate the [system](../architecture/CONSOLIDATED_SYSTEM_ARCHITECTURE.md), [eight workflows](../architecture/END_TO_END_WORKFLOWS.md), [security and failures](../architecture/SECURITY_AND_FAILURE_BOUNDARIES.md) and [six operating profiles](../architecture/DEPLOYMENT_AND_RESOURCE_PROFILES.md).
- [x] Document [ADR risks and proof obligations](../architecture/ARCHITECTURE_RISKS_AND_VERIFICATION.md), [requirements coverage and Phase 4 scope](../architecture/PHASE_4_READINESS.md) and the [owner walkthrough](../architecture/PHASE_3C_LEARNING_GUIDE.md).
- [x] Verify local links, 429 parent IDs by module and Mermaid rendering. No application behavior or provider qualification established.
- [x] Record owner approval of the [consolidated architecture](../architecture/CONSOLIDATED_SYSTEM_ARCHITECTURE.md) as the technical design baseline on 2026-12-20. The commit condition was satisfied at `15d63cc`. The original handoff describes its pre-review state.
- [ ] Record separate owner confirmation of learning.
- [ ] Verify parity, rights, protected delivery, provider eligibility, recovery, measured fit and integrated acceptance under later authorization.
- [x] Record the owner's four-part [Phase 4 structure](ROADMAP.md#phase-4--technical-design) and conditional authorization of 4A alone.

## Phase 4A entry check

- [x] Check the working files against revision 1. All 16 ADRs record acceptance. The 11 module ranges match all 429 unique [matrix](../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv) IDs by module. Local links resolved and 14 architecture diagrams rendered. Audited application paths match `07bb518`.
- [x] Restore the damaged metric names in the [ADR-009 verification row](../architecture/ARCHITECTURE_RISKS_AND_VERIFICATION.md#decision-register-for-verification) and [acceptance evidence](../architecture/PHASE_4_READINESS.md#acceptance-evidence). Check `Recall@5`, `Recall@10`, `nDCG@10` and fixed `Precision@5` against [ADR-009](../architecture/adr/009-hybrid-retrieval.md), `FR-EO-005`, `FR-EO-012` and `NFR-013`.
- [x] Verify all eight Phase 3C documents committed at `0719f65`. Local commit `15d63cc` restored only the two damaged metric summaries. Repeated the module, ADR, approval, application diff and metric checks on that revision. Verified 501 local link paths and rendered all 14 architecture diagrams. The earlier [entry blocker](DEVELOPMENT_LOG.md#2026-12-20--phase-4a-baseline-verification) is resolved.

## Phase 4A checklist

- [x] Record explicit owner authorization for 4A only and verify the 3C baseline before design.
- [x] Map existing paths, compatibility, identity, protected content, payment safety, credentials, cutover and recovery in the [migration proposal](../design/foundation/EXISTING_APPLICATION_MIGRATION_DESIGN.md).
- [x] Specify the [private FastAPI release](../design/foundation/FASTAPI_COMPONENT_DESIGN.md), [REST contracts](../design/foundation/SERVICE_INTEGRATION_CONTRACTS.md) and [provider interfaces](../design/foundation/LLM_PROVIDER_INTERFACE_DESIGN.md).
- [x] Specify [SQLite and durable jobs](../design/foundation/AI_PERSISTENCE_AND_JOB_DESIGN.md), [stream delivery](../design/foundation/STREAMING_PROTOCOL_DESIGN.md), [resource accounting](../design/foundation/FOUNDATION_TECHNICAL_DESIGN.md#resource-accounting), [security and acceptance cases](../design/foundation/FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md) and [learning checkpoints](../design/foundation/PHASE_4A_LEARNING_GUIDE.md).
- [x] Check the document set, local references, cited IDs, JSON, diagrams and proposed SQLite examples. No implementation or runtime acceptance implied.
- [x] Record owner approval of 4A as the foundation for subsequent technical design on 2026-12-20. Preserve all verification obligations, keep local mutual TLS operations proportionate and introduce persistence incrementally with each later implementation slice. The original 4A handoff retains its historical review labels.
- [ ] Record separate owner learning confirmation when supplied.

## Phase 4B entry check

- [x] Verify clean intake `main` at `63daa435e22be25f632e0e06f020b043173b4dc9`. The commit contains all nine [4A documents](../design/foundation/FOUNDATION_TECHNICAL_DESIGN.md). Application trees and root package manifests match `07bb518`. Rechecked revision 1 across 11 modules, all 429 unique parent IDs against their specifications and 16 accepted ADRs.
- [x] Resolve 111 foundation local link paths, parse five JSON and three Python examples, load the 15 proposed tables in memory and check SQLite integrity. This satisfies the documentation condition only. [4A acceptance cases](../design/foundation/FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md) remain required.
- [x] Record separate explicit authorization for Phase 4B only.

## Phase 4B checklist

- [x] Specify [source registration, extraction and activation](../design/knowledge/INGESTION_PIPELINE_DESIGN.md) and [compatible vector generations](../design/knowledge/EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md) on 4A jobs, admission and exclusions.
- [x] Specify [hybrid ranking](../design/knowledge/HYBRID_RAG_TECHNICAL_DESIGN.md), [Neo4j schema and Cypher](../design/knowledge/NEO4J_GRAPH_SCHEMA_AND_CYPHER.md) and [graph evidence and paths](../design/knowledge/GRAPHRAG_RETRIEVAL_DESIGN.md).
- [x] Specify [Mem0 consent and lineage](../design/knowledge/MEMORY_AND_PERSONALIZATION_DESIGN.md), [tutor grading](../design/knowledge/ADAPTIVE_TUTOR_TECHNICAL_DESIGN.md), [verification](../design/knowledge/KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md) and [owner exercises](../design/knowledge/PHASE_4B_LEARNING_GUIDE.md).
- [x] Check all ten files, local paths and anchors, cited IDs, JSON, Python syntax, SQLite examples and ranking arithmetic. See [evidence limits](SYSTEM_UNDERSTANDING.md#design-example-checks).
- [x] Record 4B owner approval on 2026-12-20 following clean intake at `208adab9bfe724bf3f18221c0f6b8f9acd8867e3`. Verified ten committed documents and unchanged audited application paths. Corrected filename substitutions in the [test metrics](../design/knowledge/KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md) and [lab](../design/knowledge/PHASE_4B_LEARNING_GUIDE.md) against ADR-009 and revision 1. Rechecked 218 design link paths, JSON, Python syntax and SQLite DDL. Keep chunk sizes, weights, limits, thresholds and other experimental settings configurable pending benchmarks.
- [ ] Record separate 4B learning confirmation.
- [ ] Prove isolation, protected delivery, reviewed corpus quality, real multi-hop Neo4j contribution, memory deletion, grading, combined retrieval p95 and integrated fit under later authorization.

## Phase 4C checklist

- [x] Record combined authorization on 2026-12-20. Check 4C design before entering 4D.

- [x] Complete [orchestration](../design/agentic/AGENT_ORCHESTRATION_TECHNICAL_DESIGN.md), [tools](../design/agentic/SPECIALIST_AND_TOOL_CONTRACTS.md), [approval](../design/agentic/HUMAN_APPROVAL_AND_RECOVERY_DESIGN.md), [commerce](../design/agentic/TRANSACTION_AGENT_TECHNICAL_DESIGN.md), [support](../design/agentic/CUSTOMER_SUPPORT_TECHNICAL_DESIGN.md), [UI](../design/agentic/GENERATIVE_UI_TECHNICAL_DESIGN.md), [cases](../design/agentic/AGENTIC_WORKFLOW_TEST_SPECIFICATION.md) and [guide](../design/agentic/PHASE_4C_LEARNING_GUIDE.md).
- [x] Phase 4C engineering design complete 2026-12-20 before 4D. Verified 27 design files, 275 local references, 14 JSON examples, 11 Python and seven TypeScript syntax checks, all 11 diagrams rendered, three state charts reachable. Reviewed v1 decisions, waits, settlement, direct controls and authority against revision 1. No material conflict.
- [ ] Prove pinned Agno, authorization, checkout and provider behavior, concurrent recovery and UI. Owner learning pending.

## Phase 4D checklist

- [x] Enter after the 4C design check under the same authorization.
- [x] Complete [evaluation](../design/integration/EVALUATION_TECHNICAL_DESIGN.md), [observability](../design/integration/OBSERVABILITY_TECHNICAL_DESIGN.md), [security](../design/integration/AI_SECURITY_AND_THREAT_MODEL.md), [integrated testing](../design/integration/INTEGRATED_TEST_SPECIFICATION.md) and [resource verification plan](../design/integration/PERFORMANCE_AND_RESOURCE_VERIFICATION.md).
- [x] Complete [cross-phase review](../design/integration/FINAL_TECHNICAL_DESIGN_REVIEW.md), [Phase 5 readiness](../design/integration/PHASE_5_READINESS.md), [learning guide](../design/integration/PHASE_4D_LEARNING_GUIDE.md) and the [index](../design/TECHNICAL_DESIGN_INDEX.md). Phase 4D engineering design complete 2026-12-20.
- [x] Verify 429 parent IDs by module against the unchanged matrix and specifications, 16 accepted ADRs, 36 design files, 377 local link occurrences, 15 JSON examples, 12 Python and seven TypeScript syntax examples, SQLite DDL and 11 rendered diagrams. [Evidence limits](SYSTEM_UNDERSTANDING.md#design-example-checks).
- [x] Owner approved the completed [Phase 4 design](../design/TECHNICAL_DESIGN_INDEX.md), including 4C and 4D, as the implementation-planning baseline on 2026-12-21 subject to checking the latest commit. Condition satisfied below. Earlier approval labels are historical.
- [ ] Obtain independent owner learning confirmation for 4C and 4D.
- [ ] Resolve credential remediation, supported environment, parity, access, processing rights, retention, provider qualification and resource risks. Prove runtime behavior, all [combined scenarios](../design/integration/INTEGRATED_TEST_SPECIFICATION.md#mandatory-combined-runs) and independent release gates under later authorization.

## Phase 5 checklist

- [x] Verify clean `main` at `34173fca6d4630451052f319cec4b9716c9cf60f`. All 36 design documents tracked, 377 local references resolved, 15 JSON examples parsed. Confirmed revision 1 across 11 modules, 12 decisions and 16 accepted ADRs. [Baseline and dependencies](../implementation/IMPLEMENTATION_DEPENDENCIES.md). No material conflict found.
- [x] Record explicit Phase 5 planning authorization on 2026-12-21. Prepare [11 milestones](../implementation/IMPLEMENTATION_ROADMAP.md), [60 tasks](../implementation/IMPLEMENTATION_TASK_BACKLOG.md), [staged setup](../implementation/ENVIRONMENT_AND_OWNER_ACTIONS.md) and [M01 execution specification](../implementation/M01_EXECUTION.md).
- [x] Check unique task IDs, dependency order, 59 predecessors of the final handoff, owner gates and local links. Reconcile [all 429 parents](../implementation/IMPLEMENTATION_ROADMAP.md#requirement-ownership) exactly once including 42 solely P1/P2 parents held for future selection. Preserve historical evidence and priorities. This maps obligations without closing individual acceptance criteria.
- [x] Match [verification plan](../implementation/IMPLEMENTATION_VERIFICATION_PLAN.md) to 72 numbered design cases and five combined runs. Review [agent workflow](../implementation/CODING_AGENT_WORKFLOW.md) and [learning exercises](../implementation/IMPLEMENTATION_LEARNING_PLAN.md). Planning engineering complete 2026-12-21.
- [x] Owner approved the plan and authorized Phase 6 Session A including M01.
- [ ] Owner learning confirmation.
- [ ] Owner containment and cleanup authorization for exposed credential. Supported isolated toolchain, test data, media rights, runtime verification and rollback evidence required before M01 exit. All prior open checks including Phase 0 clients, provider qualification, security and integrated acceptance remain open.

## Phase 6 Session A

- [x] Confirm clean committed plan and source baseline at `0c09f24`. Authorize only the conventional scope described in the [three-session roadmap](ROADMAP.md#conventional-implementation-sessions).
- [x] Remove tracked Razorpay values and Nest signing fallbacks. Require environment configuration and disable test-payment handlers by default.
- [x] Verify final builds and focused tests, Edge playback and seeking, the published Express/Nest comparison, MongoDB backup/recovery and secure-ingress closure/recovery. [Evidence and limits](../implementation/M01_EXECUTION.md#session-a-execution-record).
- [ ] Close broader legacy parity and regression failures, verified safe legacy reversal, real old-media retirement and release security obligations. The independent local Session A slice remains usable.
- [x] Record owner acceptance of the verified isolated M01 slice at `71496eb`.
- [ ] Record separate owner learning confirmation.
- [ ] Owner reviews provider activity and rotates or revokes any active exposed credential before live test verification. The owner deferred this work while local simulation proceeds.

## Phase 6 Session B

- [x] Verify the clean committed Session A baseline and reuse the existing local replica set, signing material and test data.
- [x] Implement and test the local cart, authoritative price snapshots, order reservation, simulator, payment reconciliation, grant repair, refunds and access revocation. Preserve independent grants and progress.
- [x] Verify owner-scoped account/profile, enrollment, orders and support, consent, assigned operator transitions and signature validation with synthetic evidence. [Session B engineering record](../implementation/IMPLEMENTATION_VERIFICATION_PLAN.md#session-b-conventional-engineering-record).
- [ ] Qualify provider ingress, independent capture and refund evidence, hold/recovery semantics and real test-mode account behavior. Apply approved dynamic prices only after separate qualification. Complete sensitive support resolutions with verified domain postconditions.

## Phase 6 Session C

- [x] Integrate account, active enrollments, cart, simulated checkout and refunds, case views and lesson completion in the same local React experience as course playback.
- [x] Verify local category creation and the instructor-owned draft workflow with versioned section and lesson changes, stale-version denial and foreign-owner isolation.
- [x] Investigate the 22 failing legacy Nest suites and restore all 23 unit suites. Verify same-origin, live authorization, route isolation and published course read parity on synthetic fixtures.
- [x] Remove the unused vulnerable frontend dependency, update compatible Express and mailer dependencies, and patch the affected GraphQL transitive packages. Re-audit all three runtime dependency sets.
- [x] Verify clean installs from the three lockfiles, isolated HTTPS disablement and restart, and replica-set restore checks for both fixture databases. Restore evidence includes a synthetic refunded order and consented case.
- [x] Inventory environment variables and document owner actions. [Local and deferred settings](../implementation/ENVIRONMENT_AND_OWNER_ACTIONS.md#conventional-environment-checklist).
- [ ] Complete writer migration and parity for publication and protected media intake, legacy authoring and category behavior, account onboarding and recovery, support exceptions, GraphQL/WebSocket, ratings, discussion, contact, wallet and subscriptions.
- [ ] Verify actual old-media retirement and safe legacy writer reversal. Keep unknown media excluded from protected delivery.
- [ ] Review [Session C verification](../implementation/IMPLEMENTATION_VERIFICATION_PLAN.md#session-c-conventional-verification) and authorize M02 separately after the applicable M01 exit or a documented owner decision on the remaining gates.
