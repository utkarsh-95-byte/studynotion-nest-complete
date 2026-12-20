# Correlated diagnostics and Langfuse

Phase 4D proposal · FR-EO-001–FR-EO-003, FR-EO-019–FR-EO-023, FR-AS-021, NFR-017, NFR-021. Local diagnostics work without the collector. A real redacted Langfuse trace and attached score remain required evidence.

## One execution

React stores Nest request and correlation IDs with the execution. Nest replaces untrusted inbound trace headers, mints random internal trace and span IDs and maps them to [4A request, parent and correlation headers](../foundation/SERVICE_INTEGRATION_CONTRACTS.md). Carry validated trace context only on authenticated private hops. Separate request per reconnect, callback, decision and resume. Link later segments to the same execution with persisted safe identifiers. Trace IDs grant no access. Do not forward internal baggage to hosted models.

```text
trace run_00001 (logical correlation, synthetic)
  nest.start / identity / policy / admission
    ai.execution / queue / checkpoint
      workflow.plan / model.route
      discovery / memory.recall / scope / embed
        sparse / dense / fusion / rerank / graph.expand / evidence.check
      transaction / tool.checkout.prepare / nest.policy
      stream.inspect / nest.relay / client.first_visible
  wait.approval (elapsed separately)
  nest.decision / ai.resume / transaction.status / render
  eval.score (linked by case, run and metric revision)
```

Close spans at park. Reconstitute parent context from a minimal local mapping on resume. Separate business reconciliation traces link by restricted operation mapping even after chat deletion. No long-running collector connection. Nest keeps authoritative audit and work irrespective of trace drops.

```python
class Diagnostics:
    def start(self, parent: TraceLink, operation: Op, fields: SafeFields) -> Span: ...
    def finish(self, span: Span, outcome: Code, elapsed_ms: int,
               usage: UsageSummary | None = None) -> None: ...
    def score(self, link: TraceLink, result: MetricSummary) -> None: ...
```

Propose `ai-server/app/diagnostics.py` and `nest-server/src/common/diagnostics/`. React performance marks in `src/services/assistant/stream.ts` are untrusted UX observations collected by the test harness. Use monotonic local durations, synchronized UTC for alignment, record clock error. Separate queue, first model token, first inspected unit, first rendered content, completion, wait and cancellation lag. Never sum overlapping child durations.

- Allowlist bounded fields per operation. Schema revision, parent/span, random correlation, profile, stage, attempt, capability, safe tool name, provider/model/tokenizer revision, prompt/template hash and revision, policy, corpus/graph build, counts before/after filtering, hop count, memory mode, latency, deadline, outcome, retries, fallback, score link and release. Error taxonomy validation, authority, consent, quota, busy, deadline, cancelled, dependency, provider, unsafe output, unknown effect and internal. Map exceptions to stable codes.
- Join by attempt ID to [4A reservation accounting](../foundation/LLM_PROVIDER_INTERFACE_DESIGN.md). Track reserved, charged, released, residual and unknown units by pool and window. Preserve reported vs estimated input/output/reasoning and inclusive totals. Distinguish embeddings, judges and retries. A missing trace cannot release quota.
- Redact before serialization. No payload auto-capture, URL query, free-form errors, prompts, tool values, messages, answer keys, credentials, personal IDs or hidden reasoning. Allowlist first and use [Langfuse masking](https://langfuse.com/docs/observability/features/masking) as defense in depth. Test nested exceptions, retries, debug mode and dropped events with synthetic canaries.
- Async buffer ≤1000 events or 10 MiB whichever first. On saturation drop diagnostics, count drops locally, back off within bounds. No retry of domain work. Disk pressure disables optional exports first. Keep restricted rotating structured logs 14 days and redacted traces/evaluation executions 30 days provisionally. Purge by expiry and deletion lineage, track remote confirmation and retry gaps, exclude before replay or restore. Synthetic versioned fixtures/results without personal data may persist. Business records have independent retention gates.
- Local summary by profile, revision and capability shows counts, failure codes, usage headroom, nearest-rank latency, denied actions, incomplete traces, reconciliation backlog and links to sanitized failure cases. Feedback remains untrusted, reviewed before conversion to synthetic regressions.

## Qualification test

Conditional hosted Langfuse Hobby with synthetic-only exports after verifying current eligibility, cost cap, region, terms, isolation, masking and deletion in the selected SDK. No mandatory full local deployment. Disable export on missing proof. For real [score attachment](https://langfuse.com/docs/evaluation/evaluation-methods/scores-via-sdk) bind trace ID and optional observation ID to case, metric, value and evaluator revision. Deduplicate locally by evaluation run, case, variant, metric revision and target. Verify remote readback, linkage and deletion. Never submit unavailable values as zero.

For NFR-KI-011 correlate every admitted job to source version, stage and outcome in protected local records. Require 100% critical test request/trace/action correlation where applicable, ≥95% complete traces / admitted AI executions with healthy telemetry (all expected stages, versions, usage basis and terminal or explicit wait). Measure paired overhead p95 ≤100 ms synchronous or ≤5% total latency, report both. Repeat with collector unavailable and failed redaction. Verify zero sensitive export, bounded drops, unchanged domain effects and truthful incomplete status.
