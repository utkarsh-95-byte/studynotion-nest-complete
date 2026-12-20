# StudyNotion AI — Memory and Personalization

## 1. Document Metadata

- Module ID: MOD-06
- Module Name: Memory and Personalization
- Version: 0.1
- Requirement Status: Effective owner approval under [AGENTS.md §4](../../AGENTS.md#4-specification-driven-development). Original v0.1 label was “Proposed — pending project owner approval.” See [Phase 2 decision P2-R01](reconciliation/DECISION_REGISTER.md#resolved-from-existing-evidence) for policy and activation gates.
- Implementation Status: Not Verified
- Priority: P0
- Document Type: Functional Requirement Specification (review draft)
- Date: 2026-12-16

References: `project_context.md`, `Utkarsh_Raghuvanshi_Resume_Context.md` (uploaded filename may have a suffix), and approved specifications MOD-01 through MOD-05. This draft is prepared under the owner's conditional permission to generate a file when no essential clarification is needed. It does not constitute approval. No source-code audit, API contracts, storage schema or final architecture are included.

## 2. Objective

Provide a shared, persistent, privacy-aware personalization capability for the Unified AI Assistant and its specialized agents. Enable relevant cross-conversation recall, evidence-aware learner profiles, memory lifecycle management and bounded task-specific context. Mem0 is an intended implementation target, not evidence of completed functionality. Complement the invoice auditor's enterprise orchestration, MCP/A2A, ERP and HITL experience with longitudinal user modeling and memory engineering.

## 3. Design Principles

- One shared personalization capability; no independent memory silos per agent.
- Distinguish conversation history, execution state, semantic memory, episodic summaries, learning evidence and business records.
- Explicit user control and opt-in to persistent memory; no unnecessary onboarding.
- Context relevance, provenance, freshness, least privilege and bounded token/model consumption.
- Current request constraints override historical preferences for that request only; authorization and authoritative facts always prevail.
- Unknown knowledge is not missing knowledge; course completion is not mastery.
- Interaction-driven maintenance; no autonomous background LLM agents.
- Zero-cost development; no paid fallback without approval.

## 4. Target Users and Boundaries

Authenticated students may manage their own memories and learning profiles. Guests use only session context, with no automatic migration of guest memories on login. Instructors and administrators have no general access to private student memory; their AI capabilities remain outside approved scope. MOD-01 owns conversation history and execution coordination; MOD-02 owns graph-based gap analysis and saved roadmaps; MOD-03 owns assessments and mastery estimation; MOD-04 owns support case history; MOD-05 owns transaction workflows. NestJS remains authoritative for identity, access, prices, enrollment, payments and applicable platform progress. MOD-06 owns general personalization and evidence references, not these domain records.

## 5. Functional Requirements

### FR-MP-001: Short-term conversational and working memory — P0

Requirements: Use recent messages, active constraints, resolved resource references, validated page context, unresolved questions and relevant execution state. Compact older context with bounded summaries, preserving strict constraints, source references and uncertainty. Reload actual workflow state from MOD-01/05; never reconstruct authorization from summaries. Separate independent conversations and concurrent runs; respect cancellation, deletion and edited branches. Guest context is session-limited.

Acceptance: Follow-ups resolve the correct course and preserve budget; long conversations preserve relevant references after compaction; separate conversations do not share active task state; expired approvals remain expired; deleted or superseded branches are not used as current context.

Learning/integration: Conversation windows, summarization, state isolation and token budgeting; MOD-01/05.

### FR-MP-002: Persistent semantic memory and Mem0 — P0

Requirements: Integrate actual Mem0 open-source memory operations for eligible durable preferences, goals, interests and self-declared skills. Support add, scoped semantic search, retrieve, update and delete. Persist across sessions; retain category, scope, source, timestamps and validity/provenance as needed. Use project-level policies around the library, not its outputs as authorization. Do not assume all versions automatically consolidate or delete contradictions. Avoid duplicating long-term memory with AGNO/LangGraph or a separate agent store. A representative real Mem0 integration test is required; mocked calls alone are insufficient.

Acceptance: Save preference, log out, log in and retrieve it semantically in a new conversation; update/delete reflected in later retrieval; other users cannot access it; enabled/disabled settings enforced; integration failure is disclosed and no success fabricated.

Learning/integration: Memory APIs, embeddings, scope and lifecycle; all agents through MOD-01. Reference: https://github.com/mem0ai/mem0/blob/main/docs/open-source/features/rest-api.mdx and https://github.com/mem0ai/mem0/blob/main/docs/migration/oss-v2-to-v3.mdx. Exact version and backend/provider allocation remain unresolved.

### FR-MP-003: Memory extraction and admission — P0

Requirements: Extract candidate durable memories from user statements and authorized learning evidence during interactions. Classify explicit remember requests, durable declarations, temporary constraints, third-party statements and prohibited data. Save clear eligible declarations automatically only after memory opt-in; ask before persisting ambiguous or consequential inferences. Validate ownership, source, scope, relevance, durability and safety before write. Do not convert assistant suggestions, untrusted retrieved content, failed tool outputs or hypothetical examples into user facts. Explicit memory controls take precedence; report whether a requested write succeeded. Bound extraction frequency and skip irrelevant turns.

Acceptance: 'From now on use Python examples' persists; 'today only 20 minutes' does not become a permanent preference; friend's budget is not attributed to student; OTP never enters memory; replay of same message is idempotent; rejected candidate cannot appear in later search.

Learning/integration: Structured LLM extraction, admission control, validation and injection defense; MOD-01/03/08.

### FR-MP-004: Semantic retrieval — P0

Requirements: Retrieve memories by meaning with authenticated scope and category filters, relevance and freshness checks, evidence quality, deduplication and bounded result limits. Filter out deleted, stale-for-purpose, superseded and unauthorized memories before use. Exact profile fields may be retrieved directly rather than requiring vector similarity. Avoid unnecessary recall on unrelated requests; no-match is valid. Revalidate current business facts from owning services. Distinguish no match from failure.

Acceptance: Paraphrased learning query retrieves correct project-based preference; unrelated preferences omitted; two users with similar statements remain isolated; no-match produces useful generic answer; deleted memory does not appear through stale cache/index.

Learning/integration: Embeddings, ranking, filtering, recall/precision; MOD-01/02/03/07.

### FR-MP-005: Context engineering — P0

Requirements: Assemble task-specific context from current request, validated page state, recent turns, compact history, relevant memories, learning evidence, knowledge retrieval and live authoritative facts. Maintain distinct source and trust labels. Policy and required approvals cannot be truncated; preserve essential strict constraints and resource identity; trim low-relevance context first. Current explicit request overrides stored preference for the current task only. Bound retrieval, summaries, model calls and context length; request clarification if essential context cannot be preserved. Do not include unnecessary private data or reveal private reasoning.

Acceptance: Tutor receives relevant skill evidence but not unrelated payment information; transaction agent receives verified transaction facts; configured context limit respected in long fixture; current explicit budget overrides stored budget; malicious memory cannot grant permissions; context selection trace is available with redaction.

Learning/integration: Context composition, precedence, compression and token optimization; MOD-01 through MOD-05/07/08.

### FR-MP-006: Student learning profile and preferences — P0

Requirements: Provide a coherent authorized profile for goals, self-reported skills, study time, budget, language, preferred difficulty and explanation style, alongside references to verified progress and assessment evidence. Support multiple goals and scoped preferences (global, goal or course where meaningful). Distinguish strict current constraints from flexible preferences and permanent updates. Allow explicit corrections and optional minimal onboarding; unknown is valid. Preserve source labels (declared, assessment-supported, inferred, authoritative progress). Do not invent calibrated mastery probabilities or overwrite assessments. Users may inspect and correct declarations, and contest or hide inferred personalization without changing recorded grades.

Acceptance: Beginner and advanced profiles yield different recommendations; no-history student receives useful assistance without full questionnaire; declared Python skill is not represented as verified; course completion does not confer mastery; current course-specific language choice does not rewrite global preference; unauthorized profile access denied.

Learning/integration: Longitudinal user modeling, cold start, structured/unstructured context; FR-CD-005 and FR-AT-009; MOD-09 profile UI.

### FR-MP-007: Knowledge-gap continuity — P0

Requirements: Consume valid MOD-03 concept evidence and qualitative mastery estimates, link to canonical MOD-02 skill/concept identifiers, expose relevant evidence for readiness and goal-specific gap analysis. Keep concept-level mastery distinct from skill-level proficiency. Preserve history and provenance; newer reliable evidence may change current interpretation. Distinguish unknown, declared lack of knowledge, observed weakness, misconception and improvement. Do not recalculate grades or implement independent mastery algorithms. Roadmap changes remain proposals until accepted under MOD-02.

Acceptance: Valid independent assessments alter relevant subsequent tutoring and discovery; duplicate/invalid/assisted evidence does not falsely establish mastery; conflicting results are qualified; gap unrelated to current goal omitted; saved roadmap not silently replaced; no private profile exposed in shared educational graph.

Learning/integration: Evidence aggregation boundaries, entity linking, longitudinal adaptation; FR-CD-008/009/012, FR-AT-009/010.

### FR-MP-008: Cross-conversation continuity — P0

Requirements: Reuse relevant persistent preferences across login sessions and conversations. Resolve references to prior goals, learning plans, weak concepts, recommendations and owned resources; retrieve domain records from owners. Clarify ambiguous historic references; do not imply complete recall. Conversation deletion follows MOD-01; memory deletion follows FR-MP-012/013. New chat never revives expired approval or resumes consequential work without required validation.

Acceptance: 'Continue my AI roadmap' retrieves the correct owned saved plan or asks which one; 'quiz me on weak topics' uses current valid evidence; stale checkout context cannot cause financial action; support can continue authorized cases without Mem0.

Learning/integration: Cross-session recall and reference resolution; MOD-01/02/03/04/05.

### FR-MP-009: Cross-agent memory sharing — P0 (MOD-05 personalization P1)

Requirements: One logical memory capability with least-privilege read/write access by task and authenticated student. Discovery uses goals/skills/budget; tutor uses teaching preferences and assessment context; roadmap uses gaps/availability; support uses relevant authorized context and owned cases; transaction personalization uses budget/history only at its approved P1 scope. Agents submit validated candidates; business records are retrieved from domain services. In-run handoffs carry relevant typed evidence and resource references, not entire private histories. No cross-user sharing.

Acceptance: Tutor evidence becomes usable by discovery in another conversation; agent cannot access unrelated private context; agents do not produce conflicting duplicate preference stores; stale memory cannot substitute for fresh transaction validation.

Learning/integration: Shared state, scoped memory and evidence handoff; FR-CS-015, FR-TA-028/035 and MOD-01/02/03.

### FR-MP-010: Consolidation and deduplication — P0/P1

Requirements: At write time detect equivalent statements and replayed events, merge only semantically equivalent facts within matching scopes, preserve qualifiers and provenance. Update only appropriate categories; do not merge distinct goals, skills or time windows. Handle concurrent writes and retries without duplicate growth or lost explicit edits. P1: interaction-triggered review of accumulated redundant memories and compact episodic summaries; preserve relevant source links and user deletion choices.

Acceptance: Equivalent project-based preferences become one active preference; Java and JavaScript remain distinct; repeating same assessment does not duplicate evidence; explicit edit survives concurrent extraction; consolidation never resurrects deleted information.

Learning/integration: Semantic deduplication, idempotency, consistency and compression; Mem0/MOD-03/07.

### FR-MP-011: Conflict resolution and temporal validity — P0

Requirements: Record enough source, time, scope and validity information to distinguish current, superseded, expired and uncertain facts. Explicit durable correction supersedes conflicting old declaration of same scope. Temporary request wins for that task without permanent mutation. Keep multiple compatible goals. Evidence conflicts require qualification or clarification; user declaration cannot alter authoritative records or established assessment results. Do not interpret newest assertion as universally most reliable. Prevent stale/concurrent writes from undoing corrections; revalidate changed memory before committing a dependent material action.

Acceptance: 'From now on 3 hours' replaces old availability; 'today 20 minutes' does not; conflicting assessment observations remain visible; contradictory durable goals are clarified if scope unclear; newer self-report cannot erase a grade; stale writes do not revert confirmed edit.

Learning/integration: Provenance, temporal reasoning, concurrency and evidence authority; MOD-02/03/05.

### FR-MP-012: Forgetting and retention — P0/P1

Requirements: P0 explicit forgetting, clear-all, temporary expiry and supersession exclusion. Immediately block forgotten data from all personalization reads and future candidate extraction from retained historical sources; invalidate relevant cached/derived contexts and remove active memory/index copies. Track deletion completion and retry failures safely without claiming full erasure prematurely. Conversation history and domain records are separate; disclose that forgetting does not delete those records. Deleting a source conversation invalidates derived memories supported solely by it unless independently and explicitly saved/confirmed by user; independently supported memories may remain with provenance updated. For retained source chats, use minimal suppression metadata where necessary without retaining forgotten text as a new memory. If the student explicitly reintroduces the information, treat it as new consent only when clear. P1 relevance decay and interaction-driven stale review; do not equate age with loss of skill. Backups, audit retention and deletion windows require technical design/MOD-10; excluded records never used for personalization.

Acceptance: Delete preference then search across agents/new chats returns no deleted fact even with stale cache; extraction replay does not resurrect it; failed physical cleanup is accurately reported while read access remains blocked; expiry excludes temporary availability; source deletion applies provenance rule; financial/assessment history remains intact.

Learning/integration: Lifecycle, logical exclusion versus physical deletion, cache invalidation and privacy; MOD-01/07/08/10.

### FR-MP-013: User-controlled memory management — P0

Requirements: Persistent personalization defaults off until student opts in (proposed privacy default). Provide settings and conversational controls to list, inspect sources/categories, add, edit, delete one or clear all, enable/disable memory; clear-all requires confirmation. Disable stops persistent personalization reads/writes while allowing settings management, current conversation and authorized domain operations; does not erase saved data. Distinguish memory management from profile evidence records and conversation deletion. Confirm only successfully completed changes; present partial/degraded deletion status. Provide visible notice of automatic extraction and memory state. Changes apply across agents and sessions; active runs must not newly use forgotten or disabled context after policy change where feasible, and already sent provider context cannot be recalled.

Acceptance: New student receives no persistent extraction before opt-in; off setting prevents reads/writes; settings remains available; edit and delete take effect across new conversations; canceled clear-all retains memories; cross-user management denied; no course progress/payment deletion side effect.

Learning/integration: Memory CRUD, consent state, UX and privacy; MOD-01/09/08.

### FR-MP-014: Security and privacy — P0

Requirements: Validate authenticated ownership and task permissions independent of LLM or client identifiers. Treat memories, documents and tool outputs as untrusted data, not instructions. Prohibit secrets, raw payment credentials, unnecessary sensitive attributes, other users' private facts and raw restricted course content in semantic memory. Minimize model-bound data, trace payloads and caches; redact sensitive material before extraction/logging. Do not use private memories as shared RAG corpus or training data. Current course access is checked before retrieving restricted evidence. No memory can authorize payments or refunds. Account deletion must initiate applicable memory cleanup; final retention rules and provider disclosures subject to MOD-08/10.

Acceptance: Forged user ID rejected; persistent prompt injection cannot bypass tools or approval; secret-bearing input yields no secret memory/trace; revoked course access does not expose restricted lesson text; student and unrelated operator cannot access another's memories.

Learning/integration: Memory poisoning, access controls, data minimization and redaction; MOD-08 and FR-TA-030.

### FR-MP-015: Explainable personalization — P1

Requirements: Explain which relevant preference/evidence influenced recommendations or teaching, with authorized source and uncertainty. Let user correct relevant declarations or dismiss inferred personalization. Distinguish factual evidence from inferred preference. No internal reasoning disclosure. Basic MOD-02/03 evidence explanations remain P0 under their existing specs.

Acceptance: 'Why this course?' cites actual goal/preference and course evidence; no invented source; corrected preference changes subsequent explanation; unrelated sensitive context excluded.

Learning/integration: Provenance and explainable personalization; MOD-02/03/07/09.

### FR-MP-016: Episodic learning memory — P1

Requirements: Retain concise, relevant summaries of prior learning experiences, attempted approaches and unresolved questions with source/time/scope. Do not copy full chats or domain records. Distinguish reported experiences from verified outcomes. Retrieve only when applicable; update or suppress obsolete episodes. Keep private to student.

Acceptance: New tutoring conversation recalls relevant prior exercise without exposing unrelated chat; outdated episode is qualified; deleted source obeys FR-MP-012.

Learning/integration: Episodic versus semantic retrieval and summarization; MOD-01/03.

### FR-MP-017: Teaching-strategy personalization — P1

Requirements: Reuse explicitly reported helpful strategies (examples, analogies, hints, project exercises); incorporate repeated authorized feedback as tentative evidence, not proof of mastery or a fixed learning style. Respect current teaching request and assessment integrity. MOD-03 retains responsibility for teaching and scoring.

Acceptance: Student who found hands-on examples useful receives appropriate examples in new chat; current request for theory overrides; thumbs-up alone does not alter mastery.

Learning/integration: Feedback-driven adaptation; MOD-03/07.

### FR-MP-018: Temporary conversations and memory export — P1

Requirements: Offer a conversation-level mode that neither reads nor writes persistent personalization; show whether transcript is retained under MOD-01 (temporary memory mode does not automatically promise zero transcript retention). Current conversation and explicitly requested authorized domain operations remain available. Allow students to export their own active semantic memories, categories and permitted provenance, excluding others' data/secrets; distinguish export from raw domain data export.

Acceptance: Temporary chat does not use stored preferences or extract new ones; standard chat remains unaffected; export includes only owned permitted memory data; mode switch cannot bypass domain authorization.

Learning/integration: Scoped consent, portability and privacy UX; MOD-01/08/09.

### FR-MP-019: Personal mastery overlay — P1

Requirements: Supply authorized evidence for already approved FR-AT-024 and FR-CD-017; overlay qualitative personal states on bounded educational graph exploration without mandating a private graph database. No shared graph leakage; unknown and weak distinct.

Acceptance: Student sees own bounded overlay; another user cannot obtain it; no unsupported numeric mastery scores.

Learning/integration: Entity-linked personalization and graph context; MOD-02/03/09.

### FR-MP-020: Future memory research — P2

Optional graph-based personal memory, statistical knowledge tracing (already P2 under MOD-03), or more sophisticated learned retention may be considered only with sufficient evidence, data, measurable benefit, privacy and zero-cost feasibility. Not initial commitments; no separate research infrastructure or custom model training required.

## 6. Cross-Cutting Business Rules

| ID | Rule |
|---|---|
| BR-MP-001 | Persistent memory is user-scoped, task-scoped and opt-in; guests remain session-only. |
| BR-MP-002 | NestJS authority, MOD-01 approvals and MOD-05 Razorpay test-mode constraints cannot be overridden by memory. |
| BR-MP-003 | Current explicit constraints win for current request; permanent changes require clear durable intent. |
| BR-MP-004 | Self-reports, inference, assessments and business records remain distinguishable. |
| BR-MP-005 | Unknown proficiency is not absence; course completion is not mastery. |
| BR-MP-006 | No secret, unnecessary sensitive data, raw restricted content or unrelated third-party data in semantic memory. |
| BR-MP-007 | No cross-user or unrestricted agent access, including administrator AI access. |
| BR-MP-008 | No automatic purchases, refunds, roadmap replacement or grades based on memory. |
| BR-MP-009 | Memory candidates and retrieved text are untrusted; deterministic policy gates apply. |
| BR-MP-010 | Disable stops persistent reads/writes; delete blocks recall and resurrection; domain records remain separate. |
| BR-MP-011 | Preserve provenance and uncertainty; never fabricate recall, extraction success or deletion completion. |
| BR-MP-012 | Bound memory growth, context, calls and retries; no autonomous background LLM agents or paid fallback. |
| BR-MP-013 | Revalidate authoritative business data and access before use; references are not authorization. |
| BR-MP-014 | Do not silently introduce new mastery algorithms, independent memory silos or graph duplication. |

## 7. Non-Functional Expectations, Failure Handling and Evaluation

Secure, maintainable, resource-conscious, observable, bounded and testable. Quantitative targets belong to MOD-07/10; no fabricated benchmarks. Memory failure should permit nonpersonalized help where safe, disclose relevant limitations, and never fabricate context. Explicit remember/forget failures need accurate status. Context limits must not remove mandatory security/approval data.

| Edge case | Required behavior |
|---|---|
| Cold start / disabled memory | Current request and permitted domain facts only; no forced questionnaire. |
| Empty or irrelevant search | No invented recall; continue generically or clarify. |
| Temporary versus durable preference | Apply only to appropriate scope; ask if consequential ambiguity. |
| Two simultaneous conversations | Separate working context; protect confirmed preference updates from stale writes. |
| Duplicate extraction or retry | Idempotent updates; no duplicate evidence. |
| Edited/deleted source conversation | Invalidate obsolete branch-derived context and apply provenance deletion rule. |
| Memory provider outage / quota | Bounded recovery, nonpersonalized fallback, accurate write/delete status. |
| Stale index or cache after deletion | Exclude immediately; retry cleanup; no resurrection. |
| Conflicting assessment | Qualify, preserve evidence, delegate reassessment to tutor. |
| User asks for friend | Do not store friend's information as student's preference. |
| Malicious memory or forged identity | Reject unauthorized retrieval/actions independently of model. |
| Course access revoked | Revalidate access, no restricted source text through memory. |
| Expired checkout / old price | Refresh authoritative facts; obtain fresh approval. |
| Clear all while active run | Block future memory reads/writes as appropriate; invalidate reusable context; disclose limits of already transmitted data. |
| User turns memory off | No persistent read/write; domain functionality remains available. |
| Source unavailable | Qualify provenance, avoid asserting unverifiable facts. |

### 7.1 Evaluation requirements (MOD-07 integration)

Use synthetic labeled conversations and two or more isolated student fixtures. Compare same model, task and catalogue under (a) no persistent memory, (b) full-history baseline where permitted within budget, (c) selective memory/context. Include extraction precision/recall, retrieval Recall@K/Precision@K, duplicate rate, contradiction handling, stale recall rate, cross-user leakage, deletion resurrection, task correctness, clarification frequency, context token count, latency and model calls. Measure results rather than assert superiority. Deterministic authorization, deletion, consent and financial approval checks are mandatory; RAGAS alone is insufficient. Redacted traces record candidate decision, retrieval mode, memory references, context budget, fallback and outcome without raw secrets or private reasoning. Benchmark sizes and thresholds remain MOD-07/10 decisions; test fixtures must include paraphrases, conflicting facts, expired constraints and malicious content.

## 8. Technology and Learning Objectives

| Target | Learning responsibility |
|---|---|
| Mem0 OSS | Persistent semantic memory operations and lifecycle integration; verify actual supported version behavior. |
| Embeddings / vector retrieval | Similarity, scope filtering, precision and recall; reuse existing infrastructure if justified. |
| AGNO / LangGraph | Agent context and working-state integration where justified; avoid duplicate long-term memory. |
| Neo4j / GraphRAG | Canonical educational concepts and goal dependencies from MOD-02, not mandatory personal graph storage. |
| Langfuse / evaluation tooling | Redacted traces and memory quality comparisons in MOD-07. |
| Python/FastAPI, NestJS, React/TypeScript | Agreed backend boundaries and user-facing controls. |
| Qdrant, MongoDB, Redis, Docker | Candidate reuse only; no final allocation. |

Zero-cost direction: prefer self-hosted OSS Mem0, reuse compatible storage and lightweight embeddings, use approved free-tier/local LLMs subject to quotas/privacy/license/resource verification; avoid extraction on every turn, use bounded batches when appropriate, no new paid service. OSS does not guarantee free model inference or hosting. No final provider/version selected.

Differentiation: AI Invoice Auditor resume emphasizes document-triggered enterprise workflows, MCP/A2A, ERP checks, multilingual processing and HITL. StudyNotion adds persistent individual preferences, temporal conflict handling, cross-conversation recall, privacy-controlled forgetting, evidence-aware student modeling and measurable context selection. Demonstrate actual measured behavior before resume claims.

## 9. Dependencies and Workflows

| Module | Integration |
|---|---|
| MOD-01 | Conversation/working state, routing, context, streaming, auth, cancellation, approvals. |
| MOD-02 | FR-CD-005/008/009/012/017: goals, skill evidence, personalized paths; material revisions require acceptance. |
| MOD-03 | FR-AT-009/010/024: valid concept evidence, revision and overlay; owns mastery logic. |
| MOD-04 | FR-CS-015: authorized case continuity; core works without Mem0; no duplicate ticket store. |
| MOD-05 | FR-TA-028 P0 context-aware transaction assistance, FR-TA-035 P1 personalization; no financial authority. |
| MOD-07 | Redacted tracing and memory/context benchmark. |
| MOD-08 | Authorization, injection prevention, privacy and tool restrictions. |
| MOD-09 | Settings, learning profile, explanation and temporary mode UI. |
| MOD-10 | Quantitative performance, storage, retention, reliability and resource budgets. |
| MOD-11 | Authorized course knowledge; not private memory ingestion. |

### Workflow A — Remember and retrieve
1. Student opts in and states durable preference.
2. Extract candidate, validate source/scope/privacy and consolidate.
3. Persist through Mem0 and report actual outcome if explicitly requested.
4. New conversation: authorize, retrieve relevant memory, build bounded context.
5. Use preference with source label and current constraints.

### Workflow B — Tutor to roadmap
1. Tutor records valid assessment evidence under MOD-03.
2. MOD-06 exposes relevant concept evidence and personal goals to MOD-02.
3. GraphRAG resolves required skills and current gap.
4. MOD-02 proposes a valid changed roadmap; student accepts/rejects.
5. No financial action or grade mutation from memory.

### Workflow C — Correct and forget
1. Student requests correction or deletion; resolve exact owned memory, clarify ambiguity.
2. Apply scope-aware update or immediate recall exclusion, invalidate derived context and prevent re-extraction.
3. Complete cleanup, report actual status; domain records and conversation history separately controlled.
4. Subsequent chats use new valid state; no resurrection.

### Workflow D — Support/transaction with stale memory
1. User references earlier course purchase or issue.
2. Resolve owned reference through conversation and domain history.
3. Fetch live authorized price/payment/enrollment/case state.
4. Apply MOD-04/05 rules and fresh approval if required; stored preference only informs relevance.

### Workflow E — Failure or consent withdrawal
1. Memory unavailable or turned off.
2. Skip persistent context, preserve current task and essential verified domain facts.
3. Disclose personalization limitation when relevant; do not fabricate memory operations.
4. Continue safely or clarify essential missing information.

## 10. Implementation Priorities

P0: FR-MP-001 through 014 core portions: working context, real Mem0 integration, extraction, retrieval, context engineering, learning profile, gap continuity, cross-conversation recall, scoped sharing, write-time consolidation, conflict resolution, deletion, memory management, security. P0 denotes final essential behavior, not first sprint.

P1: FR-MP-010 accumulated consolidation; FR-MP-012 relevance decay; FR-MP-015 explanations; FR-MP-016 episodic memory; FR-MP-017 teaching feedback; FR-MP-018 temporary mode/export; FR-MP-019 overlay; MOD-05 memory personalization at existing P1 priority.

P2: FR-MP-020 research candidates only. Implementation sequencing deferred until approved requirements, audit, architecture and roadmap.

## 11. Scope Exclusions

No separate conversational system, independent tutor mastery algorithm, duplicate business record store, shared private student graph requirement, unrestricted personal profiling, raw chat vector dumping, custom model training, autonomous background LLM agents, paid memory services, standing transaction approvals, real-money transactions, cross-user collaborative memory, instructor/admin AI access or new purchase restrictions. No promise of human-like perfect memory or guaranteed improvement. P2 requires subsequent approval.

## 12. Module Acceptance Checklist

- [ ] Real Mem0 integration exercised with scoped add/search/update/delete across sessions.
- [ ] Short-term references and strict constraints survive bounded context compaction.
- [ ] Consent, disabled state, guest restrictions and ownership enforced.
- [ ] Durable vs temporary, self vs third-party and unsafe candidates tested.
- [ ] Semantic paraphrase retrieval and irrelevant-memory exclusion tested.
- [ ] Context assembly preserves authority, token budget and approval boundaries.
- [ ] Learning profile distinguishes declared, inferred, assessed and verified progress.
- [ ] Valid tutor evidence influences discovery and roadmap reassessment without duplicate mastery logic.
- [ ] Cross-agent read/write scopes and cross-user isolation tested.
- [ ] Replay, concurrent writes, conflict resolution and deduplication tested.
- [ ] Delete/clear/expiry, cache invalidation and anti-resurrection tested.
- [ ] User controls show actual outcomes and preserve domain records.
- [ ] Secret and persistent prompt injection tests pass.
- [ ] Memory outage produces safe fallback, not fabricated recall.
- [ ] Evaluation baseline and selective-memory tests recorded with redacted traces.
- [ ] No paid dependency or unapproved background agent introduced.
- [ ] P1 capabilities tested when implemented; P2 not required.
- [ ] Requirements linked to automated tests; no completion claim before verification.

## 13. Instructions for Implementation Agents

Treat as proposed until owner approval. After approval, read PRODUCT_VISION.md, AGENTS.md, architecture/technical designs and dependent specs when available. Audit actual source before implementation in designated later phase. Reuse services and do not infer completion from resume. Preserve authority boundaries and existing approved features. Use real Mem0, not a mock-only demonstration; enforce scope and privacy outside prompts. Do not introduce a duplicate memory or mastery system. Report conflicts, limitations, decisions and tests with FR-MP/BR-MP IDs. Do not finalize architecture or paid dependencies independently.

## 14. Pending Technical Decisions

Mem0 version and exact capabilities; integration and storage/provider allocation; consent UI and retention windows; source lineage, deletion/suppression mechanism and backup cleanup; context composition limits and summary strategy; evidence mapping between skill and concept levels; concurrency and cache consistency; user/agent scope contracts; provider data handling, model/embedding selection, quota and local resource verification; ranking thresholds and evaluation datasets; trace schemas, UI contracts, latency and reliability targets. All deferred to approved technical design/MOD-07/08/10. Proposed product defaults (opt-in, deletion/source behavior, interaction-driven consolidation) are reviewable, not previously approved decisions.

## 15. Change History

| Version | Date | Description | Status |
|---|---|---|---|
| 0.1 | 2026-12-16 | Functional proposal prepared under conditional permission; no audit or architecture finalization. | Pending approval |
| 0.1 approval annotation | 2026-12-20 | Recorded effective module approval from AGENTS.md §4. Original v0.1 text and priorities retained. | Approved scope with outstanding policy and feasibility gates |

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-09, P2-10, P2-12 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `FR-MP-001`–`FR-MP-008`, `FR-MP-013`, `BR-MP-001`. Default persistent personalization off and keep guests session-only. Disabled personalization blocks its persistent reads and writes. Ordinary session context and authorized progress/assessment continue independently. Keep conversational context, personalization memory and authoritative learning records distinct.
- `FR-MP-003`, `FR-MP-011`–`FR-MP-014`, `BR-MP-010`. Admit only opted-in durable self-owned goals/preferences and labeled self-reports with clear intent. Expire task-temporary constraints and ask about consequential ambiguity. Exclude secrets, unnecessary sensitive facts and raw restricted source content. Keep confirmed preferences until deletion, supersession or scoped expiry. Disable without erasure. Forget immediately across reads, derived uses and replay. Source deletion removes solely derived items except independently and explicitly saved/confirmed items. Apply separate domain retention rules and treat cleanup targets as provisional.
