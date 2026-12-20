# Orchestration and recoverable AI state

**Approved direction · [ADR-007](../adr/007-assistant-orchestration.md) · [ADR-008](../adr/008-ai-state.md)**

Use one **Agno (AGNO) Workflow** in private FastAPI. Let code own the possible transitions. Let a constrained planner choose the next eligible specialist or request missing information. Run short deterministic paths without an LLM when the intent and operation are already clear. Keep business approval and recovery in Nest per [ADR-004](../adr/004-business-authority.md).

## Comparing the same task

Use one fixture for every option. A student asks for a backend course under ₹1,500, already owns a suitable introduction, changes the selected course after seeing a quote, then reconnects. Compare the number of model calls, which operations can repeat and the evidence left after restart. Complexity and footprint below are design estimates. No package was installed or timed.

| Option | Control and state | Interrupt, persistence and debugging | FastAPI, testing, cost and fit |
| --- | --- | --- | --- |
| [Agno Workflows](https://docs.agno.com/workflows/overview) and [Teams](https://docs.agno.com/teams/overview) | Function, condition, router and parallel steps can surround a planner. A coordinating Team can delegate dynamically but leader and member calls consume the same quota. Use one workflow with scoped specialist agents. | [Stored runs](https://docs.agno.com/database/overview) and [tool confirmation](https://docs.agno.com/examples/agents/human-in-the-loop/confirmation-required) are available. Verify which state survives a process loss, how to suppress raw history and where hooks execute. Correlate sanitized step events and inspect failed transitions. | Moderate integration. Invoke from private handlers. [AgentOS integration](https://docs.agno.com/agent-os/custom-fastapi/overview) is optional and its extra routes are unnecessary. Test function steps with fakes and one real interrupted workflow. [Apache-2.0](https://github.com/agno-agi/agno). Best new learning value if defaults can be constrained. |
| [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) | Explicit nodes, conditional edges, shared state and merge logic. Clear fit for fan-out, branching, inspection and state replay. Each state field and reducer needs a defined owner. | [Thread checkpoints](https://docs.langchain.com/oss/python/langgraph/persistence) and [interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) simplify resumption. A resumed node can repeat work before the interrupt. Inspect checkpoint history under redaction and test duplicate resumes. | Moderate graph and saver configuration. Invoke asynchronously behind the same handlers, [test nodes and paths](https://docs.langchain.com/oss/python/langgraph/test) with fresh state. [MIT](https://github.com/langchain-ai/langgraph). Familiar and strongest alternative if durable workflow semantics dominate. No hosted debugger required. |
| [Google ADK](https://adk.dev/agents/workflow-agents/) | Sequential, parallel and loop templates plus model-driven transfer or custom agents. [Session services](https://adk.dev/sessions/session/) hold events and state. Keep its memory features disabled. | [Resumability](https://adk.dev/runtime/resume/) needs explicit configuration and compatible agents. Use event inspection and [trajectory evaluation](https://adk.dev/evaluate/) against allowed alternative paths. | Wrap a runner in FastAPI with scoped sessions. Moderate to high adaptation to local providers, event lifecycle and privacy controls. [Apache-2.0](https://github.com/google/adk-python). Relevant to Gemini experiments. Little incremental value from a second runtime or evaluator. |
| Small Python coordinator | Explicit transition functions, allowlists and one bounded planning call where needed. Minimal framework overhead. | Own persistence, version migration, wait states, cancellation, replay and diagnostic views. Small paths easy to inspect with fake time and state. Branch combinations raise maintenance cost. | Native async handlers, simplest unit tests. Low initial integration, higher long-lived recovery effort. Use for deterministic functions inside the selected workflow. Standalone alternative if the framework cannot be bounded. |

Use the learning objectives in [vision `8](../../PRODUCT_VISION.md#8-technology-objectives-constraints-and-anti-overengineering) as a tie-breaker after safety, testability and cost. The workflow choice earns its place only if real dynamic replanning, interruption and delegation work within shared limits. Replace it with LangGraph if durable resume or privacy requires maintaining a parallel workflow engine. Do not run both. Library licenses say nothing about model charges or trace export.

## From intent to an answer

`FR-UA-001`–`FR-UA-012`, `FR-FE-002`–`FR-FE-006`, `FR-AS-014`–`FR-AS-016`

1. **Resolve context.** Nest checks the actor and visible resource. FastAPI loads only the owned conversation, active task, permitted references and recent relevant turns. Page state, cart and prior messages are hints. A change of surface preserves turn ordering. A different course or account requires a fresh scope check.
2. **Classify before planning.** Map explicit controls such as cancel or view order to code. For ambiguous text, extract intents, referenced items, negations, hard constraints and preferences into an allowed set. Split multi-intent requests and validate dependencies. Ask which course “the second one” refers to if the displayed list changed. A question about eligibility carries no execution intent.
3. **Plan inside a capability list.** Determine permitted specialists, dependencies and remaining budget in code. Allow parallel independent reads when safe. A specialist receives the minimum question, authorized evidence references and result constraints. Validate both sender and recipient, remove inherited tools, check returned evidence, then decide centrally whether to replan, ask or finish. Reject cycles, unrequested side effects, repeated no-progress steps and instructions embedded in results.
4. **Integrate evidence.** Reconcile current Nest facts, cited material, observed learning evidence, user reports and hypotheses explicitly. Attach uncertainty and missing dependencies. Emit a safe progress event for a real action, never internal reasoning. Validate complete typed UI blocks, links, status and approval references before display. Support accessible text fallback, keyboard focus and reconnection. Feedback attaches to the owned turn and may inform later reviewed evaluation.
5. **End or park.** Distinguish completed, partial, blocked, cancelled, failed and waiting for clarification or approval. Save the minimum continuation, release the slot and await a scoped user action. A framework interrupt expresses a wait. Only the direct Nest decision can authorize an effect. On resume, obtain current status and revalidate actor, task, rights, terms and limits. Never assume a pending proposal survived a price change.

### Specialist boundaries

| Request | Agentic judgment | Deterministic owner and stop rule |
| --- | --- | --- |
| “I want to learn APIs within ₹1,500.” | Discovery identifies missing skills, searches, compares and explains a path. | MOD-02 verifies mandatory ordering using reviewed evidence. Nest supplies current published IDs, price and ownership. Unknown cost cannot clear a strict cap. |
| “Why was my answer wrong?” | Tutor selects an explanation and suggests a prerequisite exercise. | MOD-03 learning records in Nest determine the attempt, original rubric, assistance and result. Withhold inaccessible solutions. |
| “I paid but the lesson won't open.” | Support branches on evidence from owned order, grant, source and playback diagnostics. Explain verified facts, reports, hypotheses and next checks separately. | MOD-04 uses reviewed versioned policies. Escalate uncertain financial or access state, explicit human requests or exhausted diagnosis. No parallel grant or refund tool. |
| “Buy it” or “refund that line.” | MOD-05 resolves references, asks about ambiguity and proposes allowed next steps. A direct selection skips discovery and personalization. | Nest recomputes exact terms and applies [effect rules](AI_SECURITY_ARCHITECTURE.md#who-can-authorize-an-effect). One operation's consent cannot authorize another. |

**Support handoff.** Under P2-05/06, `FR-CS-002`–`FR-CS-016`, offer a minimized summary and obtain explicit request or consent for a native case. Check existing owned cases and avoid duplicate creation on retry. Record a real case reference and queued status without an SLA. Student can inspect, add evidence and request closure or reopening. Only the assigned demo operator can investigate, seek information, escalate, record evidence-backed resolution and close or reopen. Suspected compromise or serious financial discrepancy is critical, verified purchase inaccessible high, persistent playback medium, general question low. An acknowledgement or troubleshooting suggestion cannot prove resolution. A later session reloads the authorized case independently of chat and Mem0.

**Example of a changed plan.** An owned introduction removes one purchase from the estimate. If the advanced course alone exceeds the cap, compare a feasible alternative or ask permission to revise the constraint. If the student selects a different result, invalidate the earlier proposal. A restarted run checks the order before deciding which message to show. It cannot submit the original approval.

## Execution limits and failure semantics

Carry [MOD-10](../../requirements/10_NON_FUNCTIONAL_REQUIREMENTS(1).md) `NFR-003`–`NFR-007` as provisional ceilings. One parent owns the budget across every agent, tool, retry and parallel branch. Count each decision or operation. Reserve atomically before dispatch. Use the smaller of model, quota, hardware and task limits.

| Per execution | Standard | Complex |
| --- | --- | --- |
| Active deadline | 30 s | 90 s |
| Steps / model attempts / tool attempts | 8 / 4 / 8 | 15 / 8 / 15 |
| Delegation depth / parallel operations | 2 / 2 | 3 / 3 |
| Cumulative input / output | 12k / 2k tokens | 32k / 6k tokens |
| Total retries included above | 2 | 2 |

- Allow one retry per safe operation within remaining time, with backoff, jitter and provider guidance. Cap internal tools at 5 s, model attempts at 30 s or less if the deadline is nearer. No blind retry of unknown effects. Reject malformed results or request bounded correction. On dependency failure show verified partial findings and label degraded mode.
- Target ≤3 active, one generation per student, ≤5 pending for ≤5 s. Target ≤5 starts/min per authenticated student and ≤2/min per guest session plus aggregate abuse limits. Reserve conventional, policy and callback capacity. Time waiting for human approval separately. Resume under remaining budget or an explicitly bounded segment with original correlation. Prevent repeated resumes from bypassing limits.
- On cancel, stop scheduling and propagate cancellation. Target acknowledgement within 1 s p95 and no new dispatch after 2 s. Account for remote work still consuming quota. A disconnect changes delivery state only. Keep committed attempts, orders and case recovery intact.
- Relay one-way inspected incremental output via Nest. Prefer a streamed HTTP response for a bounded turn, with separate authenticated controls and status reads. Compare SSE if resumable server events justify an additional stream lifecycle. Avoid extra bidirectional rooms. Prove proxy behavior, bounded buffers, ordered replay and safe rejection of stale controls under `FR-FE-005` and `FR-FE-023`.

## State ownership and recovery

Propose **application-controlled SQLite storage on a persistent private volume for the small single-host AI profile**. Keep one logical coordinator for mutations, short transactions, bounded contention and independent areas for conversations, execution, work queues and exclusion evidence. No database lock spans model calls or approvals. Use a minimal versioned checkpoint at safe step boundaries. Prefer controlled references over framework serialization of whole prompts, responses or tool payloads. Disable duplicate framework memory, automatic external tracing and implicit provider defaults. Prove that hooks cannot bypass policy.

| State | Recovery rule |
| --- | --- |
| Conversation | Guest session only. For signed-in users, create, auto-title safely, list, rename, persist and delete owned threads. Suppress protected references again on replay. Regeneration must branch consistently and cannot replay effects. |
| Execution | Retain owner, purpose, version, safe references, completed steps, budget, ordered progress and wait reason. Serialize competing resumes. Reject stale continuations after cancellation, deletion or an incompatible release. |
| Jobs | Claim bounded work with expiring ownership. Recheck generation and current authority before publishing. Resume from a verified stage or quarantine. Ignore obsolete completions. |
| Business state | Nest alone holds consent decisions, orders, approvals, grants, cases, progress and accepted paths. After crash or uncertain delivery, ask Nest for the latest outcome. Never import business state from a checkpoint. |

[SQLite](https://www.sqlite.org/whentouse.html) limits concurrent writers. Compare a separate AI-owned PostgreSQL database if lock waits, replicas or recovery demand it. An isolated MongoDB database could reuse operational experience only with demonstrably separate identities and restore controls. In-memory state loses interrupted work. Redis alone would need a durability and eviction plan. No new server is justified by a declared Compose service. Verify protected disk, backup, safe restore, exclusion freshness, concurrent cancel/resume, claim expiry and disclosure after restart. If multiple processes cannot safely share an embedded store, reduce concurrency or revisit the choice.

## Do MCP or A2A earn another boundary?

[Model Context Protocol](https://modelcontextprotocol.io/docs/learn/architecture) helps multiple trusted clients discover and invoke shared tools. One internal client already knows its scoped Nest operations. An adapter would add descriptor trust, permission mapping and compatibility tests. Reconsider if a second independent client needs the same tools and an experiment reduces duplication without widening access.

[Agent2Agent](https://a2a-protocol.org/latest/topics/what-is-a2a/) helps separately operated agents discover capabilities and exchange tasks. Here specialists share code, identity policy and one lifecycle. Reconsider for a genuinely independent remote agent with distinct release ownership and measured interoperability benefit. Require sender identity, scope, cancellation, duplicate and retention parity first. Neither protocol changes ADR-003 or human approval.

**Decision test.** Under fake time and a real workflow profile, compare one direct lookup, a mixed task, a blocked specialist, a rejected proposal, a process crash and two simultaneous resumes. Record attempts, leaked fields, peak working set, elapsed time and durable postconditions. A smaller call count never excuses a missing authorization check.
