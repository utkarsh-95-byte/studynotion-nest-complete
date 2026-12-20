# Assistant stream protocol v1

**Proposed · S1–S3.** [ADR-003](../../architecture/adr/003-communication.md), ADR-005/016, `FR-UA-007`–`FR-UA-009`, `FR-FE-003`–`FR-FE-006`, `FR-FE-019`, `FR-FE-022`–`FR-FE-024` and `NFR-003`. A single execution survives movement between the panel, workspace and player.

## Transport selection

| Option | StudyNotion fit | Cost |
| --- | --- | --- |
| Native EventSource over SSE | One-way updates and built-in reconnect, suitable for cookie-only sessions | Limited custom request headers during the bearer transition. Automatic retries complicate explicit session renewal and controlled snapshot recovery. |
| WebSocket / Socket.IO | Useful for bidirectional human chat, already present in [ChatWindow](../../../src/pages/ChatWindow.jsx) and [gateway](../../../nest-server/src/chats/websockets/chat.gateway.ts) | Requires separate connection state, replay and per-message authorization. Room broadcast cannot isolate an assistant execution by itself. |
| Fetch ReadableStream with SSE framing | One-way typed events, HTTP status and auth headers, explicit abort, reconnect and backoff | Client must parse frames across arbitrary byte boundaries, enforce caps and track cursor. |

Choose **fetch over HTTPS with SSE framing** on both relay legs. Start with [POST /executions](SERVICE_INTEGRATION_CONTRACTS.md), then `GET /api/v1/assistant/executions/:e/events?after=N` with `Accept: text/event-stream`. Nest opens the corresponding private stream. Commands, decisions and feedback use separate authenticated REST calls. Never put credentials or provider payloads in URLs. Use `Content-Type: text/event-stream; charset=utf-8`, no-store, no-transform, disable buffering and compression for this route and flush each complete frame. Verify actual delivery through any proxy.

```mermaid
sequenceDiagram
  participant U as React
  participant N as Nest relay
  participant A as FastAPI
  U->>N: Start with command key
  N->>A: Scoped start
  A-->>N: Committed run and cursor
  N-->>U: 202 executionId
  U->>N: Subscribe after 0
  N->>A: Authorized read after 0
  A-->>N: Committed safe candidate and lineage
  N->>N: Recheck scope and inspect projection
  N-->>U: SSE 1..k
  U->>N: Reconnect after k
  N->>A: Fresh grant and cursor
  alt Current and replayable
    A-->>N: Events after k
    N-->>U: Revalidated events
  else Stale or withdrawn
    N-->>U: Reset or deny and discard protected buffers
  end
```

## Typed envelope

Propose `contracts/v1/events.schema.json`, `src/services/assistant/{stream,events,reducer}.ts`, `nest-server/src/assistant/relay.service.ts` and `ai-server/app/execution/events.py`. Closed union, one execution-local sequence. Same ID and type across relay. Private candidates also carry internal lineage outside the public envelope. Strip lineage after authorization.

```ts
type Stage = "started"|"intent_identified"|"capability_started"|"retrieval_started"|
  "retrieval_finished"|"tool_started"|"tool_finished"|"generating"|"resumed"
type Payload = {
  accepted: {state:"queued"}
  progress: {stage:Stage, labelKey:string}
  text: {messageId:string, part:number, text:string}
  block: {messageId:string, blockId:string, schemaRef:string, value:unknown}
  clarification: {question:string, version:number}
  approval: {actionRef:string, termsRef:string, version:number, expiresAt:string}
  error: {code:string, retryable:boolean}
  cancelled: {partial:boolean}
  failed: {code:string, partial:boolean}
  completed: {messageId:string, quality:"full"|"degraded"|"partial"}
}
type SafeEvent = { [K in keyof Payload]: {
  v:1, executionId:string, correlationId:string, seq:number, at:string,
  type:K, data:Payload[K]
} }[keyof Payload]
type Snapshot = { baseSeq:number,
  messages:Extract<SafeEvent,{type:"text"|"block"}>[],
  withheld:boolean, historyRequired:boolean,
  pending?:Extract<SafeEvent,{type:"clarification"|"approval"}>,
  terminal?:Extract<SafeEvent,{type:"completed"|"failed"|"cancelled"}> }
```

```text
id: 2
event: progress
data: {"v":1,"executionId":"run_00001","correlationId":"corr_0001","seq":2,"at":"2026-12-20T12:00:01.000Z","type":"progress","data":{"stage":"retrieval_started","labelKey":"searching_lesson"}}

```

Each frame ends with a blank line. Require decimal `id == seq`, `event == type` and one JSON data line. Decode UTF-8 incrementally, support LF and CRLF across reads, reject invalid sequences, conflicting fields, unsupported versions or oversized frames (>32 KiB). A truncated final frame is never committed to the client cursor. Heartbeat comments `: keepalive` every ≤5 s during silence carry no ID or progress. Heartbeats trigger no user announcement.

