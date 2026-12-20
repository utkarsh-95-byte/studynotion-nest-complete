# Model and embedding provider interfaces

**Proposed · P1–P3. Live calls disabled.** [ADR-014](../../architecture/adr/014-model-providers.md), ADR-009, P2-12, `FR-AS-009`, `FR-AS-023`, `FR-KI-008`, `NFR-005`, `NFR-006` and `NFR-022`. The current use is one adult operating a personal local project with synthetic accounts and authorized data. The [earlier comparison](../../architecture/ai/LLM_PROVIDER_EVALUATION.md) motivates candidates only. No current eligibility, API entitlement, model availability or hard billing limit has been established.

## Port and adapter selection

In `ai-server/app/providers/contracts.py` propose these Python signatures. Only `admission.py` may obtain a real adapter. Direct adapters keep capability combinations, egress and request counting visible. No LiteLLM, external gateway or implicit provider routing.

```python
class Generation(Protocol):
    def capabilities(self, revision: str) -> Capabilities: ...
    async def generate(self, req: Generate, permit: Permit) -> Result: ...
    def stream(self, req: Generate, permit: Permit) -> AsyncIterator[Part]: ...

class Embedding(Protocol):
    async def embed(self, req: Embed, permit: Permit) -> Vectors: ...

async def admit(task: Task, requirements: Features, ctx: RunContext) -> Permit: ...
async def settle(attempt_id: str, usage: Usage, outcome: Outcome) -> None: ...
```

| Type | Required fields and rules |
| --- | --- |
| Task | `kind` routing, reasoning, extraction, grading, answering, evaluation or embedding. `purpose, dataClass, scopeRef, budgetRef` assigned by trusted code. |
| Capabilities | Provider, pinned revision, modalities, tokenizer/count method, input/context/output limits, allowed **combinations** of streaming, tools and schema dialect, cancellation and accounting modes. Unknown combination denied. |
| Generate | `messages:[{role,content}], response:text\|schemaRef, tools:[{name,inputSchemaRef}], stream, maxOutputTokens, temperature`. Bounded, approved templates and schema registry only. Validate against the selected revision, prohibit arbitrary URLs or provider kwargs. |
| Permit | Single-use local `attemptId,taskRef,routeRevision,reservationId,deadline,cancelSignal` bound to validated input digest. No SDK key in workflow objects. |
| Result | `finish:stop\|tool\|limit\|refused, text?, object?, calls?:[{id,name,args}], usage`. Validate the requested output variant, schema and semantics before use. Refusal and limit are incomplete outcomes. |
| Part | Tagged `textDelta, toolFragment, usage, end` with monotonic local index. Bound assembly by reserved output and byte cap. One end required. No raw provider frames or reasoning leave the adapter boundary. |
| Usage | `input, output, reasoning?, total, basis:reported\|estimated\|unknown`. Unknown counts absent. Normalize inclusive totals without double counting. Record limits and residual work separately. |
| Embed / Vectors | `{spaceId,mode:query\|document,texts[]}` → `{spaceId,revision,values:number[][],usage}`. Bound batch, match order, count, dimensions, finite elements and normalization. Reject mixed spaces. |

Configure task-to-route mapping outside prompts. An illustrative disabled entry follows.

```json
{"task":"answering","preferred":"gemini","secondary":"groq","revision":null,"enabled":false,"allowedClasses":["synthetic"],"combinations":[],"fallback":"deny"}
```

- Compare Gemini API Flash-Lite and Flash first by task, Groq GPT-OSS 20B second. Require an exact verified revision and current capability evidence. A changed alias, SDK, terms, project or audience invalidates eligibility. Test combinations with authorized isolated conformance cases. Do not probe accounts during boot.
- For a schema-only plan use a single validated non-streamed result if the exact combination is approved. If a stream cannot return validated tools, require a separately authorized and budgeted operation or report unsupported. Assemble complete tool arguments, reject duplicate IDs and unknown keys. A tool call is a proposal. Enforce [Nest and specialist policy](SERVICE_INTEGRATION_CONTRACTS.md) outside the model. No provider-executed tools.
- Use local BGE-small-en-v1.5 first for English. Gemini Embeddings requires independent qualification and a separate index generation. Bind `spaceId` to encoder revision, dimensions, prefixes, tokenizer, pooling, normalization and distance. An unavailable encoder blocks that space. Compare on the same permitted fixtures. Only labeled degraded retrieval may continue where allowed.
- Local 0.5B–1.5B Qwen experiments require their own quality and resource evidence. No automatic substitution for complex reasoning.

