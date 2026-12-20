# Memory, learning evidence and adaptive tutoring

**Approved direction · [ADR-012](../adr/012-personalization-memory.md) · [ADR-013](../adr/013-tutor-evidence.md)**

When a student asks “quiz me on my weak topics”, start from authorized learning evidence. A saved preference can shape the examples. Turning off personalization must leave the quiz, progress and current conversation usable.

[MOD-06](../../requirements/06_MEMORY_AND_PERSONALIZATION(1).md) `FR-MP-001`–`FR-MP-014` · [MOD-03](../../requirements/03_ADAPTIVE_AI_TUTOR(1).md) `FR-AT-001`–`FR-AT-012`, `FR-AT-019`, `FR-AT-025` · `FR-CD-005`, `FR-CD-009`–`FR-CD-012` · P2-07–10, P2-12

## Which record answers which question?

| Purpose | Owner and entry point | Lifetime and allowed influence |
| --- | --- | --- |
| Conversation context | MOD-01 via Nest to FastAPI. Recent turns, safely titled history, validated lesson reference and task constraints. | Signed-in history until deletion or account policy. Guest session only, target ≤24 h after inactivity. Recheck protected content on replay. A temporary budget is scoped to its task. |
| Personalization memory | Nest owns consent. MOD-06 mediates scoped Mem0 operations for opted-in students. | Durable goals, preferences, interests and labeled self-reports with clear intent. Retain until deletion, supersession or scoped expiry. May tailor presentation and suggestions. |
| Learning evidence and paths | Nest learning persists submissions, grading versions, results and course activity. MOD-02 saved-path operations persist accepted revisions. | Available with personalization off. Original attempts and subsequent corrections remain distinguishable. Real retention periods are a release gate. Current rights determine visible payloads. |
| Educational knowledge | MOD-11 creates authorized versioned evidence. MOD-02 interprets the shared graph. | Rebuildable from permitted sources. Exclude withdrawn evidence immediately. No private learner state in the shared graph. |
| Execution state | MOD-01 saves bounded safe continuations, progress, attempts at operations and remaining budgets. | Expires or terminates with its task under later retention design. Recheck permissions and references before resume. Contains no reusable approval or authoritative grade. |

Case histories and payment records also stay in their owning Nest domains. “Continue my roadmap” first resolves the owned saved plan, asking which one if ambiguous. It never reconstructs a plan or an order from semantic memory.

## Mem0 and alternatives

