# Adaptive tutor and assessment evidence

[4B boundary](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) · ADR-013 · P2-08–10 · [MOD-03](../../requirements/03_ADAPTIVE_AI_TUTOR(1).md) `FR-AT-001`–`FR-AT-012`, `FR-AT-019`, `FR-AT-025`, `FR-CD-012`, `FR-EO-008` · [T1–T5](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md).

## Lesson assistance

Use the existing player, panel and workspace Start contract. Nest verifies student, course, lesson, active source and allowed purpose every time. A requested timestamp is a hint. For player position propose a separately negotiated Nest PUT `/learning/context/:lessonId` with `{sourceRef,revision,positionMs,version}` returning `{contextRef,version}`. Check duration and bind to the current session, never mutate completion. A private task-bound read can include the last verified position only for that same lesson. On stale position ask for the relevant example.

```python
async def explain(ctx: RunContext, lesson: LessonSnapshot, need: Question) -> Answer: ...
async def generate_items(ctx: RunContext, spec: QuizSpec,
                         evidence: EvidenceSet) -> ItemBatch: ...
async def assess(ctx: RunContext, case: FrozenResponse) -> GradeProposal: ...
def recommend(profile: ConceptEvidence, graph: GraphEvidence) -> Advice: ...
```

Propose `ai-server/app/tutor/{context,items,rubric,advice}.py`. Nest `nest-server/src/learning/{learning.controller,items.service,attempts.service,grading.service,evidence.service}.ts` owns accepted records. No Python write access to business storage.

1. Fetch current activity, evidence, assistance flags and relevant course projections through POST private `/learning/snapshot` with `{taskRef,courseId,lessonId?,conceptRefs[]}` returning `{version,context?,completedLessonIds[],observations[],activePlanRef?}`. Limit each list to 20 with explicit incomplete marker, no unknown-as-failure. Validate owner, lesson scope and purpose. Keep current conversational requests separate from [opt-in preferences](MEMORY_AND_PERSONALIZATION_DESIGN.md).
2. Use [retrieval](HYBRID_RAG_TECHNICAL_DESIGN.md) to locate the current example and its justification. Check nearby spans from the same source revision and authorized prerequisite support. Cap excerpt length and cumulative disclosure across requests per actor, source and time window. Proposed pilot limit two brief quotes totaling 400 scalars per answer, 1,200 distinct quoted scalars per source per rolling hour. Detect sequential reconstruction and repeated paraphrase extraction, withhold on uncertainty. More restrictive rights prevail.
3. Answer with a short explanation, cited time/page, contrasting example and check question. For “why is the callback stale?” compare a captured render value with the next render. Ask which render created the callback. Offer a diagram description, simpler analogy, guided hint or deeper application based on requested style and evidence. Distinguish course-supported claims, supplementary material, graph facts and inferred difficulty. If evidence is absent, contradicts itself or cannot be checked, narrow, qualify or abstain.
4. If repeated confusion suggests lexical scope, use [GraphRAG](GRAPHRAG_RETRIEVAL_DESIGN.md) and offer one formative scope question. Lack of evidence is unknown. A suspected misconception needs confirmation. No forced diagnostic, code execution or autonomous plan changes.

## Proposed Nest records

Use immutable version rows or bounded embedded snapshots, unique keys shown in parentheses. Preserve original references, evidence digests and access-controlled payloads separately from learner-visible DTOs.

| Record | Key fields and constraints |
| --- | --- |
| `Item(itemRef,version)` | type, stem, option IDs/text, scenario, difficulty, conceptRefs, objective, source anchors and versions, approval status, hidden expected variant set or rubricRef/version, explanation, template/model revision. Index course + concept + state. |
| `Rubric(rubricRef,version)` | reviewed criteria IDs, levels with explicit point map, maxima, reference facts, accepted variants, contradiction rules, examples and review policy. Positive integer total. |
| `Quiz(quizRef,version)` | owner, ordered item versions, mode, feedback and assistance policy, source lineage, requested count, expiry if applicable. |
| `Attempt(attemptRef)` | owner, quiz snapshot digest, original item/order/options/keys/rubrics and authorized context, state, version, submittedAt, response digest and priorAttemptRef. Index owner + course + updatedAt. |
| `Response(attemptRef,itemRef)` | exact selected IDs or bounded text or skip, assistance events, assistance status and frozen submission version. No answer mutation after submission. |
| `Grade(attemptRef,itemRef,gradeVersion)` | basis, criterion scores, outcome, confidence status, supporting ranges, feedback, evaluator revision, validation, reviewer and supersedes. One current pointer per response. |
| `Observation(attemptRef,itemRef,conceptRef,gradeVersion)` | difficulty, independence, evidence type, time, result and validity. Index owner + concept + time. Only current validated grade participates once. |

