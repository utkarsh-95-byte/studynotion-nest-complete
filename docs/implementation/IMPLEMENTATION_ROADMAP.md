# Phase 6 implementation roadmap

**Owner-approved planning baseline · 2026-12-21.** Session A's isolated slice is accepted. The owner authorized conventional Sessions B and C in order. [M01 evidence](M01_EXECUTION.md) · [Dependencies](IMPLEMENTATION_DEPENDENCIES.md) · [Backlog](IMPLEMENTATION_TASK_BACKLOG.md) · [Setup](ENVIRONMENT_AND_OWNER_ACTIONS.md) · [Verification](IMPLEMENTATION_VERIFICATION_PLAN.md).

## Conventional sessions

- **A** covers environment, core migration, identity and protected delivery through M01.
- **B** implements the isolated conventional commerce and support foundation used later by M06 and M09. Razorpay containment, adapter qualification and live verification remain open. [Session B record](IMPLEMENTATION_VERIFICATION_PLAN.md#session-b-conventional-engineering-record).
- **C** connects conventional workflows in React, restores the legacy unit baseline, remediates compatible dependencies and keeps unverified legacy routes isolated. [Session C record](IMPLEMENTATION_VERIFICATION_PLAN.md#session-c-conventional-verification).

The remaining sequence is M01 exit review, M02 public catalogue assistant, M03 reviewed intake, M04 grounded retrieval, M05 discovery and graph, M06 specialist routing, M07 opt-in memory, M08 tutor, M09 verified test commerce, M10 integrated experience and M11 integrated proof. Reuse the verified conventional components in M06, M09 and M10. The M02 entry still requires explicit authorization, resolved or owner-reviewed M01 exit evidence, a private local Python environment and scoped v1 handshake, and provider/privacy/quota checks before live Gemini.

## How to use this plan

Each milestone combines its numbered tasks, same-numbered verification row, owner gate, learning exercise and exit below. L = large, M = medium relative effort. Counts estimate sessions. Gate every handoff on a working demo, applicable unit/integration/acceptance checks, current authorization, measured resource use, tested reversal, sanitized evidence and owner review. Separate local engineering, real integrations, benchmark acceptance and learning. Record missing proof as blocked. The owner may authorize independent work while it remains open. Never advance automatically.

Paths below abbreviate [React](../../src/) as `R`, [Nest](../../nest-server/src/) as `N`, [Express](../../server/) as `E` and proposed `ai-server/app` as `A`. Later edits include earlier proposed modules. Every stage inherits ADR-001, ADR-004–006, ADR-015 and ADR-016. Additional ADR numbers and [design names](IMPLEMENTATION_DEPENDENCIES.md#specification-key) follow each heading.

## M01 · Authorized course and lesson · 6 tasks · L

ADR-002/003 · Migration, Base. Edit `R/services/apis.js`, `R/pages/{CourseDetails,ViewCourse}.jsx`, `VideoDetails.jsx`, `N/auth`, `N/course` and unsafe config. Add `N/access`, `N/media`, `N/compat` and `tests/parity`. React, isolated Mongo and local TLS only. Owner contains exposure and authorizes cleanup and fixture use.

**Demo and exit.** A learner opens a published lesson with AI absent. Revoke during playback. No further protected bytes, old links or foreign reads. Revert the route with no record drift and repeat denials. Stay closed if the old route is unsafe.

## M02 · Public catalogue assistant · 7 tasks · L

ADR-003/008/014 · API, Python, Models, State, Stream, Traces. Extend `R/App.jsx`, `N/app.module.ts` and catalogue projection. Add `contracts/v1`, `N/assistant`, `R/features/assistant`, `A/main.py`, `api`, `execution`, `state`, `providers` and `ai-server/evaluation`. Start SQLite and local diagnostics here. Owner approves each external route separately.

**Demo and exit.** Ask which published course covers React. Verify a deterministic checked lookup, cancel, reconnect and remove a thread. Compare a Gemini answer when qualified, then Groq independently. Require actual evidence per live claim. Disable adapters on drift and retain the lookup. Back out migrations on a copy with exclusions applied.

## M03 · Instructor intake · 5 tasks · L

ADR-002/008/011/014 · Intake, Scope, State, Vectors. Edit `N/{section,subsection,course}`, instructor `NestedView.jsx` and private media. Add `N/knowledge`, `A/ingestion`, `jobs/runner.py`, `providers/local_embedding.py` and review UI. Owner supplies rights and reviewer. Use contained parsers, FFmpeg, whisper.cpp and BGE.

**Demo and exit.** Review one clip and PDF with mapped chunks, timestamps, pages and embedding inventory. Retry unchanged work, withdraw and reject a late receipt. Keep staged artifacts outside search until M04. Quarantine bad builds, preserve approved playback and clean staged copies.

## M04 · Cited hybrid search · 5 tasks · L

ADR-008/009/011/014 · Search, Vectors, Scores. Extend M02 answer and M03 knowledge modules. Add `A/retrieval/{manifest,vectors,lexical,fusion,rerank,grounding}.py`, Nest activation and React citation controls. Use FTS5 and single-owner Qdrant. Owner reviews relevance labels and any judge/transfer permit.

**Demo and exit.** Open the cited page or video time, then withdraw it. Require stable scoped rankings, safe abstention and measured contribution for each second pass. Roll back to a still-authorized generation or withhold answers. Keep MiniLM conditional.

## M05 · Graph discovery and saved paths · 5 tasks · L

ADR-009/010/011 · Cypher, Graph, Search. Extend `R/pages/Catalog.jsx`, assistant and knowledge review. Add `A/graph/queries`, `graph/{publish,cypher,traverse,evidence,paths}.py`, `N/learning/paths.service.ts` and roadmap views. Owner validates consequential edges. Run Neo4j Community on demand with SQLite adjacency comparison.

**Demo and exit.** Compare two options under a strict budget. Show a real two-hop prerequisite missed by hybrid alone, its effect on the answer and its loss after withdrawal. Accept a versioned path. Reject cycles and stale saves. Pin prior valid revision or label degraded retrieval. Measure combined retrieval independently.

## M06 · Specialist routing and cases · 6 tasks · L

ADR-003/007/008/014 · Workflow, Tools, Decisions, Support. Edit `N/profile`, M02 executor and React shell. Add `A/execution/workflow.py`, specialist registry, `N/actions`, `N/support` and case dashboard. Owner designates operator and policy revisions, confirms field and reauthentication rules. Pin Agno.

**Demo and exit.** Route a playback problem, ask for clarification, investigate owned facts and open one consented case. Restart a wait. Only an eligible direct decision permits an edit. Finance remains read-limited until M09. Disable workflow on recovery mismatch, keeping direct case access and decisions intact.

## M07 · Opt-in memory · 4 tasks · M

ADR-008/012/014 · Memory, State, Tools. Extend M06 tools, React settings and exclusions. Add `N/personalization`, `A/memory/{policy,adapter,context,cleanup}.py` and memory controls. Owner reviews Mem0 OSS isolation and deletion proof.

**Demo and exit.** Opt in, correct a preference and forget it across sessions. Test a second student and stale restore. No resurrection or progress loss. Close persistent reads and writes on uncertainty, preserve exclusion evidence and retry cleanup.

## M08 · Formative tutor · 5 tasks · L

ADR-007/010/013/014 · Tutor, Graph, Views. Edit `VideoDetails.jsx`, M05 paths and M06 registry. Add `A/tutor/{context,items,rubric,advice}.py`, `N/learning/{items,attempts,grading,evidence}.service.ts` and quiz/history UI. Owner reviews rubrics and labels. Use existing approved inference only.

**Demo and exit.** Explain a lesson, submit once through reconnect and inspect a grade, uncertainty hold and proposed revision. Validate original versions, access and accepted changes. Stop new grading on drift, preserve attempts and append corrections separately.

## M09 · Shared test commerce · 8 tasks · L

ADR-002/003/007/008 · Commerce, Decisions, Tools, Support. Edit `R/services/operations/studentFeaturesAPI.js`, `R/slices/cartSlice.js`, `RenderTotalAmount.jsx`, `N/course`, `E/controllers/payments.js` boundary and M06 tools. Add `N/commerce` ledger, webhook, fulfillment and reconciliation modules plus transaction views. Owner separately authorizes test integration after qualification.

**Demo and exit.** Approve exact terms, crash after capture, reconcile, repair only a verified missing line and refund an eligible line. Require one effect, conserved amounts and accurate case status with AI down. Freeze new writes on failure, retain durable receipts and reconciliation. Never revert a settled balance from backup.

## M10 · One application experience · 4 tasks · M

ADR-002/003/007 · Views, Stream, Migration. Edit `R/App.jsx`, dashboard, `ChatWindow.jsx`, account and all prior feature views, `N/graphql`, `N/chats`, `N/subscription` and compatibility routes. Complete `R/slices/assistantSlice.ts`, shared `BlockHost.tsx`, accessibility fixtures and remaining parity adapters. Owner reviews exceptions per capability. No new provider.

**Demo and exit.** Continue the same turn from panel to workspace to player using keyboard. Recover durable status after losing the stream. Show measured browser checks and conventional parity. Revert UI and compatible route groups separately, with old writers fenced.

## M11 · Integrated verification · 5 tasks · L

ADR-002/003/007–014 · Runs, Scores, Threats, Fit. Extend prior test suites, `ai-server/evaluation` and diagnostics. Add `tests/restore`, integrated journeys, benchmark reports and local recovery runbook. Owner reviews held-out evidence, resource misses and any exceptions.

**Demo and exit.** Repeat all five combined runs, force gates to fail, recover a clean copy and present criterion-level results and gaps. Keep failing integrations disabled and retain the last verified build. A blocked report is useful evidence but cannot close mandatory gates. Stop for separate Phase 7 authorization.

## Requirement ownership

Primary evidence owner per [historical parent](../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv), including rules. Ranges expand the last three digits inclusively. Read the same milestone's task set and [test row](IMPLEMENTATION_VERIFICATION_PLAN.md#milestone-evidence) together. Apply cross-cutting requirements from first use across all rows. Preserve [revision 1](../requirements/reconciliation/DECISION_REGISTER.md) and the [design crosswalk](../design/integration/FINAL_TECHNICAL_DESIGN_REVIEW.md#coverage-crosswalk). Ownership means planned traceability only. Split compound checks in the future evidence record. The responsible milestone must report missing coverage. Of 429 parents, 387 carry P0, mixed or business-rule obligations and 42 are solely P1/P2.

| Owner | Primary parent IDs |
| --- | --- |
| M01 | FR-AS-007–008, FR-FE-001, FR-KI-002, FR-KI-017, NFR-001, BR-UA-001, BR-UA-007, BR-AS-002, BR-FE-007, BR-KI-003 |
| M02 | FR-UA-001–002, FR-UA-005–007, FR-UA-011–012, FR-MP-001, FR-EO-002, FR-EO-014, FR-EO-017, FR-EO-019–022, FR-AS-001–005, FR-AS-009–010, FR-AS-020–021, FR-AS-023, FR-FE-003–005, FR-FE-022, NFR-002–007, NFR-017–018, NFR-022, BR-UA-002–003, BR-UA-006, BR-UA-008–009, BR-EO-003, BR-EO-007, BR-EO-009–010, BR-EO-013, BR-AS-001, BR-AS-004, BR-NFR-003–004 |
| M03 | FR-KI-001, FR-KI-003–008, FR-KI-011, FR-KI-014–016, FR-KI-018–021, NFR-KI-001–008, NFR-KI-010–012, BR-KI-001–002, BR-KI-004–005, BR-KI-007–012, FR-AS-011, NFR-008 |
| M04 | FR-CD-001–002, FR-KI-009, FR-KI-012–013, NFR-KI-009, FR-EO-004–005, FR-EO-015–016, FR-EO-018, FR-FE-021, NFR-013, BR-CD-001–006, BR-EO-012, BR-EO-014, BR-EO-017, BR-AS-005 |
| M05 | FR-CD-003–014, BR-CD-007–017, FR-KI-010, BR-KI-006, FR-EO-006–007, FR-AS-012, FR-FE-007–012, BR-FE-008, NFR-011, BR-NFR-005 |
| M06 | FR-UA-003–004, FR-UA-008–009, BR-UA-005, FR-CS-001–016, BR-CS-001–020, FR-EO-001, FR-EO-003, FR-EO-009–010, FR-AS-006, FR-AS-014–016, BR-AS-003, BR-AS-006, FR-FE-016–017, BR-FE-004 |
| M07 | FR-MP-002–014, BR-MP-001–014, FR-EO-012–013, FR-AS-013, BR-AS-010, FR-FE-020, NFR-012, BR-NFR-006 |
| M08 | FR-AT-001–012, FR-AT-019, FR-AT-025, BR-AT-001–018, FR-EO-008, FR-AS-018, FR-FE-013–015, NFR-014 |
| M09 | FR-TA-001–032, BR-TA-001–023, FR-EO-011, FR-AS-017, FR-FE-018–019, NFR-010, BR-UA-004, BR-EO-005, BR-EO-015, BR-FE-001, BR-FE-010, BR-NFR-002, BR-NFR-008 |
| M10 | FR-FE-002, FR-FE-006, FR-FE-023–025, BR-FE-002–003, BR-FE-005–006, BR-FE-009, FR-AS-019, BR-UA-010, NFR-016 |
| M11 | FR-EO-023, BR-EO-001–002, BR-EO-004, BR-EO-006, BR-EO-008, BR-EO-011, BR-EO-016, BR-EO-018, FR-AS-022, BR-AS-007–009, NFR-009, NFR-015, NFR-019–021, BR-NFR-001, BR-NFR-007 |
| Deferred | FR-UA-010, FR-CD-015–018, FR-AT-013–018, FR-AT-020–024, FR-CS-017–022, FR-TA-033–039, FR-MP-015–020, FR-EO-024–027, FR-AS-024, FR-FE-026, FR-KI-022 |

Deferred rows remain P1/P2 for later selection with owner approval. For mixed parents plan only P0 criteria now. Keep higher-priority prerequisites distinct from enhancements such as periodic reconciliation, richer diagnostics, feedback and advanced analytics. M09 revisits financial support and M11 reruns every domain. Neither creates a second owner for the same parent.