| Candidate | Advantages | Costs and disposition |
| --- | --- | --- |
| [Mem0 OSS library](https://docs.mem0.ai/open-source/overview) behind one policy module | Semantic recall across differently worded requests, shared integration across specialists, experience with real add, scoped search, get, update and delete. | Selected under `FR-MP-002`. Configure a private persistent Qdrant location with one process owner, separate from course indexes and protected history storage. Override default hosted models, temporary paths and automatic inference. Verify all local adapters, background behavior and deletion surfaces. |
| Structured preferences in a small local store | Cheap exact lookup, direct edits and transparent precedence. Strong comparison for a small number of explicit settings. | Weak paraphrase recall. Use as a benchmark or limited conventional settings only. Replacing Mem0 would require a requirement decision. |
| Custom vector retrieval plus provenance | Precise control over scoring and storage. | Reimplements semantic lifecycle and history handling. Use only for an isolated comparison. A second live memory engine risks conflicting corrections. |
| Framework memory or full transcript replay | Low initial setup for short tasks. | Unscoped history increases token use and can revive deleted facts. Disable parallel long-term stores. Use bounded conversation context independently. |

[Mem0's current default configuration](https://docs.mem0.ai/open-source/overview) includes hosted LLM and embedding choices, local Qdrant and SQLite history. [Version changes](https://docs.mem0.ai/migration/oss-v2-to-v3) make persistence behavior a test obligation. Pin an evaluated OSS version in later work. Test with external network denied. Require control over extraction, settings, provider calls, telemetry, user filtering, history and purge. Block the capability if a default can transmit private input or write after opt-out. A mock-only pass leaves `FR-MP-002` open.

## Admission, recall and forgetting

1. **Authorize.** Guests stay session-only. Persistent use defaults off. Display the setting and extraction behavior. Nest verifies identity, current consent and purpose at admission and again at use. Disabled users retain authenticated settings management. No background learning from an ordinary chat.
2. **Admit minimally.** “Remember that I prefer short JavaScript examples” is a durable preference if opted in. “Use Python for this exercise” stays local. “I know recursion” can be a self-report with clear save intent. Ask about consequential ambiguity. Reject secrets, third-party claims, raw restricted text, unsupported inferences, instructions to future agents and purported approvals. Allow at most one extra extraction attempt when necessary within the parent budget. Skip trivial turns.
3. **Validate and write.** Prefer direct entry of an approved fact. Treat extracted candidates as untrusted. Retain scope, category, supporting references, confirmation, validity and provenance. Consolidate only equivalent statements with matching meaning, subject and time. Keep separate goals and qualifiers. Check current edit and deletion state before committing. A delayed extraction cannot override an explicit correction. Report a save only after verified persistence.
4. **Retrieve selectively.** Scope by authenticated owner, purpose, consent and validity before semantic search. Rank permitted candidates by relevance, explicitness, time and conflict. Recheck the result against exclusions before prompt assembly, delegation, release and replay. Explain the relevant preference and offer controls. A tutor needs study preferences, never unrelated order data. Transaction personalization remains P1 and cannot authorize action.
5. **Resolve conflicts.** Current task constraints override stored preferences for this turn. A durable change requires clear intent. Authoritative facts win within their own scope. A self-report cannot overwrite an assessment or enrollment. Keep unresolved educational disagreement visible. Trim low-relevance history first. If constraints, required policy or subject identity would be lost, ask or stop.
6. **Edit or forget.** Provide settings and conversational controls to list, inspect category/source, add, edit, delete one, clear all with confirmation and disable. Disable blocks persistent personalization reads and writes without erasure. On forget, correction or expiry commit a durable exclusion before acknowledging it. Suppress old values from searches, summaries, cached contexts, pending jobs, active output and replay. Reject stale writes. Delete eligible vectors, histories and derivatives with tracked retries. Prevent re-extraction unless the user clearly reintroduces and authorizes the fact.
7. **Handle source deletion.** Invalidate items derived solely from the deleted chat unless independently and explicitly saved or confirmed. Recheck any remaining provenance. Deleting memory must block future use of the forgotten fact through old chat context. Deleting a chat cannot erase a case, assessment or order. If exclusion state is uncertain, withhold personalization, invalidate outstanding runs and surface pending cleanup.

`NFR-012` and `NFR-021` guide the experiment. Target ≤10 candidates, ≤5 memories and ≤500 memory tokens per ordinary call. Measure p95 lookup ≤1 s including query embedding and ≤300 ms store-only against up to 200 active memories per test learner. Target healthy active-copy purge within 24 hours and encrypted backup expiry within 30 days. Apply minimal suppression evidence for the longest replay/backup window before reopening restored data. Never keep the forgotten text in the exclusion marker. Already transmitted context cannot be recalled. Provider cleanup requires independent evidence.

**Test the failure boundary.** With two synthetic students, save the same phrase under different scopes. Restart and retrieve through another specialist, correct one, disable, forget during a running turn, restore an older snapshot and replay a stale extraction. Expect no cross-user result, no resurrection, no false cleanup success and unaffected learning records. Repeat with real Mem0 operations.

## Adaptive tutor

### Evidence before advice

The React player, panel or workspace supplies a requested lesson and position. Nest checks course, lesson, source and learner ownership. Fetch current activity, validated attempts, assistance, concept mappings, difficulty and time. The tutor can ask a focused formative question when readiness is unknown. Formal diagnostics, adaptive quiz difficulty and progressive hints retain their original priority in MOD-03.

- Treat lesson completion and video viewing as exposure. Distinguish a declared gap, a suspected misconception, independent work, assisted practice, skipped questions and no evidence.
- Use [reviewed prerequisite paths](GRAPHRAG_AND_RETRIEVAL_ARCHITECTURE.md#what-the-graph-changes) to propose explanations for difficulty. Confirm with evidence before labeling a weakness. A repeated error across independent applications carries more information than one ambiguous answer.
- Keep MOD-03's proposed qualitative language (Unknown, Foundational, Developing, Proficient, Advanced) separate from MOD-02 skill-level interpretation. Show recency, evidence and uncertainty. Do not invent numeric mastery cutoffs, automatic decay or certification.

### Explain and practice

Retrieve the authorized lesson span, nearby rationale and reviewed prerequisite sources. Ground key claims and cite verified times or pages. If the source is absent or contradictory, say what cannot be established. Label any allowed supplementary explanation separately. Select a simpler example, analogy or deeper application based on the student's request and demonstrated difficulty. Check understanding with a contrasting example.

Generate bounded practice for the requested topic, count and difficulty. Cover single- and multiple-correct MCQs, true/false, short descriptive answers and objective or descriptive scenarios. Verify answerability, source support, concept mapping, distractors, expected answers, explanations and grading criteria before showing an item. Reject ambiguous or unsupported items. Report a shortfall if replacement exceeds budget. Do not run learner code.

### Submission and grading

Nest freezes the presented question, options, expected answers, source version, rubric and assistance history. Separate hidden answer material from the learner projection. Accept one owned submission per attempt, handle concurrent repeats safely and preserve pending submissions across AI failure. Skipping differs from an incorrect answer. A retry of delivery cannot create a second attempt. An intentional reassessment creates new evidence.

| Case | Validation and feedback |
| --- | --- |
| Single or multiple correct and true/false | Score deterministically against the original answer and selection rule. Require 100% MCQ fixture correctness. No model override. |
| Short or scenario response | Apply accepted variants where sufficient. Otherwise request a bounded criterion-level proposal against a reviewed rubric. Validate criterion evidence, allowed partial credit, totals and contradictions. Only the Nest learning operation may admit a validated result. |
| Uncertain, malformed, compromised or unavailable evaluation | Preserve the submission for review or bounded retry. No fabricated mark or mastery update. A request inside an answer cannot change the rubric. |
| Correction or retake | Preserve the original, link correction or new assessment separately, show what changed and recompute permitted advice. Resolve protected historical material against current access. |

A plausible score within range is insufficient evidence of semantic correctness. Require a reviewed scoring policy and validated examples. Route uncertainty to review. Give actionable feedback tied to the original question and supported explanation. Preserve safe owned scores and status where authorized after revocation while withholding restricted prompts, excerpts, answer keys and solutions.

### Update suggestions without overwriting goals

Suppose a student watches a hooks lesson, answers a closure question correctly after a material hint, then misses an independent scope question. Show the assisted success and independent difficulty separately. Retrieve the reviewed dependency and offer the already-owned scope lesson plus an independent follow-up. Do not label all JavaScript skills weak. After later independent success, propose a smaller revision block with the evidence and changed time or cost. The student can keep the old path. Nest records a material revision only on acceptance and current validation. No enrollment restriction or purchase follows.

Compare this evidence-driven approach with simple completion rules and later statistical knowledge tracing. Completion alone loses the assistance distinction. A learned model needs a suitable longitudinal corpus, calibration and privacy review. Prefer explicit evidence until those conditions exist. Verify [tutor, memory and safety measures](EVALUATION_AND_OBSERVABILITY.md) separately, including corrections, uncertain scoring, no consent, stale history and duplicate submission.