- Emit accepted once at seq 1. Progress keys map to reviewed local strings for real milestones only. Preserve actual intent, tool and capability visibility at a safe level. No model reasoning or raw arguments.
- Text parts start at 1 per message. Buffer a complete inspectable unit, including context across boundaries. Hold sensitive content until fully checked. Validate evidence, current consent and rights on generation, relay, replay and rendering. Coalesce text only before assigning sequence. Never forward raw tokens or partial structured calls.
- Block values are untrusted until schemaRef, type, field, size, resource, action and destination checks pass. Resolve IDs against current Nest facts. Permit only a versioned component registry. Unknown or malformed blocks get a safe inert placeholder with no actions. Disable raw HTML, active code, untrusted links and generated handlers. Component design belongs to 4C.
- Clarification and approval park the run. `version` is the run version for resume. Fetch current action version and exact terms separately for [direct Nest decisions](SERVICE_INTEGRATION_CONTRACTS.md). Never treat a rendered card as evidence. Close delivery after the wait frame. Reconnect from the cursor after authorized resume.
- `error` is a sanitized nonterminal warning when continuation is possible. Fatal run failures produce `failed`. Exactly one terminal per settled run, no later data. Completion describes the assistant response only. Verified order and ticket outcomes require independent reads.

## Ordering, interruption and recovery

```text
onFrame(e):
  validate schema, owner session, active subscription generation, run and correlation
  if e.seq <= applied: ignore identical duplicate, reset on observed conflict
  if terminal or e.seq != applied + 1 or invalid transition: stop and reconcile
  apply event and advance applied atomically in shared client state
onGapOrEOF():
  invalidate old reader and stop rendering unconfirmed output
  GET current Run with snapshot under fresh authorization
  replace state at snapshot.baseSeq, then subscribe after that cursor if active
```

Store cursor per owner and execution in the shared React state, never advance on parsing alone. Use one reader per run, discard late frames from obsolete readers. On first subscription use zero even if POST returned lastSeq 1. A reload without matching local content requires a snapshot. Snapshot `baseSeq` equals the committed lastSeq of the same read, with authorized text and block projections in sequence order, current wait or terminal plus Run state. Replace instead of concatenating. Bound snapshots to 256 KiB. If incomplete, send an empty messages array with historyRequired true, display a withheld indicator when applicable and fetch authorized paged history at the same baseSeq before resubscribing. Keep history cursors bound to this snapshot. Restart recovery if that snapshot expires. Persist a safe partial history projection before compacting active events. Never skip unresolved gaps by guessing a cursor.

Commit event and state in one [SQLite write](AI_PERSISTENCE_AND_JOB_DESIGN.md). Use an ordered DB cursor after the requested seq through live tail, with wakeups as hints and periodic re-read. Keep at most 1,000 replay events or 1 MiB per run, compact only after durable snapshot material exists. Return 410 CURSOR_EXPIRED before headers if lost, 409 for future cursor, 404 for foreign or excluded runs. After headers, lost authorization closes delivery immediately. Drop pending output and require a fresh status read, clear protected client state on access loss. Never replay a prior entitlement, decision or stale action. On policy invalidation notify connected readers to clear affected views or close them and force revalidation. Previously delivered bytes cannot be recalled.

Bound each relay subscriber to 64 frames or 256 KiB, whichever first. Await writable drains, disconnect slow readers after 2 s stalled or capacity exceeded. Do not drop sequenced frames in place. Disconnect never resubmits work. On 10 s silence or transient loss use up to three reconnect attempts with jittered 0.5/1/2 s delays, respect Retry-After, then show interrupted with manual status recovery. Count these as transport reconnects only. Never restart model execution. Authentication failure requires re-login. On AI outage continue Nest-owned status and approval recovery independently.

Explicit Stop sends idempotent cancel, shows stopping until confirmed and aborts the local reader. A network abort alone cannot establish cancellation. Refresh after a race with completion. On pending remote usage or business effects show separate status. Browser navigation must not change in-flight page context. Reset all subscriptions and protected projections at account change.

**Timing gates** — p95 acknowledgment ≤500 ms, first safe visible generated content ≤5 s simple or ≤10 s grounded, meaningful complex progress ≤2 s, delivery overhead ≤250 ms, cancel acknowledgment ≤1 s and stop new dispatch within 2 s after processed cancellation. Measure provider first token, safety buffer, first usable structured block and UI paint separately. Aim ≥10 tokens/s where applicable. Batch DOM updates, keep focus stable, use polite milestone announcements and keyboard-accessible stop/retry. [Test S1–S3](FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md).
