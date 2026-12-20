# Phase 3A learning guide

**Owner learning pending.** Use this guide to defend or challenge the [six accepted decisions](HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review). Start from code you can inspect, then reason about behavior the proposed system must prove. No application runtime behavior was established in this phase.

## 1. Trace the existing application before drawing services

Read in order on `dc43f29`.

1. Compare `dev` and `dev2` in [package.json](../../package.json#L42-L45) with [BASE_URL](../../src/services/apis.js#L1), [Express startup](../../server/index.js#L19) and [Nest startup](../../nest-server/src/main.ts#L19). Explain why starting Nest does not establish where a browser request lands. Check [1A-05](../audit/01_CORE_APPLICATION_AUDIT.md) for an incompatible subsection operation.
2. Read [AppModule](../../nest-server/src/app.module.ts) and find the course, progress and subscription modules. They share a release. A **logical module** owns a responsibility and limits who can change it. A **deployment unit** can be built, started and released separately. Counting Nest modules tells you little about server count.
3. Inspect [JwtStrategy](../../nest-server/src/auth/jwtstrategy.ts#L11) and [CourseService.getFullCourseDetails](../../nest-server/src/course/course.service.ts#L295-L321). Find where expiry is ignored and where the course is selected by ID. A later progress lookup scoped by user does not restrict the earlier course query. Explain why a tutor using that projection could disclose a paid lesson.
4. Trace [BuyCourse](../../src/services/operations/studentFeaturesAPI.js#L36) into the intended Nest path. Read [catpturePayment](../../nest-server/src/course/course.service.ts#L464), [verifyPayment](../../nest-server/src/course/course.service.ts#L519), [enrollStudents](../../nest-server/src/course/course.service.ts#L580) and the [cart reset](../../src/services/operations/studentFeaturesAPI.js#L234). The first method name reflects the source spelling. Identify which values come from the client and which evidence would establish capture, accepted line items and effective enrollment. Compare [1B-01/02](../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md).

## 2. Choose a boundary for a reason

A **modular monolith** can keep orders and enrollment in one independently released application while preventing arbitrary cross-module writes. An order module asks the access module to grant verified lines. Both can share deterministic policy and recovery. The code is still tightly coupled if every module updates the same records directly.

With **microservices**, order and access can release and scale independently. A timeout can now mean that access succeeded and the reply was lost. The caller needs durable evidence, repeat-safe effects and a way to reconcile. Splitting a class into two HTTP endpoints introduces this failure even on one laptop.

The [recommended hybrid](ARCHITECTURE_ALTERNATIVES.md) keeps business responsibilities together and isolates Python AI work. Try removing FastAPI from the diagram. Authorized playback, existing case status and order reconciliation should remain explainable. Now remove the retrieval module. The tutor should disclose missing evidence and withhold unsupported claims. This exercise exposes accidental runtime dependencies.

**Design pressure.** If transcription slows tutoring, first compare scheduled ingestion with interactive traffic under the same fixture. An independent worker becomes more attractive if contention persists or untrusted parsing needs stronger isolation. On a memory-constrained host another always-running process may worsen contention.

## 3. Choose communication by what must be known now

| StudyNotion question | Pattern and reasoning |
| --- | --- |
| Can this student view this excerpt now? | Synchronous scoped read. If the owner cannot confirm access, withhold the excerpt. Yesterday's event cannot authorize it. |
| How should a specialist request a price? | A direct call inside one process, or REST across the authority boundary. REST exposes a bounded business operation with a defined owner. |
| Can an admin screen request a subset of fields across related records? | GraphQL lets the client select a result shape. Every resolver still needs authorization and cost control. Compare the existing admin path with [1A-03](../audit/01_CORE_APPLICATION_AUDIT.md). |
| Would MCP replace REST? | MCP standardizes how a tool client discovers and invokes capabilities. An adapter could invoke the same Nest operation. Discovery cannot prove that a particular student approved a refund. A single internal consumer may gain little from a second interface. |
| Can a publication request wait for transcription? | Separate publication from AI readiness. A durable asynchronous job can resume after failure. A change event signals work and the job rechecks source version and rights. |
| What does a streamed response prove? | Only that a particular update arrived. Show safe partial text and progress. Require complete validated controls and authoritative state after reconnect. |

Synchronous calls force the caller to wait, making failures visible immediately. Asynchronous processing lets work outlive the caller and requires visible status, bounded retries and duplicate handling. Streaming gives incremental feedback while the final result remains unknown. These choices can coexist in one use case.

## 4. Reason through a partial purchase

Suppose a student checks out three selected courses and adds a fourth while checkout is open. The provider confirms capture. Nest can verify only two enrollments. The student closes the assistant and the callback arrives twice.

- **Authority.** The provider supplies payment evidence. Nest owns order correspondence, per-line fulfillment and cart changes. The assistant can explain a partial outcome. It cannot declare completion.
- **Consistency.** Repeated delivery of the same evidence must converge on the same outcome. A distinct second successful payment needs investigation. Keep the fourth item. Verify the missing line without asking for another charge.
- **Recovery.** Separate normal fulfillment from an assisted repair. Repair requires current eligibility, exact line evidence, refund and duplicate checks and affected-student confirmation. Reopen status from the business record after a chat deletion.
- **Trade-off.** A durable partial state costs more to design than a success flag. It gives a support operator evidence that distinguishes a missing grant from an unpaid order.

Follow `FR-TA-012`, `FR-TA-013`, `FR-TA-018`, `FR-TA-020`, `FR-TA-021` and `FR-TA-025` through the [ownership proposal](SERVICE_BOUNDARIES_AND_DATA_OWNERSHIP.md#human-decisions-and-financial-safety).

## 5. Separate identity, permission and approval

**Authentication** establishes who is calling. Nest authenticates the person. Each application also needs evidence of the other service's identity. A valid FastAPI service identity alone says nothing about whose course it may read.

**Authorization** asks whether this actor, specialist and task may perform this action on this resource right now. Student A cannot use student B's conversation reference. A tutor cannot issue refunds. Instructor status does not establish ownership of an arbitrary lesson.

**Approval** records a person's informed decision about an eligible effect. If a price changes before initiation, the prior decision no longer covers the new terms. If role access disappears, even a fresh confirmation cannot grant permission. Compare `FR-AS-007` with `FR-AS-016` and [ADR-004](adr/004-business-authority.md).

## 6. Trace stale data and evidence

Draw a lesson, transcript, search result, graph edge, tutor answer, quiz and score. Mark which ones depend on source rights. Now complete a verified test refund and assume no independent grant. An old index may still contain the excerpt. Current checks must suppress the hit, playback, old link and protected answer immediately. A permitted owned score may survive. Repeat with another valid grant and explain why deleting the entire learner record would be wrong.

Then turn personalization off. The learner should still resume the conversation and submit an authorized attempt. Forgetting a preference additionally prevents later recall and replay. Trace what must be excluded before a backup can reopen. See [lifecycle cases](SERVICE_BOUNDARIES_AND_DATA_OWNERSHIP.md#when-derived-state-goes-stale).

## Acceptance conditions to explain

- Retain required Express functionality until the corresponding NestJS capabilities are verified and migration is safe.
- Use scoped REST by default for internal integration. Phase 3B may propose MCP or A2A where demonstrated benefits justify the added complexity.
- Scheduled workload profiles supplement representative integrated acceptance tests. Those tests remain required.

## Owner review exercises

- Reproduce the [communication diagram](HIGH_LEVEL_ARCHITECTURE.md#communication-view) from memory. Mark every point where a timeout could mean an effect already happened. Explain the safe next read.
- Defend a direct browser-to-AI stream against the proposed Nest relay. Identify the extra trust boundary and the latency measurement that could change your decision.
- Compare a graph-dependent prerequisite answer with a version using only lexical and dense retrieval. Which reviewed path, citation and ablation would show a genuine graph contribution?
- Explain why a 150-case planning inventory alone cannot demonstrate all suite minimums. Show how overlap, individual denominators, skipped cases and one cross-user leak affect release evidence.
- Pick one ADR, state the strongest alternative and name a result that would change your recommendation. Owner confirmation remains separate from engineering review.
