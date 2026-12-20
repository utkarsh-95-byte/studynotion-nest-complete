# Service integration contracts v1

**Proposed · C1–C4.** [ADR-003](../../architecture/adr/003-communication.md), ADR-004/007/016, `FR-UA-002`, `FR-UA-008`, `FR-UA-009`, `FR-AS-006`, `FR-AS-008`, `FR-AS-014`, `FR-AS-016`, `NFR-003`–`NFR-007`. No public Python route or AI database grant.

## Wire rules

Propose `contracts/v1/{public.openapi.yaml,internal.openapi.yaml,events.schema.json,fixtures/}`. Define closed JSON schemas once, derive TS types, validate Nest and Pydantic input **and** output against the same fixtures. UTF-8 JSON only except [SSE](STREAMING_PROTOCOL_DESIGN.md). Reject unknown properties, repeated keys, coercion, invalid Unicode, excessive nesting (>8), duplicate query keys, >32 KiB command body or unsupported media. No file uploads here. Opaque IDs are case-sensitive `[A-Za-z0-9_-]{8,80}`. UTC instants use RFC 3339 with milliseconds and Z. Integers are nonnegative safe JSON integers. Optional fields are absent, never null unless specified.

Nest mints a fresh `X-Request-Id` per public attempt, returns it in body and header, maps untrusted trace input to a new internal trace, and assigns a stable `correlationId` per execution. Each private hop gets a new request ID and `X-Parent-Request-Id` plus `X-Correlation-Id` and `X-Deadline-Utc`. Use random opaque IDs, never credentials. Responses use `Cache-Control: no-store`. Log only safe identifiers and codes. Private identity and deadlines never come from the browser.

```ts
type Ref = string
type Context = { courseId:Ref, lessonId?:Ref }
type Start = { threadId:Ref, version:number, text:string,
  surface:"panel"|"workspace"|"player", context?:Context }
type State = "queued"|"running"|"waiting"|"interrupted"|"completed"|"failed"|"cancelled"
type Run = { executionId:Ref, threadId:Ref, correlationId:Ref, state:State,
  version:number, lastSeq:number, wait?:"clarification"|"approval", actionRef?:Ref }
type Thread = { threadId:Ref, title:string, version:number, updatedAt:string }
type Page<T> = { items:T[], next?:Ref }
type Reply<T> = { requestId:Ref, data:T } |
  { requestId:Ref, error:{ code:string, retryable:boolean, retryAfterMs?:number } }
```

Trim nonblank human input, preserve meaningful whitespace, count Unicode scalar values. Text 1–4,000, titles 1–100. Use a safe deterministic title such as “Lesson help” plus date on create. Never derive titles from restricted excerpts. Page limit 1–50, default 20. Bind expiring cursors to owner, sort and snapshot. Require `Idempotency-Key` (random UUID per intent retained across transport retries) on commands, including delete. Keep version checks separate from authentication.

## Browser → Nest → private FastAPI

Proposed Nest files under `nest-server/src/assistant/` are `assistant.module.ts`, `assistant.controller.ts`, `ai.client.ts`, `delegation.service.ts`, `internal.controller.ts` and `relay.service.ts`. Register in `app.module.ts`, bind internal routes only on the private listener and share the domain policy service. Public action decisions belong in `nest-server/src/actions/decisions.controller.ts`.

Public base `/api/v1/assistant`. For the following operations Nest forwards the same relative path and DTO under `/internal/v1/assistant` with a fresh scoped grant. Before forwarding a deletion, verify thread ownership and version with FastAPI, then serialize the exclusion against other Nest commands on that thread. Exclusion takes priority over concurrent updates. An unavailable ownership check returns 503 and leaves deletion unconfirmed. Private start adds server fields `executionId, correlationId, class: standard|complex`. Class is determined by trusted policy. Nest persists the mapping of actor, operation, key, digest and allocated IDs before forwarding, using a unique index on `(actor,operation,key)`. IDs stay stable on retry. FastAPI owns conversation content, run progress and command results.

