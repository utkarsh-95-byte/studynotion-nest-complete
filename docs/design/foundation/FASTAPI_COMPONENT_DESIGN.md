# Private FastAPI component design

**Proposal · F1–F2.** [ADR-001](../../architecture/adr/001-deployment-boundaries.md), ADR-003/007/008/016, `FR-UA-004`, `FR-UA-011`, `FR-AS-015`, `FR-AS-020`, `NFR-004`, `NFR-007`, `NFR-017`, `NFR-018`, `NFR-020`. One local ASGI process and one application-owned job loop in the same release. No new deployed service per specialist, broker or second workflow engine.

## Proposed tree

```text
ai-server/
  pyproject.toml                 # reviewed dependencies and supported Python range
  app/
    main.py                      # create_app, lifespan, dependency wiring
    settings.py                  # validated environment and profile
    api/
      assistant.py               # threads, executions, controls, SSE
      jobs.py                    # private job admission, status and cancellation
      health.py                  # private live and ready probes
      dependencies.py            # request context, service and grant validation
      schemas.py                 # v1 Pydantic DTOs
      errors.py                  # external error mapping
    execution/
      service.py                 # admission, resume, cancellation
      budget.py                  # atomic counters, monotonic deadlines
      workflow.py                # sole Agno Workflow integration
      events.py                  # sequence, replay and release checks
    clients/nest.py              # fixed private authority operations
    providers/
      contracts.py               # typed generation and embedding ports
      admission.py               # qualification, quota and dispatch
      gemini.py
      groq.py
      local_embedding.py
    state/
      sqlite.py                  # connections and short transactions
      runs.py                    # messages, commands, events, checkpoints
      jobs.py                    # leases, stage fences
      quota.py                   # reservations and usage
      exclusions.py              # watermark and suppression
      migrations/001_initial.sql
    jobs/runner.py               # bounded scheduler and recovery
    policy.py                    # local scope intersection and output validation
    resources.py                 # profile accounting
    observability.py             # safe correlation and metrics
  tests/
    unit/
    contracts/
    integration/
    recovery/
  bench/profile.py
```

Add discovery, tutor, support and transaction handlers only in their authorized design slices. They receive narrowed inputs through `workflow.py`. Keep SDKs inside adapters. The application depends on typed operations, adapters implement them, `main.py` alone constructs concrete instances. Handlers never instantiate adapters. Storage never invokes workflows. Share codecs, IDs, clock and errors only where used.

## Composition and execution

```python
def create_app(settings: Settings, overrides: TestOverrides | None = None) -> FastAPI: ...
async def verified_context(request: Request) -> VerifiedContext: ...
async def start(dto: Start, ctx: VerifiedContext, key: str) -> Run: ...
async def resume(run_id: str, version: int, ctx: VerifiedContext,
                 reply: ResumeInput, key: str) -> Run: ...
async def step(ctx: RunContext, checkpoint: Checkpoint) -> StepResult: ...
async def check_access(ctx: RunContext, ref: str, version: int, use: Use) -> Projection: ...
```

Use lifespan-scoped settings, connection factory, bounded HTTP clients, scheduler and adapter registry. FastAPI `Depends` supplies verified context and the execution service from app state. A request gets fresh validated DTOs and a short unit of work. `RunContext` combines verified task scope, cancellation token, clock, budget and typed ports. `StepResult` is a tagged union of safe event, wait, completed reference or failure code. Inject fake time, storage and transports only in tests. Do not retain a request, live credential or DB session in a job.

1. Validate mutual TLS, [consume the delegation](SERVICE_INTEGRATION_CONTRACTS.md), intersect scope and enforce request size. Recheck owner and exclusions before any data read. Resolve command replay before reserving another slot.
2. In a short write, check capacity, reserve the bounded work estimate for any required provider, record the command, user message, queued run and first event. A denied admission creates no paid or running work. Return after commit. The application supervisor retains the live task grant only in process memory, claims queued work, checks authority again and emits actual milestones.
3. Simple deterministic reads skip model planning. One Agno Workflow may dispatch only registered step functions via the same budget and policy checks. Disable implicit tools, retries, framework persistence, automatic memory and outbound telemetry. Block integration if any dispatch can bypass controls. Keep CPU-heavy work off the event loop through bounded local executors or contained subprocesses with no credentials.
4. At a safe boundary atomically persist the checkpoint, validated events and state change. Park waits, release slots and unneeded reservations. Resume under fresh authority with compare-and-swap and remaining counters. Reconcile any external references first. Use the [SQLite recovery rules](AI_PERSISTENCE_AND_JOB_DESIGN.md) on interruption.