Keep obligations and pending reviews durable in Nest. Check writes, version predicates and audit atomically. Protect original hidden keys from assistant history, listing, stream and diagnostics. When retention or withdrawal requires payload removal retain eligible minimal history and mark evidence unavailable. Never silently grade against a later replacement.

## Quiz preparation and lifecycle

`QuizSpec{courseId,lessonId?,conceptRefs[],types[],count,difficulty,mode}`. Trial batch 1–5, easy/medium/hard or mixed, practice or independent. Clarify larger requests and report shortfall. Cover single-correct, multi-correct, true/false, short descriptive and objective/descriptive scenarios. Balance recall, application and transfer. Prefer unseen validated items aligned to requested evidence. Generate missing items together using bounded schema-only generation, no tools, checked anchors and [4A budgets](../foundation/FASTAPI_COMPONENT_DESIGN.md).

- Validate exact support for keys, unique option IDs, plausible distinct distractors, one unambiguous task, required answer cardinality, explanation, concept mapping, difficulty and reviewed rubric **before** display. Reject duplicates, ambiguous variants, unsafe instructions, leaked answers or unsupported questions. Require designated review where deterministic verification is insufficient. Replace only within the parent budget, otherwise report fewer items. A generated reference alone cannot validate itself.
- Private Nest POST `/learning/quiz-proposals` takes `{taskRef,spec,items[],manifestRef}` and returns `{quizRef,version,acceptedCount,limitations[]}` after validation. Resolve references server-side. Admit only complete validated items to an owned draft. Keep within v1 body limit. Student review projection is `{quizRef,version,items:[{itemRef,type,stem,options?,difficulty}],mode}`. Never return key, rubric internals or revealing rationale early.
- Public Nest POST `/learning/attempts` takes `{quizRef,version,priorAttemptRef?}`, returns 201 `{attemptRef,version,state,quiz}`. Recheck availability, prevent duplicate active starts for one quiz and freeze the presented snapshot. GET `/learning/attempts/:id` returns authorized state, saved answers, allowed feedback and grading status. GET `/learning/attempts` pages owned history across sessions.
- PUT `/learning/attempts/:id/responses/:item` takes `{version,answer}` where answer is exactly one tagged choice set, text (1–2,000 scalars) or explicit skip. Return `{version,saved:true}`. Reject foreign options, duplicates, multiple values for single choice, invalid cardinality and blank masquerading as correct. Incomplete blanks require explicit skip before submission.
- POST `/learning/attempts/:id/help` with `{version,itemRef,kind}` returns `{version,assistance,helpRef?}`. Before releasing material help, Nest records it or refuses under independent mode. Check concurrent assistant channels and matching active items, including solution requests. If provenance is uncertain mark independence unknown. Never infer independence from client flags. Intentional practice after solution exposure remains assisted.
- POST `/learning/attempts/:id/submit` with `{version}` freezes saved answers under one conditional commit. Return `{attemptRef,version,state,gradedCount,pendingCount}`. Idempotent repeats return current state. A competing different submission conflicts. A disconnect leaves an owned recoverable draft or one frozen submission. Lost replies require status lookup. No second attempt on refresh.
- States `draft → submitted → grading → graded | review_pending`. Retain per-item pending, skipped, assisted and validated statuses. On interruption reconcile by frozen digest and grading version. No automatic zero for blocked items. Preserve partial feedback without reporting final totals until complete. Explicit retake creates a linked new attempt. P1 adaptive difficulty, timed mode and structured hints remain separate.

## Grading algorithm

```text
load frozen response and current permission
if skipped: record skipped, no misconception or independent evidence
if objective: validate type, compare selected ID set to frozen key
else if approved exact variant matches: use its reviewed criterion map
else: request one structured criterion proposal on the authorized frozen case
check all criterion IDs once, allowed levels, cited ranges and contradictions
derive points and outcome in Nest from the frozen map
hold on any unresolved conflict, insufficient evidence or unavailable policy
commit current grade + observations once by response digest and expected version
```