## Zero-spend admission

Require dated, expiring owner-reviewed evidence for each provider/project/revision/task and data class covering actual age, audience, region, terms, account eligibility, model access, licenses, retention/deletion, billing disabled, enforced free ceiling, no auto-upgrade or convertible trial, usage windows, all downstream tools and task quality. Reassess before real users or deployment. Default to authorized synthetic or public fixtures. Private or protected transfer additionally requires explicit owner approval, consent, current rights and verified processing terms. Apply separately to embeddings, detectors, traces and judges. Unknowns disable dispatch even with a key.

```text
authorize(ctx, task, destination, revision, payloadClass)
require enabled and qualified and exact capability combination
bound input including schemas, history, tools, summaries and evidence
bound output including applicable reasoning and provider overhead
check context, remaining parent counters, data permissions and deadlines
reserve worst-case requests and tokens in every applicable pool atomically
recheck cancellation, policy, eligibility and reservation immediately before send
persist sent marker, then dispatch once with SDK retries and redirects disabled
settle reported usage once or keep uncertain consumption charged
```

[Ledger](AI_PERSISTENCE_AND_JOB_DESIGN.md#quota-transactions) covers every limiting dimension including shared organization, project, model, per-minute requests and tokens, daily requests and tokens, rolling windows and separate task budgets. Group keys sharing a limit. Include known non-application usage, or require exclusive controllable capacity. If no conservative token bound is possible, withhold the request. Plan 65% interactive, 15% evaluation, 10% ingestion and 10% safety per shared pool. Round class allocations down, never borrow implicitly. Track the most constrained ratio across all applicable dimensions.

At 80% used plus reserved pause nonessential experiments. At 90% reject new unreserved work. Check projected use as well and conservatively deny new allocations crossing a threshold applicable to the class. Never exceed a verified hard limit. A previously funded dispatch still needs current eligibility. Respect actual reset timezone and rolling expiry. Pause on clock uncertainty or provider counters diverging from the ledger. Do not assume a daily reset clears in-flight uncertainty.

**Example with invented fixture limits** — a shared 100-request window with 79 charged and zero holds can reserve one eligible interactive request within its class allocation. At 80, pause new experiments. At 89 total units, two concurrent eligible requests for one unit each compete for the last admission slot. Exactly one can bring the total to 90. The second must see the updated total and stop. Independently, an exhausted token window denies even a single request. Use fixture limits only for deterministic tests.

## Failure mapping and fallback

| Adapter result | Internal code and response |
| --- | --- |
| Unknown revision, unsupported combination, disabled account, credentials or billing failure | `UNQUALIFIED` or `UNSUPPORTED`. Close affected route, public CAPABILITY_DISABLED. No retry. |
| Provider 429 or exhausted local pool | `THROTTLED`. Mark pool unavailable through verified reset or Retry-After as applicable, map QUOTA_EXHAUSTED. No key rotation to evade quota. |
| Connection refused before send, transient 5xx, timeout or broken stream | `UNAVAILABLE`, `TIMEOUT` or `INTERRUPTED`. Mark uncertain post-send usage. Public DEPENDENCY_UNAVAILABLE or DEADLINE. Preserve safe partial output. |
| Safety refusal or restricted data | `REFUSED` or `POLICY_DENIED`. Withhold, return a safe explanation, no fallback or retry. |
| Bad JSON, invalid tool, mismatched vector, missing terminal | `INVALID_OUTPUT`. Discard unsafe result, record code, never execute. No blind parse repair. |

Normalize allowlisted provider status/reason into the above codes, never forward upstream bodies. A safe transient retry requires no released output or uncertain effect, separate authorization and a new reservation. Allow one per operation, two total per run. Delay `max(Retry-After, random(0, min(2 s, 250 ms × 2^retry)))` only within remaining budget. Bound attempt to min(30 s, remaining). Abort on cancellation and record residual usage even if remote cancellation fails.

Fallback defaults denied. Require an explicit recorded permit bound to original task, exact secondary route, data class, reason, expiry and remaining budget. Reauthorize the payload and destination, independently qualify and reserve, count as another attempt within retry limits, disclose degraded route. Never switch after a refusal, a partial stream, a failed safety check or to evade a quota. No automatic private forwarding. If blocked, return conventional search, owned status or an unavailable result. [Tests](FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md) separate adapter conformance from live qualification.
