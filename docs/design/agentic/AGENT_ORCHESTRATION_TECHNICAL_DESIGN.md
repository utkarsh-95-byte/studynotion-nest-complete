# One assistant from request to recovery

Phase 4C design · ADR-003/007/008/014/016 · FR-UA-001–FR-UA-012, FR-AS-014, NFR-004. Adult-only personal local demonstration. All paths below are proposals.

## Entry and framework boundary

Panel, workspace and player submit [Start](../foundation/SERVICE_INTEGRATION_CONTRACTS.md) to Nest. It authenticates even guest sessions, verifies surface context, admits a bounded class and delegates to private FastAPI. At `ai-server/app/` extend [execution/service.py](../foundation/FASTAPI_COMPONENT_DESIGN.md) at `step(ctx,checkpoint)` with one workflow definition.

```text
execution/
  workflow.py     Agno construction, scoped adapters
  intent.py       slot checks and bounded plan
  checkpoint.py   v1 codec on existing state repository
  tools.py        registry and result guards
  specialists/
    discovery.py  tutor.py  support.py  transaction.py
```

Agno documents [Workflow and telemetry](https://docs.agno.com/reference/workflows/workflow), [function steps and retries](https://docs.agno.com/reference/workflows/step), [router selection](https://docs.agno.com/reference/workflows/router-steps) and [database-backed pause and continuation](https://docs.agno.com/workflows/hitl/overview). Native persistence of an entire paused run could duplicate sensitive history. Use function steps and return a typed wait to 4A. End that invocation. Re-enter the same definition at a committed boundary. Do not configure a second session store, framework memory, team, implicit model tool, retry or telemetry.

```python
from agno.workflow.workflow import Workflow
from agno.workflow.router import Router
from agno.workflow.step import Step
from agno.workflow.types import StepInput, StepOutput

def build(ctx, plan, select, handlers, finish):
    def guarded(name, fn):
        async def execute(step_input: StepInput) -> StepOutput:
            result = await ctx.checked_call(name, fn, step_input)
            return StepOutput(content=result.public_dto())
        return Step(name=name, executor=execute, max_retries=0)
    choices = [guarded(n, h) for n, h in handlers.items()]
    return Workflow(name="StudyNotion", telemetry=False, steps=[
        guarded("plan", plan),
        Router(name="route", selector=select, choices=choices),
        guarded("finish", finish)])
```

Proposed adapter sketch. Bind immutable handlers for four specialists plus clarify, deny and deterministic read. `select(step_input: StepInput) -> str` reads a validated prior plan and returns one registered name. `checked_call`, `public_dto` and the checkpoint bridge are custom. Resolve real context by local binding, never from step output. Run one bounded plan segment per `await workflow.arun(input=projection)`. The finish step validates and either returns a wait, completion or the next bounded segment to the existing executor. Do not serialize framework objects. Pin and test imports, input propagation, async errors, zero retry behavior, cancellation, network silence and restart with concurrent resumes. If safe recovery needs a second engine, stop and evaluate the accepted LangGraph fallback through the same port and tests. No parallel engine, MCP or A2A.

## Plan and checkpoint

```text
Intent = discover | tutor | support | transaction | platform | unsupported
Plan = {v:1, nodes:[{id, intent, operation, dependsOn:[id], slotRefs:[Ref]}],
        missing:[slotKey], strict:[constraintRef]}
Result = {node, kind:ok|insufficient|conflict|denied|wait|unavailable,
          factRefs:[Ref], evidenceRefs:[Ref], blockRefs:[Ref], code?}
CheckpointV1 = {workflowRev, step:plan|dispatch|finish|await_input|await_action,
  workflowPlanRef, nextNode?, completed:[id], refs:[Ref], scopeRev, lineageRef,
  seen:[digest], clarifications, replans, remainingMs, lastSeq}
```

Closed enums per [tool registry](SPECIALIST_AND_TOOL_CONTRACTS.md). Use 4A IDs and UTC. Length of each array bounded by the parent step ceiling except evidence per 4B. Require unique nodes, earlier dependencies, selected intent in grant, supported operation and matching refs. Bind workflowPlanRef to versioned sanitized nodes within the checkpoint payload. Bind lineageRef to existing suppression data. No raw arguments, credentials, reasoning or prompt. SQLite execution owns version, wait, actionRef, class, cancellation and budget ledger. The checkpoint mirrors time and sequence for consistency only.

1. Resolve explicit controls, selected items, “second” against the last visible ordered list and current versions. Status lookup with a unique owned order uses a fixed read, no model. For multiple matches ask one targeted question before any effect. Treat a complaint as investigation. Separate “can I refund” from an execution request.
2. For open goals use [the qualified model port](../foundation/LLM_PROVIDER_INTERFACE_DESIGN.md) with a closed Plan schema. Construct trusted instructions, permitted operations, scoped current facts, bounded owned dialogue and typed user constraints separately. Retrieve only necessary memory after opt-in. Label retrieved chunks, history and handoffs as untrusted evidence. Use local templates or ask for scope if generation is unavailable.
3. Example “find a beginner course under ₹500 and add the second one” schedules discovery then a cart preview. If rank two is already owned, stop and return the constraint failure. A new selection requires the student. For “why can't I play it”, verified missing access routes tutor to support, then to an eligible repair proposal only on request and within scope. A narrower grant ends at the safe handoff and requires a new authorized request.

```text
on segment(run, expected):
  reload validated checkpoint and current authority or stop
  choose ready node or bounded replan on new verified evidence
  reject repeated (goal, operation, normalized slots, evidence version) outside a charged safe retry
  debit shared ledger before each dispatch including planner and nested work
  invoke approved function through registry with remaining deadline
  validate result, reconcile contradictions, recheck rights and cancellation
  compare-and-swap checkpoint, state and safe events in one short transaction
  publish committed events only, drop stale worker output
```

```mermaid
stateDiagram-v2
    [*] --> queued
    queued --> running
    running --> waiting: clarification or decision
    waiting --> queued: authorized resume
    running --> interrupted: crash recovery
    interrupted --> queued: verified checkpoint
    running --> completed: response committed
    running --> failed
    running --> cancelled
```

Additionally any open state can fail or cancel. On restart fence lost active work, reconcile usage and Nest references before resume. [Wait rules](HUMAN_APPROVAL_AND_RECOVERY_DESIGN.md) apply. Cap clarifications at two and replans at one per run initially. Same evidence cannot justify a loop. No child may delegate or allocate budgets. For standard/complex use 30/90 active seconds, 8/15 steps, 4/8 model and 8/15 tool attempts, depth and parallelism 2/3, 12k/32k cumulative input and 2k/6k output. Charge each executed step and additional nested dispatch, including failed attempts, once. Use one safe retry per operation, two total. When insufficient, end with verified partial facts and next steps or fail closed. Waiting releases capacity without replenishment. [Acceptance](AGENTIC_WORKFLOW_TEST_SPECIFICATION.md).