| Shared parent ceiling | Standard | Complex |
| --- | --- | --- |
| Active time / steps | 30 s / 8 | 90 s / 15 |
| Model / tool attempts | 4 / 8 | 8 / 15 |
| Depth / parallel operations | 2 / 2 | 3 / 3 |
| Cumulative input / output | 12,000 / 2,000 | 32,000 / 6,000 |

Atomically charge each orchestrated operation including nested and concurrent children before dispatch. Count retries toward attempts, steps, usage and two total retries, at most one per safe operation. Limit tool and model attempts to 5 s and 30 s respectively or less if remaining time is shorter. Bound administration I/O separately by the same wall deadline. Never reset counters through waiting. Reject cycles and repeated no-progress steps. Use a monotonic clock while running and conservatively charge uncheckpointed elapsed time on restart. Parked human time is reported separately.

Nest rate-limits authenticated students to five starts per rolling minute and guests to two per session per minute with aggregate abuse protection. Enforce one active generation per principal, three active globally, five pending for ≤5 s. Use FIFO among eligible actors. If queue admission fails return BUSY, if an accepted run times out in queue persist failed/BUSY. Keep conventional Nest, callback and cancellation capacity separate from generation slots. Disable provider-dependent requests if [admission](LLM_PROVIDER_INTERFACE_DESIGN.md) fails. Conventional status remains available.

## Lifecycle and configuration

| Phase | Required behavior |
| --- | --- |
| Boot | Load strict settings, validate paths, private listener, independent client identities and trusted clock. Acquire single-instance file lock. Verify applied migration checksums, storage health, write probe, disk reserve and profile limits. Refuse unknown or newer schema. |
| Recover | Close public use through Nest. Synchronize exclusions, reconcile uncertain usage, expired claims and interrupted runs. Open only eligible capabilities. Construct no hosted client while disabled. Start supervised loop with bounded queues. |
| Serve | `GET /livez` returns `200 {"live":true}` for responsive process. `GET /readyz` returns `{"ready":true,"mode":"fixture","generation":false,"jobs":true}` or 503 with `ready:false` and safe reason code. Private probes only. Use cached checks refreshed every 5 s, stale after 10 s. No live provider probe. |
| Degrade | Missing storage, stale suppression authority or broken required dependency closes affected admissions. A failed optional adapter reports capability unavailable. Keep probes and cancellation usable where safe. Nest readiness for conventional operations is independent. |
| Drain | Mark unready, reject starts, stop claims and new dispatch, signal streams, checkpoint safe work, bound drain to 10 s, close clients and database then release lock. Expire or reconcile uncertain leases on next boot. Never mark interrupted work successful. |

Proposed `AI_ENV=test|local`, `AI_PROFILE` matching the [six profiles](FOUNDATION_TECHNICAL_DESIGN.md#resource-accounting), `AI_STATE_DIR` private absolute persistent directory, `NEST_INTERNAL_ORIGIN` fixed TLS origin, `AI_TLS_*_FILE` paths, `AI_PROVIDER_MODE=off|fixture|qualified` default off, `AI_MODEL_MATRIX_FILE` versioned nonsecret configuration. Reject unknown application settings, forwarded secrets, production endpoints, overlapping test paths, insecure origins, missing required files and invalid limits. Test mode permits fixtures only with network denial. Qualified mode additionally requires independently verified route evidence and an explicit enablement decision. No implicit .env discovery or ambient SDK defaults.

Map typed exceptions once in `api/errors.py` to [v1 errors](SERVICE_INTEGRATION_CONTRACTS.md#failures-time-and-replay). Record safe structured events with UTC time, request, parent, correlation, trace, execution or job ID, operation, code, elapsed time, attempt and budget deltas. Propagate context explicitly into tasks. No request bodies, credentials, model text or raw exceptions. Bound optional telemetry to 1,000 events or 10 MiB, whichever first. Count loss. Keep required Nest audit independent.

[Verification](FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md) exercises lifespan with temporary storage, stale dependencies, clock jumps, loop failure, budget races and shutdown. Keep development reload off for persistent single-owner profiles.
