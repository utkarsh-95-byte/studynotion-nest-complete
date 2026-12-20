# Phase 4A learning guide

**Owner walkthrough · Confirmation pending.** Use the [foundation overview](FOUNDATION_TECHNICAL_DESIGN.md) as an index. For each exercise, label the current source observation, proposed guarantee and evidence still required. These are paper exercises using synthetic fixtures.

## 1. Follow one deletion from React to MongoDB

Read [NestedView.handleDeleteSubSection](../../../src/components/core/Dashboard/AddCourse/CourseBuilder/NestedView.jsx#L40-L49), [deleteSubSection](../../../src/services/operations/courseDetailsAPI.js#L246-L261), [Express Course.js](../../../server/routes/Course.js#L71), [Nest SubsectionController.remove](../../../nest-server/src/subsection/subsection.controller.ts#L75-L78) and [SubsectionService.remove](../../../nest-server/src/subsection/subsection.service.ts#L97-L124). Then sketch the proposed `compat/legacy.controller.ts` and `access/policy.service.ts` from [migration](EXISTING_APPLICATION_MIGRATION_DESIGN.md).

**Checkpoint** — Trace POST versus DELETE, the header and body, the shape React reads, parent linkage and two separate writes. Explain how a valid instructor with the wrong section should fail before unlinking. Draw the point where the old writer loses authority.

**Interview question** — If a proxy times out after Nest deletes the child, why is trying Express dangerous? A strong answer explains uncertain delivery, idempotent recovery, ownership epochs and rollback with post-cutover writes.

## 2. Explain why authentication cannot settle playback

Compare [JwtStrategy.validate](../../../nest-server/src/auth/jwtstrategy.ts), [RolesGuard.canActivate](../../../nest-server/src/common/gaurds/rolesgaurd.ts), [CourseService.getFullCourseDetails](../../../nest-server/src/course/course.service.ts#L295-L334) and [VideoDetails](../../../src/components/core/ViewCourse/VideoDetails.jsx#L185). Read the proposed `media/media.controller.ts` and [delegation sequence](SERVICE_INTEGRATION_CONTRACTS.md#private-authority-and-callbacks).

**Checkpoint** — Student A loses one paid grant while a second grant survives. Repeat after the publisher withdraws the source. Predict playback, next range, historical score, citation and queued answer for both cases. Distinguish loss of a learner's grant from withdrawal affecting all users.

**Interview question** — Why require both mutual TLS and a task grant? Explain which service is calling, whose rights it can exercise, how current policy can narrow them and why an expired stream cannot authorize a new request.

## 3. Separate commerce from the assistant

Read [BuyCourse](../../../src/services/operations/studentFeaturesAPI.js#L36-L96), [callback and cart reset](../../../src/services/operations/studentFeaturesAPI.js#L245-L261), [catpturePayment, verifyPayment and enrollStudents](../../../nest-server/src/course/course.service.ts#L464-L617) and [Express payments](../../../server/controllers/payments.js#L75-L101). Map each gap to proposed `commerce/provider-evidence.service.ts` or `commerce/fulfillment.service.ts`.

**Checkpoint** — Use two paid lines and kill the process after one grant. Draw the verified facts, outstanding obligation, eligible retry and cart merge. Repeat for a second **distinct** successful payment. Explain why the latter requires review.

**Interview question** — What does a checkout signature establish, and what still requires provider and database evidence? Cover capture, historical amounts, actor, duplicate signals, verified postconditions and independent Nest recovery.

## 4. Trace one execution across two runtimes

Start from [Nest AppModule](../../../nest-server/src/app.module.ts). Read [REST examples](SERVICE_INTEGRATION_CONTRACTS.md), then follow proposed `app/main.py → api/dependencies.py → execution/service.py → execution/workflow.py → state/runs.py` in the [FastAPI design](FASTAPI_COMPONENT_DESIGN.md).

**Checkpoint** — Start the lesson example twice with the same key. Change the text for a third attempt. Draw request IDs, one correlation and execution ID, distinct delegation handles and the conflicting digest. Explain which context survives an approval wait.

**Interview question** — How could an overloaded Nest relay deadlock an otherwise healthy assistant? Discuss separate callback capacity, avoiding re-entry, bounded queueing and releasing locks before I/O.

## 5. Reason about recovery and quotas

Read [job claim SQL](AI_PERSISTENCE_AND_JOB_DESIGN.md#shared-job-lifecycle), [quota writes](AI_PERSISTENCE_AND_JOB_DESIGN.md#quota-transactions) and [provider admission](LLM_PROVIDER_INTERFACE_DESIGN.md#zero-spend-admission). Future files are `state/jobs.py`, `state/quota.py` and `providers/admission.py`.

**Checkpoint** — Worker 1 holds fence 7, misses renewal and returns after worker 2 holds fence 9. Show the predicate rejecting worker 1. Next, crash immediately after marking a model attempt sent. Explain why a missing usage report cannot release tokens. Calculate whether two simultaneous reservations fit the same request and token windows.

**Interview question** — Which guarantees come from a unique index, a short transaction, a fence and an external reconciliation read? Explain why none alone guarantees a single external effect.

## 6. Recover an interrupted stream and measure it

Compare [human chat](../../../nest-server/src/chats/websockets/chat.gateway.ts) with [fetch and SSE](STREAMING_PROTOCOL_DESIGN.md). Sketch the future `src/services/assistant/reducer.ts` beside `nest-server/src/assistant/relay.service.ts`.

**Checkpoint** — Events arrive 1, 2, 2, 4. Identify the last applied cursor, recovery read and safe handling if access changed during the gap. Repeat when Stop crosses a completed order. Distinguish provider first token, visible content, progress and heartbeat.

**Interview question** — Why can all retrieval stages meet their p95 targets while combined latency fails? Draw overlapping spans, then calculate free disk after staging 15 GiB managed plus 15 GB media from 31.2 GiB. Explain what to refuse and which integrated tests remain required.

## Review exercise

Pick M4, C2, D2, P2 and S1 from the [test matrix](FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md#acceptance-matrix). For each, identify one invariant, the commit boundary, a failure injection, a forbidden observable result and the evidence that would justify acceptance. Keep the [3C verification register](../../architecture/ARCHITECTURE_RISKS_AND_VERIFICATION.md) open for the remaining ADR obligations. Reading this guide does not record learning completion or authorize 4B.
