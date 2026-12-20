# Phase 3C learning guide

**Owner walkthrough · Confirmation pending.** Start with what the source does. Then use the [consolidated diagram](CONSOLIDATED_SYSTEM_ARCHITECTURE.md) to explain the accepted design. No model, deployment, payment or performance claim here has runtime proof.

## Read the code first

1. Compare [dev and dev2](../../package.json#L42-L45), [BASE_URL](../../src/services/apis.js#L1) and [Nest startup](../../nest-server/src/main.ts#L19). Explain why launching Nest does not choose the browser's destination. [ADR-002](adr/002-conventional-transition.md) makes compatibility a prerequisite for changing it.
2. Follow [ViewCourse](../../src/pages/ViewCourse.jsx) and [VideoDetails](../../src/components/core/ViewCourse/VideoDetails.jsx) to [getFullCourseDetails](../../nest-server/src/course/course.service.ts#L295-L334). Identify the course query and the user's progress query. Where would you need proof of the current grant before sending lesson content?
3. Follow [BuyCourse](../../src/services/operations/studentFeaturesAPI.js#L36-L92) to [verifyPayment](../../nest-server/src/course/course.service.ts#L519-L550) and [enrollStudents](../../nest-server/src/course/course.service.ts#L580-L617). Name the request-supplied values and each write that could succeed before a later failure. Compare [W5](END_TO_END_WORKFLOWS.md#w5-checkout-recovery-and-refunds).

## Explain one lesson question aloud

A student asks about a confusing example at a timestamp and requests practice. Trace this future path.

1. **React** supplies the question and lesson reference. **Nest** resolves identity, current access and allowed use. The browser cannot authorize itself.
2. **FastAPI** receives a short-lived task. **Agno** routes to the tutor and may ask discovery for prerequisites. One workflow bounds time, steps and permissions. **SQLite** preserves resumable work. It cannot prove a score or a purchase.
3. **Ingestion** has already staged reviewed timed evidence. **BM25** finds exact terms. **BGE and Qdrant** find similar meanings. **RRF** combines ranks without equating score scales. A simple reranker is the baseline. A cross-encoder earns its extra latency only through measurements.
4. **Neo4j and Cypher** can show why a prerequisite matters through reviewed hops. **SQLite adjacency** can serve the same revision on a smaller profile. Demonstrating Cypher still requires a real integrated answer.
5. **Mem0** can contribute an eligible preference only with consent. A qualified **Gemini** route may explain permitted excerpts. **Groq** is a separate candidate. If no route qualifies, offer authorized navigation or verified facts and disclose the missing explanation.
6. **Nest** rechecks each release and citation. It preserves the original practice item, validates grading and stores assistance separately. The learner chooses material changes to a saved plan. A revoked lesson can leave an owned score visible while hiding the question and solution.
7. **Evaluation** checks the actual outcome and supporting evidence. **Langfuse** traces approved, redacted execution and **RAGAS** measures applicable grounding quality. Neither can replace the business record or independently establish safety.

## Three interruptions to reason through

- **The assistant stops after checkout.** Nest retains accepted terms and reconciles provider evidence per line. A student can inspect status conventionally. Unknown capture stays unresolved. See [ADR-004](adr/004-business-authority.md).
- **The student forgets a preference while a response waits.** Stop affected use immediately. Recheck queued writes, summaries and restore. Preserve authorized attempts. See [ADR-005](adr/005-data-lifecycle.md) and [ADR-012](adr/012-personalization-memory.md).
- **The graph exceeds the machine's budget.** Schedule the integrated demonstration separately. Preserve the lean comparison and report missing evidence if combined testing fails. See [ADR-006](adr/006-operating-profiles.md) and [ADR-010](adr/010-educational-graph.md).

## Interview practice

| Question | A strong answer should cover |
| --- | --- |
| Why two backends for one developer? | Python tooling and restart isolation versus service authentication, RAM and operational effort. Explain why specialist processes add little here. |
| How can Nest call FastAPI and still avoid circular dependence? | Separate the relay from domain operations, reserve capacity and avoid recursive planning or locks across calls. |
| Why does payment verification need more than a signature? | Historical line binding, verified capture, repeated signals versus distinct charges, partial fulfillment and independent grants. |
| How would you prove GraphRAG improved the answer? | A missing prerequisite found through reviewed hops, matched controls, withdrawal, correctness, latency and cost. |
| Why can a correct quiz answer leave mastery uncertain? | Assistance, rubric confidence, original version, reassessment and incomplete evidence. |
| How can deletion be immediate when copies remain? | Logical exclusion, lineage, old-link denial, delayed purge, provider limits and restore checks. |
| Can 150 passing scenarios justify release? | Independent minima, overlap, held-out data, real integrations, adverse outcomes and critical vetoes. |

Finish by drawing the system from memory. Mark each authoritative writer, one failure per boundary and the evidence needed to reopen a blocked path. Compare with the [verification register](ARCHITECTURE_RISKS_AND_VERIFICATION.md). Only the owner can confirm learning.
