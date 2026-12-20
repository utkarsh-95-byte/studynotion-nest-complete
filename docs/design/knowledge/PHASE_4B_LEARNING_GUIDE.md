# Phase 4B learning guide

**Owner learning remains open.** Use the same synthetic timer example from [the overview](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) for each exercise. Begin on paper. Proposed paths below are relative to `ai-server/app/` unless marked Nest. Any live lab requires later authorization.

## First trace the existing application

Read [SubsectionService](../../../nest-server/src/subsection/subsection.service.ts#L19-L82), [getFullCourseDetails](../../../nest-server/src/course/course.service.ts#L295-L321), [VideoDetails](../../../src/components/core/ViewCourse/VideoDetails.jsx#L159-L188) and [updateCourseProgress](../../../nest-server/src/course/course.service.ts#L421-L455) in order. Draw the identifier passed at each boundary. Circle the missing checks for processing rights, playback, current membership and mastery evidence. Then follow [4A job claims](../foundation/AI_PERSISTENCE_AND_JOB_DESIGN.md#shared-job-lifecycle) through cancellation and restart.

## Lab sequence

### 1. Split an explanation without losing its source

Read [chunk recipes](INGESTION_PIPELINE_DESIGN.md#chunk-recipes), then sketch `ingestion/chunk.py::chunk`. Place a definition at tokens 390–420 of a 910-token lesson. Fixed windows of 400 with 60 overlap start at 0, 340 and 680. Mark the two windows touching the definition and the one containing it in full. Compare a recursive heading break and a semantic boundary. Carry through cue 07:25–07:43 and a PDF page 3 cross-reference as separate source units.

**Interview question** — Which identifiers and computations can survive a corrected transcript, a price change and a new tokenizer? Explain why a corrected “doesn't” can invalidate more than one chunk.

### 2. Encode and filter before ranking

Read [vector spaces](EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md) and `providers/local_embedding.py::embed`. Normalize (3,4) to (.6,.8). Against query (1,0), compare it with (.8,.6). Make the second vector an unauthorized preview and repeat. Compute raw storage for 10,000 × 384 float32 values, 15.36 MB before payloads and shadow copies.

**Interview question** — How can two 384-dimensional encoders produce incompatible indices? Walk through a server rollback after one course was withdrawn.

### 3. Derive BM25 and RRF

Follow [the five-row example](HYBRID_RAG_TECHNICAL_DESIGN.md) through `retrieval/lexical.py` and `retrieval/fusion.py::fuse`. Compute why repeated timer matches saturate. Verify that the lower SQLite cost wins. Calculate A and D reciprocal ranks. Then remove the dense list and identify which evidence disappears. Add an unauthorized row and explain why even IDF must stay isolated.

**Interview question** — What score information does RRF discard? When can an exact identifier beat a good paraphrase, and how would you detect a regression?

### 4. Decide when to pay the CPU cost of reranking

Recompute A and B with and without the lesson boost in `retrieval/rerank.py::rerank`. Verify the top gap against the trial .05 threshold. Pair-encode only the allowed prefix. Drop the last score to simulate timeout and show which ranking survives. Sketch overlapping sparse and dense spans on a single clock.

**Interview question** — If each child p95 passes, how could the request still miss four seconds? Identify which time belongs to authorization and queueing.

### 5. Read Cypher in both directions

Draw `stale_closure → closure → lexical_scope`. Add a second branch to lexical scope and an independent support for one edge. Trace [templates 1–4](NEO4J_GRAPH_SCHEMA_AND_CYPHER.md) in `graph/queries/`. Reverse mandatory edges for ordering. Compare a diamond with a true cycle. Apply template 6 to one support and recompute the surviving path.

**Interview question** — Why can neither a four-hop search nor a final LIMIT certify acyclicity or completeness? Explain the offline DAG check and online refusal rule.

### 6. Prove GraphRAG changed the answer

Trace `graph/evidence.py::augment` and `graph/paths.py::propose` in [the two-hop fixture](GRAPHRAG_RETRIEVAL_DESIGN.md). Make three columns for ordinary evidence, added proof and permitted conclusion. Remove the sheet on page 3 and rewrite the answer. Check that the user can still ask an ordinary lesson question.

**Interview question** — What trace would persuade you that Neo4j produced new evidence? Why is an identical adjacency answer useful but insufficient for the required demonstration?

### 7. Separate preference from evidence

Follow [memory admission](MEMORY_AND_PERSONALIZATION_DESIGN.md) through `memory/admission.py::apply` and `memory/context.py::recall`. Classify “use Python today”, “remember JavaScript examples”, “I know scope” and a verified assessment. Give two learners identical preferences. Disable one, then forget during an in-flight answer and restore yesterday's backup.

**Interview question** — Where is consent authoritative? Which records prevent a forgotten preference returning from a summary, and what remains available when personalization is off?

### 8. Grade an attempt and revise advice

Read [the rubric](ADAPTIVE_TUTOR_TECHNICAL_DESIGN.md) and compare proposed `tutor/rubric.py::assess` with Nest `learning/grading.service.ts`. Score an exact-set MCQ, a skipped item and a one-criterion explanation. Change the question after submission. Show what an assisted correct answer and a later independent error justify. Reject a proposed longer roadmap.

**Interview question** — Why is a valid JSON grade insufficient? Trace a corrected score through observations, history and a plan without recording another attempt.

### 9. Defend the evaluation

Read [the independent suites](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md). With three eligible relevant chunks and relevant hits at ranks 2 and 4 only, derive RecallGRAPHRAG_RETRIEVAL_DESIGN.md = 2/3, PrecisionGRAPHRAG_RETRIEVAL_DESIGN.md = 2/5 and reciprocal rank = 1/2. Assign gains 3, 2 and 1 and compute ideal versus retrieved DCG. For memory, two relevant returns and no other results give 100% returned precision yet 40% fixed PrecisionGRAPHRAG_RETRIEVAL_DESIGN.md. For grading, compare 1/2 and 2/2 on a three-level rubric and explain why absolute error and level agreement answer different questions.

**Interview question** — Which result blocks release even when relevance improves? Explain the separate roles of deterministic assertions, human review, real RAGAS, redacted Langfuse traces and measured p95.

## Owner checkpoint

Without prompts, trace one question from an instructor-approved clip to a cited answer, an assisted attempt and a proposed plan. Repeat with consent off and a revoked PDF. Identify which store owns each fact, where a stale write is rejected, which claims must disappear and which measurements remain missing. Record learning completion only on explicit owner confirmation.