| Method and suffix | Input and authorization | Success in Reply |
| --- | --- | --- |
| POST /threads | `{}`, current user or isolated guest session | 201 Thread |
| GET /threads | `?limit&cursor`, only own active threads, newest first then ID | 200 Page<Thread> |
| GET /threads/:t | Current owner, active thread | 200 Thread including version |
| GET /threads/:t/messages | `?limit&cursor` or initial `?executionId&baseSeq` for snapshot recovery, recheck source rights, increasing ordinal | 200 Page of `{ordinal,role:user\|assistant,text?,withheld:boolean,executionId}`, safe projection only |
| PATCH /threads/:t | `{version,title}`, active owner | 200 Thread with incremented version |
| DELETE /threads/:t | `If-Match: "version"`, owner. Nest records exclusion before asynchronous cleanup, blocks subsequent use even if AI offline. | 202 `{state:"excluded",cleanup:"pending"}` |
| POST /executions | Start with owned thread version and verified context, one open execution per thread | 202 Run after durable admission |
| GET /executions/:e | Current owner and active thread | 200 Run plus `snapshot` per stream contract |
| GET /executions/:e/events | `?after=0` or last applied sequence, read grant | 200 event stream outside Reply |
| POST /executions/:e/cancel | `{}`, owner. Persist cancellation and prevent further dispatch. | 200 Run including unchanged terminal if already settled |
| POST /executions/:e/resume | `{version,answer}` for clarification, `{version,actionRef}` after Nest decision, or `{version}` for recoverable interruption. Recheck wait type, ownership, outcome and budgets. | 202 Run, otherwise 409 stale or blocked |
| POST /executions/:e/feedback | `{rating:"up"\|"down"}`, owned visible answer only | 200 `{recorded:true}`, upsert once per owner/run |

The browser sends decisions **only to Nest** via `POST /api/v1/actions/:a/decisions` with `{version,termsRef,choice:"approve"|"reject"}` and command key. Nest validates live session, CSRF, required re-verification, exact actor, action, purpose, bound resources, unchanged terms, policy, expiry and single use with conditional commit and audit. Reject invalid eligibility before offering or accepting. Return `200 {actionRef,decision:"approved"|"rejected",version}` in Reply. This receipt cannot establish fulfillment. `GET /api/v1/actions/:a` returns owned `{actionRef,version,termsRef,expiresAt,status}` with status `pending|approved|rejected|expired|processing|unknown|succeeded|failed`. Render authoritative details through the issuing domain before enabling approval. No generic effect dispatch, raw amount edits or private decision endpoint. Unspecified action policies remain disabled for 4C.

**Example** for an authorized player request, `POST /api/v1/assistant/executions` with a new command key.

```json
{"threadId":"thr_demo01","version":3,"text":"Explain this example.","surface":"player","context":{"courseId":"course_01","lessonId":"lesson_02"}}
```

```json
{"requestId":"req_00001","data":{"executionId":"run_00001","threadId":"thr_demo01","correlationId":"corr_0001","state":"queued","version":1,"lastSeq":1}}
```

## Background control plane

Only a Nest module can submit work to FastAPI under `/internal/v1` at the paths below. Require mutual TLS, the same single-use delegation protocol with a Nest assignment as the subject, and command keys for writes. Actor-facing job routes stay with the owning Nest domain. The AI supervisor must reauthorize its durable assignment independently after admission. Use this control plane for approved AI work only. No AI job represents a financial obligation.

| Method and suffix | Input | Successful Reply data |
| --- | --- | --- |
| POST /jobs | `{jobRef,kind,sourceRef,revision,assignmentRef}` from a closed registry, positive revision and existing Nest assignment | 202 JobStatus after durable enqueue. Scope or revision mismatch rejected. |
| GET /jobs/:j | Authorize assignment and current visibility | 200 JobStatus |
| POST /jobs/:j/cancel | `{revision}`, current assignment and exact revision | 200 JobStatus once cancellation commits or current terminal status |

