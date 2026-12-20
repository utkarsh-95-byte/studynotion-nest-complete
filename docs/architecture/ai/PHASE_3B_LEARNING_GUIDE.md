# Phase 3B learning guide

**Owner learning pending.** These are reading and reasoning exercises. The approved flows await implementation and verification. No exercise requires installing packages, calling a model or touching a payment account.

Start with the [decision matrix](TECHNOLOGY_DECISION_MATRIX.md) and [six interactions](AI_ARCHITECTURE.md#six-planned-interactions). For each decision, explain the problem in the existing application, the approved control, the strongest alternative and one measurement that could change the choice.

## 1. Reconstruct the boundaries from source

Use the working tree based on `bdd5fcd`. Follow the functions in order. The [source audit](../../audit/CODEBASE_AUDIT.md) remains the evidence boundary.

1. Compare [`dev` and `dev2`](../../../package.json#L42-L45) with [the REST base URL](../../../src/services/apis.js#L1) and [Nest startup](../../../nest-server/src/main.ts#L19). Explain why starting the private AI process cannot settle which backend owns a browser request. Preserve the [Express transition condition](../adr/002-conventional-transition.md).
2. Read [`JwtStrategy`](../../../nest-server/src/auth/jwtstrategy.ts#L11), [`CategoryService.categoryPageDetails`](../../../nest-server/src/category/category.service.ts#L60-L122), then [`CourseService.getFullCourseDetails`](../../../nest-server/src/course/course.service.ts#L295-L321). Mark where publication, user identity and resource ownership are established or still need proof. A later progress lookup cannot authorize an earlier populated course result.
3. Trace [`SubsectionService.create` and `update`](../../../nest-server/src/subsection/subsection.service.ts#L19-L90) → [`VideoDetails`](../../../src/components/core/ViewCourse/VideoDetails.jsx#L159-L188) → [`updateCourseProgress`](../../../nest-server/src/course/course.service.ts#L421-L455). Explain what would allow a tutor to cite a time range, then what would justify a mastery estimate.
4. Trace [`BuyCourse`](../../../src/services/operations/studentFeaturesAPI.js#L36-L105) into the intended Nest flow through [`catpturePayment`, `verifyPayment` and `enrollStudents`](../../../nest-server/src/course/course.service.ts#L464-L633). Follow the client [`verifyPayment` and `resetCart`](../../../src/services/operations/studentFeaturesAPI.js#L245-L261). The unusual spelling of `catpturePayment` is in source. The reset at line 234 belongs to `verifySubscription`. Identify where exact order terms, capture and per-line completion would need proof.

## 2. Study decisions in dependency order

| Order and accepted ADR | Study focus | Explain using StudyNotion |
| --- | --- | --- |
| 1 · [016 Security](../adr/016-ai-security.md) | Authentication, resource authorization, purpose, approval, stale checks and indirect injection | A paid lesson contains text suggesting a refund. Trace the deterministic checks that deny it even if the detector says allow. |
| 2 · [008 AI state](../adr/008-ai-state.md) | Checkpoints, single-writer contention, stale work, idempotency and restore | Draw the order and the assistant wait separately. Delete the chat while checkout is pending. Identify what still needs reconciliation. |
| 3 · [007 Orchestration](../adr/007-assistant-orchestration.md) | Conditional workflows, explicit state graphs, delegation limits and cancellation | Compare a direct order-status lookup with discovery plus purchase. Identify where a model adds value and where a fixed operation suffices. |
| 4 · [014 Providers](../adr/014-model-providers.md) | Context limits, token accounting, privacy, retention, client eligibility and quota reservation | Explain how a 131k context model could reject a 9k request under an 8k-per-minute pool. Explain why a Gemini subscription cannot qualify the API and when a public launch requires fresh review. |
| 5 · [011 Ingestion](../adr/011-knowledge-ingestion.md) | ASR alignment, chunk boundaries, immutable versions, staged activation and deletion | Trace a corrected negation from transcript to graph evidence and quiz. Explain what must disappear immediately and what can be rebuilt later. |
| 6 · [009 Retrieval](../adr/009-hybrid-retrieval.md) | BM25, embedding compatibility, RRF, cross-encoders and filtered recall | Compare an exact framework name with a paraphrase. Calculate the [two-list example](GRAPHRAG_AND_RETRIEVAL_ARCHITECTURE.md#retrieval-plan) and explain a case where reranking loses the right result. |
| 7 · [010 GraphRAG](../adr/010-educational-graph.md) | Entity linking, directed dependencies, Cypher traversal, cycle detection and topological order | Draw the [closures example](GRAPHRAG_AND_RETRIEVAL_ARCHITECTURE.md#what-the-graph-changes). Remove one edge and predict which source, recommendation and claim should change. |
| 8 · [012 Memory](../adr/012-personalization-memory.md) | Semantic recall, opt-in, provenance, contradiction, logical exclusion and physical cleanup | Handle “use Python today” after saving a JavaScript preference. Then forget the preference during a run and restore an older backup. |
| 9 · [013 Tutor](../adr/013-tutor-evidence.md) | Evidence reliability, assistance, rubric versions, formative grading and uncertainty | Compare a hinted success with an independent miss. Explain why a corrected rubric requires new evidence and a roadmap change still needs acceptance. |
| 10 · [015 Evaluation](../adr/015-evaluation-observability.md) | Paired ablations, held-out data, denominators, judge calibration and tracing | Design a report where retrieval improves while one forbidden result still prevents release. Explain how incomplete telemetry affects confidence. |

## 3. Work through three design reviews

### A. One learner, two permissions

The learner opted out of persistent personalization but owns the course. The assistant sees a reference to an earlier quiz. Which evidence can it use? Now complete a synthetic refund with no independent grant and repeat.

A strong answer separates consent for preferences, ownership of the quiz record and current rights to protected question text. It allows an authorized safe score while suppressing restricted content and old links. Repeat with a surviving grant. See [the five stores](MEMORY_AND_TUTOR_ARCHITECTURE.md#which-record-answers-which-question) and [revocation cases](KNOWLEDGE_INGESTION_ARCHITECTURE.md#change-handling-and-recovery).

### B. An apparently successful checkout

Two courses are approved. The student adds a third while checkout is open. A test payment is captured, only one entitlement is verified and the browser closes. The same callback is delivered twice.

Draw the last durable fact before each interruption. Expect Nest to preserve the third item, suppress repeated effects, resolve the missing line and distinguish an outstanding partial state from success. Explain why a different successful payment needs investigation and why assisted repair needs a fresh, specific decision. See [effect ownership](AI_SECURITY_ARCHITECTURE.md#who-can-authorize-an-effect).

### C. A surprisingly good metric

The retriever returns two relevant memories and nothing else. The allowed list has five slots. A judge fails on two of twenty cases. An independent cross-user test fails.

Return precision is 2/2, fixed Precision@5 is 2/5 and judge coverage is 18/20. The unavailable cases remain open. The cross-user violation blocks acceptance regardless of those numbers. Use [independent gates](EVALUATION_AND_OBSERVABILITY.md#independent-gates) to explain why each denominator answers a different question.

## 4. Technical interview questions

1. Why choose a code-controlled workflow over unrestricted agent delegation? Which crash test would make you prefer LangGraph?
2. When would MCP tool discovery or A2A task exchange earn its additional trust boundary?
3. How can a filter applied after vector search damage both authorization and recall? How would you test hidden-source leakage?
4. Why can two 384-dimensional encoders require a complete reindex? How do you change models without mixing generations?
5. How do you distinguish a cycle from two paths sharing a prerequisite? What can you claim when traversal hits a bound?
6. Which experiment proves a graph changed grounding? How would you compare integrated Cypher with adjacency after an edge is revoked?
7. How do you prevent a delayed job or stale snapshot from restoring a withdrawn transcript or forgotten preference?
8. Why might a rubric have low normalized error and poor agreement on a critical criterion? Which result should the learner see?
9. How do you separate provider first-token latency, safety buffering and visible response latency? Which metric exposes a slow client?
10. How do you demonstrate payment recovery, trace loss and model refusal independently in one synthetic journey?

## Review checkpoint

For each ADR, explain the accepted direction and any fallback conditions. Name one unresolved risk, a representative verification case and what evidence would reverse your position. The owner records learning confirmation separately from decision approval. [Project status](../../development/PROJECT_STATUS.md) retains the outstanding gates. Phase 3C needs separate authorization.