**Objective example.** For “Which two variables are in lexical scope?” with key `{opt_0001,opt_0003}`, reverse order earns full credit. Missing or extra selections earn zero on this exact-set item. Duplicate IDs are invalid. A true/false item uses exactly one option. No LLM override. Partial credit requires a predeclared reviewed scoring map.

**Descriptive example.** Ask why a delayed callback can read an old value. Rubric v2 awards one point for identifying closure over the original binding, one for explaining that another render creates a different binding. “It closes over the first render's value” supports the first criterion only. Award 1/2 if validated and ask what changes on re-render. “Every closure always reads the latest value” contradicts the reference and requires corrective feedback. Approved normalization handles whitespace and case only where meaning permits. Never strip negation or treat substring overlap as correctness.

Private POST `/learning/grading-input` takes `{taskRef,attemptRef,itemRef,version}` and returns `FrozenResponse{responseRef,digest,itemVersion,rubricVersion,answer,criteria,referenceSpans}` only after submission under an exact grading grant. Keep learner text as untrusted data. No other student's response, unrelated history or tools. Private POST `/learning/grade-proposals` accepts a scoped proposal and returns `{responseRef,state,gradeVersion?}`. Example internal proposal for the answer above, with half-open Unicode offsets.

```json
{"taskRef":"task_0021","responseRef":"resp_0012","digest":"digest_12","itemVersion":4,"rubricVersion":2,"criteria":[{"id":"crit_001","level":1,"ranges":[[0,39]],"referenceRef":"span_0042"},{"id":"crit_002","level":0,"reasonCode":"missing_binding_change","ranges":[],"referenceRef":"span_0043"}],"uncertain":false}
```

Validate exact case, rubric and model revision, criterion set, range bounds, meaningful support for each award, explicit rationale for omissions via a rubric-defined reason code mapped to criterion feedback, valid reference IDs and allowed partial points. Check contradictions, equivalent phrasing and consistency against reviewed examples. Nest recomputes totals. A well-formed JSON result alone cannot establish semantics. Begin with human validation for open-ended proposals beyond deterministic variants. Automate only within a separately validated scoring policy with measured agreement. Invalid, injection-affected, ambiguous or unavailable results stay review_pending. Retry only eligible bounded transient failures. Nest retains the submission even when AI is offline.

POST `/learning/attempts/:id/flags` with `{version,itemRef,gradeVersion,reasonCode}` returns `{reviewRef,state}`. Authorized review appends a correction referencing the original grade, explains the change and switches the effective pointer atomically. Retire superseded observations and recompute affected suggestions without double-counting. Maintain safe earned score and status after access loss where permitted. Withhold restricted questions, solutions, citations and explanations on history and replay.

## Concept evidence and adaptation

Group current validated observations by canonical concept, difficulty, application context, time and help status. Distinguish reported, inferred, assisted, independent and unknown. Use exposure only to choose familiar examples. Show evidence IDs, recency and conflicting observations. Trial qualitative mapping under review follows MOD-03 language.

| Evidence pattern | Provisional interpretation and next action |
| --- | --- |
| No reliable independent result | Unknown. Show self-report separately and offer a check. |
| Demonstrated basic recall, application unresolved | Foundational. Give a worked example then an independent application. |
| Partial or inconsistent independent application | Developing. Explain the specific error and retest in a different context. |
| Consistent independent application across distinct contexts | Proficient candidate. Offer transfer practice. |
| Repeated independent success on challenging unfamiliar tasks | Advanced candidate subject to evidence review. No certification. |

Keep weak evidence or unresolved contradiction visible instead of assigning a confident level. Do not promote from assisted success or demote by age alone. Repeated independent errors on a mapped concept justify focused revision. One wrong callback answer suggests a possible scope gap. A hinted success followed by an independent scope error warrants practice in an owned lesson. A later independent application can revise that hypothesis. Recompute on correction or new evidence. Keep broader MOD-02 skill estimates separate. Send an evidence-backed [proposal](GRAPHRAG_RETRIEVAL_DESIGN.md) with changes to order, time, cost and coverage. Only the student's current direct Nest acceptance replaces the saved roadmap. Progress and purchases remain separate.