`JobStatus = {jobRef,revision,state,stage,attempt,updatedAt,code?}`. States match [job storage](AI_PERSISTENCE_AND_JOB_DESIGN.md#shared-job-lifecycle). Stage and code use registered safe labels. Never accept client paths, URLs, commands or arbitrary stage names. Duplicate jobRef with changed input returns KEY_CONFLICT, full queue BUSY. A job marked done conveys no permission to publish. Test duplicate enqueue, status after restart and cancellation in D2 and C2.

## Private authority and callbacks

Bind private ASGI and a separate private Nest listener in the same Nest process to loopback or isolated service networking. No browser ingress, redirects, public proxy mapping or wildcard CORS. Use mutual TLS with dedicated local trust, distinct per-environment service identities, exact peer names, validity and rotation checks. Private Nest accepts only the AI identity for its enumerated callbacks. FastAPI accepts only Nest. Validate actual socket identity, ignore forwarded identity headers. No bearer session, signing key, Mongo URI, payment credentials or browser cookies in AI.

Propose a **Nest-held opaque grant** sent as `X-Delegation` over mutual TLS. Nest stores only its digest and this binding, indexed by the digest of a random 256-bit handle. Never log, checkpoint or expose the handle.

```json
{"issuer":"nest","audience":"ai","actorRef":"student_A","sessionRef":"session_A","taskRef":"run_00001","purpose":"lesson_help","operations":["execution.start","access.check"],"resources":["thr_demo01","course_01","lesson_02"],"policyVersion":4,"expiresAt":"2026-12-20T12:00:30.000Z"}
```

1. Bind to authenticated principal or guest, AI service identity, exact initial method/path and normalized query, body digest, command key, request ID and root task. Maximum 30 s, capped by session and task expiry. Nest keeps the original allowed scope and session association. No model controls grant fields.
2. Before accepting any delegated request, including a stream or read, FastAPI calls `POST /internal/v1/delegations/consume` on Nest with the handle header and `{requestId,method,path,query,bodyDigest,key?}` from the original hop. Use SHA-256 of exact forwarded bytes including an empty body for GET. Compare all bound fields server-side. Nest checks the binding and current authority, consumes initial use atomically and returns the filtered binding above without sessionRef. Reject replay. This callback uses only service authentication plus handle and cannot trigger orchestration.
3. For callbacks present the consumed handle to its **issuer** as a lookup reference, never as a user token. Require a fresh hop ID and matching task, AI identity, allowed operation, resource and purpose. Deduplicate hop IDs in Nest through expiry. Recompute current rights and intersect with the original ceiling. Recheck before search, provider transfer, release and replay. No terminal status or permission from the caller is trusted.
4. `POST /internal/v1/delegations/renew` with `{taskRef}` while still valid returns a replacement handle in a private response header and narrowed binding. Install atomically, retire prior handle, deny expiry or changed authority. Serialize renewal, retry only safe reads with fresh hop IDs. On lost renewal, pause protected work. A new authenticated request is required after interruption or human wait. Each read, control or reconnect gets its own grant. Never keep an admission grant alive through a parked wait.

| Private REST on Nest | Closed input → success data | Guard |
| --- | --- | --- |
| POST /internal/v1/access/check | `{taskRef,resourceRef,version,use}` → `{allowed:true,version,projectionRef}` | Exact current scope, use ∈ search, model, release, history, playback. Ref is a locator only. Deny stale version. |
| GET /internal/v1/actions/:a/status | Task-bound action → same status projection as public read | No mutation. Resolve current actor, action-to-task link and visibility. |
| POST /internal/v1/jobs/authorize | `{jobRef,assignmentRef,revision,stage}` → `{taskRef,revision,uses,expiresAt}` plus short-lived job handle | Service identity and pre-existing Nest work assignment. No user impersonation. Issue only for registered stage and current rights, recheck at claim and use. |
| GET /internal/v1/exclusions | `?after=watermark&limit=50` → `{items:[{seq,kind,targetTag,revision}],through,head}` | Dedicated AI synchronization permission on service identity, no user grant. Contiguous opaque suppression deltas only. Missing history demands complete resync under closed access. |

For service-only job authorization and exclusion sync enforce fresh request ID, deadline ≤5 s, replay cache and endpoint-specific service permission. Keep callback capacity independent. Job handles use only the authorized job checks. No general-purpose database query or URL tool. Additional domain operations require explicit versioned contracts later.

```ts
interface AssistantPort {
  start(input: Start, ctx: VerifiedContext, key: string): Promise<Run>
  events(id: Ref, after: number, ctx: VerifiedContext): AsyncIterable<SafeEvent>
  cancel(id: Ref, ctx: VerifiedContext, key: string): Promise<Run>
}
interface DomainPolicy {
  check(ctx: VerifiedContext, ref: Ref, version: number, use: Use): Promise<Projection>
}
```

`VerifiedContext` is an internal validated binding with deadline and abort signal. `Projection` carries the checked version and projectionRef. See [FastAPI wiring](FASTAPI_COMPONENT_DESIGN.md).

## Failures, time and replay

```json
{"requestId":"req_00002","error":{"code":"STALE_VERSION","retryable":false}}
```

| HTTP | Stable codes | Caller action |
| --- | --- | --- |
| 400 / 413 / 415 / 422 | INVALID_REQUEST / TOO_LARGE / UNSUPPORTED_MEDIA / INVALID_FIELD | Correct input. Never echo raw data. |
| 401 / 403 / 404 | AUTH_REQUIRED / FORBIDDEN / NOT_FOUND | Reauthenticate or stop. Hide foreign and deleted IDs equally. Private credential faults map to public 503 DEPENDENCY_UNAVAILABLE. |
| 409 / 410 | STALE_VERSION, KEY_CONFLICT, INVALID_STATE / CURSOR_EXPIRED | Fetch current state. Never automatically repeat a decision. |
| 429 | RATE_LIMITED, QUOTA_EXHAUSTED | Honor Retry-After and matching retryAfterMs when known. |
| 500 / 503 / 504 | INTERNAL / BUSY, DEPENDENCY_UNAVAILABLE, CAPABILITY_DISABLED / DEADLINE | Status lookup first on unknown delivery. Retry only eligible transient failures. |

Use 30/90 s active parent deadlines. Separate bounded queue ≤5 s. For private ordinary calls cap connect at 500 ms and total at min(5 s, remaining), admission round trip ≤5 s, cancellation ≤1 s target. Convert trusted remaining UTC time to local monotonic deadline, subtract elapsed at each hop, reject stale or implausible clocks. Stream idle watchdog 10 s with grant renewal. Propagate abort signals to I/O. A disconnect ends delivery only. A cancel is an explicit command. On uncertain cancellation return 202 with `{executionId,cancellation:"pending"}` only after durable Nest receipt, show pending, recover status, deny further task grants once Nest records cancellation and forward the cancellation durably.

For command equality use a service-local keyed digest over a closed canonical JSON object containing operation, path, normalized DTO and preconditions. Sort object keys recursively, preserve array order, encode UTF-8 without extra spaces, omit transport metadata and keep a key version for comparison. Check actor and current access first, then existing key **before** stale-version checks. Same digest returns current safe representation or pending status, mismatch 409. On lost start response retry with the same key, fresh delegation and same allocated IDs. Persist key/outcome atomically with local effects. Keep keys throughout active or recoverable state. After deletion retain suppression and reject stale requests. No blind retry of unknown effects. One safe retry per operation, two total within [parent limits](FASTAPI_COMPONENT_DESIGN.md), subject to jitter and Retry-After.

Pin schema version 1 per stream. Add only negotiated optional capabilities within v1, publish incompatible changes under v2 alongside v1 until recorded consumers migrate. Reject unknown event kinds and unnegotiated fields. [Tests](FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md) require both directions and previous client fixtures.
