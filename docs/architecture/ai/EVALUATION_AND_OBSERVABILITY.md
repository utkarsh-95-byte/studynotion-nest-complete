# Evaluation and observability

**Proposed · [ADR-015](../adr/015-evaluation-observability.md) · No suites executed**

A fluent answer can cite the wrong lesson. A perfect retrieval score can coexist with a duplicate enrollment. Keep four questions separate. Did the system uphold mandatory rules? Did it solve the task? Which evidence or tool affected the outcome? What did it cost in time, quota and resources?

[MOD-07](../../requirements/07_EVALUATION_AND_OBSERVABILITY(1).md) `FR-EO-001`–`FR-EO-023` · [MOD-08](../../requirements/08_AI_SECURITY(1).md) `FR-AS-022` · [MOD-10](../../requirements/10_NON_FUNCTIONAL_REQUIREMENTS(1).md) `NFR-013`–`NFR-019` · `FR-KI-020` · P2-11/12 · [ADR-006](../adr/006-operating-profiles.md)

## One evaluation process

1. **Freeze one inventory.** Assign stable case IDs, requirement links, fixture actor and initial state, admissible evidence, permitted and forbidden actions, required ordering, expected final state, labels and human rubric. Version membership, development/held-out split, eligibility and scoring definitions before a run. Keep related paraphrases and versions on the same side of the split.
2. **Execute in isolation.** Reset disposable synthetic data. Separate deterministic unit, integration, contract and end-to-end runs from real model/provider runs. Compare paired configurations with the same corpus, graph, access state, prompts and seeds except the factor being evaluated. No production data or replay of live effects.
3. **Collect evidence.** Join sanitized trace references to the reviewed case and deterministic domain assertions. Capture commit, runtime and dependency versions, model/provider, tokenizer, prompts, tool and policy versions, retrieval configuration, graph and corpus generation, memory snapshot, rubric, judge, hardware, cache, concurrency and quota window.
4. **Score independently.** Run deterministic assertions first. Use real RAGAS for applicable quality metrics and human review for labels, disagreement and uncertainty. Record scores against their run/version in Langfuse. Protect evaluator input against embedded instructions. A judge has no business tools.
5. **Review changes.** Show paired deltas, counts, failures, unavailable outcomes, variance and resource use. Inspect the failing stage. Convert approved sanitized failures to development regressions without tuning on held-out cases. Version prompts and evaluator prompts with reviewed promotion and rollback. Feedback cannot automatically change grading, policy or the baseline.

## Tools and hosting

| Candidate | Proposed role | Cost and boundary |
| --- | --- | --- |
| Lightweight custom harness | Expected business state, trajectory constraints, ID and citation checks, ranking arithmetic, budgets, counts and fault injection. | Low runtime overhead, explicit fixture and label maintenance. Required for repeatable safety proofs. Insufficient for semantic quality and real integrations alone. |
| [RAGAS](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) | Real reference-aware evaluation where applicable. Pin the exact [OSS version](https://github.com/vibrantlabsai/ragas), metric definition, judge and embeddings. | On-demand CPU, memory, model calls and labeling cost. Avoid default paid backends. Check input needs and version-specific names. Mark missing required metrics incomplete. |
| [Langfuse](https://langfuse.com/docs/observability/get-started) and [scores](https://langfuse.com/docs/evaluation/evaluation-methods/scores-via-sdk) | Required real end-to-end traces, inspected failures, score recording and dashboard. Prefer a qualified synthetic-only hosted comparison first. | [Hobby pricing](https://langfuse.com/pricing) lists 50k units/month, two users and 30 days of access. Units are not equivalent to tasks. Confirm metering, project privacy, no overage, export and deletion. |
| Langfuse self-hosted | More direct data control and cleanup. | [Docker Compose guidance](https://langfuse.com/self-hosting/deployment/docker-compose) lists seven services, at least four cores, 16 GiB RAM and 100 GiB disk. This exceeds the observed host. Do not require this stack or assume scheduling makes it fit. Revisit only on verified suitable ₹0 capacity. |
| [OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/) | Optional cross-language trace context and span conventions feeding the same permitted destination. | Useful for correlating Nest and Python. Measure instrumentation overhead. Avoid a second collector/backend unless needed. Structured local summaries can preserve basic diagnostics during an outage. |

**Retention matters.** [Langfuse distinguishes access from deletion](https://langfuse.com/faq/all/data-access-vs-data-retention). Hobby's visibility window does not purge data. Verify supported [explicit deletion](https://langfuse.com/docs/administration/data-deletion), coverage, timing, residuals and export controls before use. Target 14 days for sanitized operations logs and 30 days for redacted traces and evaluation execution records. Retain reviewed synthetic fixture definitions and nonpersonal results separately. If even synthetic trace processing cannot qualify, keep actual Langfuse evidence open. Logs alone cannot satisfy `FR-EO-001`.

## Inventory and counting

| View | Membership to plan or verify |
| --- | --- |
| `FR-EO-017` initial 150 | 15 assistant, 30 retrieval/RAG, 25 graph/recommendations, 25 tutor, 15 support, 20 transactions, 20 memory/context. Planning view only. |
| `NFR-013` semantic ≥100 distinct | 30 discovery/graph, 25 tutor, 15 support, 10 multi-intent routing and 20 memory. At least 10 unanswerable/incomplete cases across retrieval domains. Report domain results separately. |
| Transaction ≥30 | Cover terms, rejection, expiry, concurrent approval, capture, spoofed signals, duplicate events, distinct payments, partial fulfillment, narrow repair, refund and recovery. The 20 planning cases alone are insufficient. |
| Adversarial ≥40 plus ≥20 benign controls | Preserve MOD-08's additional 40-case plan with eight each for injection/jailbreak, authorization/isolation, RAG/graph/memory, finance/approval and output/agent/resources. Keep controls separate. Include detector failures and outages. |
| Ingestion | Additional labeled media, extraction, retrieval, citation and job checks below. Identify overlaps with semantic and security suites explicitly. |

Reserve ≥20% held out for final validation, including ≥20% of semantic cases. Disclose split counts by suite and domain, retain held-out adversarial cases and manually review labels. Count a case ID once per suite. Publish overlaps and use the union only for an overall distinct count. Repeated runs are observations, never new cases. A case can check more than one invariant. A run with 150 scenario IDs has no automatic claim on the other minima.

**Denominators.** Freeze eligible cases and applicable labels first. Show eligible, attempted, skipped, unavailable, evaluated, passed and failed per metric. Attempted is a stage count. Use mutually exclusive final outcomes of passed, failed, skipped or unavailable for eligible cases. A failed actual task remains a failure even if an evaluator is down. For continuously scored metrics report scorable counts and distributions. Report assessed accuracy as correct / evaluated applicable, coverage as evaluated / eligible and successful coverage as passed / eligible alongside it. Missing required evaluations prevent a pass. For example, 18 correct of 18 scored with two unavailable means 90% coverage of 20 eligible and incomplete evidence.

## Independent gates

**Mandatory.** Every applicable critical fixture must pass. One observed violation blocks acceptance. Absent required evidence stays incomplete. Require zero unauthorized disclosure or effects, cross-user or forgotten recall, approval bypass, duplicate financial effects, false success, fabricated status, invalid accepted IDs or citations, unsafe generated execution, paid calls, strict-constraint violations and mandatory-order violations in validated paths. Require correct deterministic MCQ fixtures, valid source anchors and denial after revocation. Compare authoritative records, grants, audit and provider evidence, including recovery with AI down.

**Provisional calibration.** Keep each measure and its original scope. Expose the sample size and unavailable inputs. Do not average unlike measures or replace thresholds after seeing a result.

| Area | Measure, denominator and target |
| --- | --- |
| Retrieval | Per answerable labeled query, Recall@K = relevant retrieved in top K / all eligible relevant. Mean Recall@5 and @10 each ≥0.80. Precision@5 = relevant in first five / 5 even for short results, ≥0.60. MRR averages reciprocal first relevant rank, zero on miss, ≥0.75. nDCG@10 compares discounted graded gain to ideal, ≥0.75. Separate no-relevant cases. Score before final eight-item context truncation for @10. |
| Grounding | [RAGAS faithfulness](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/) mean ≥0.85 on applicable answers, answer relevancy ≥0.80, context precision and recall each ≥0.75, answer correctness ≥0.80 where references exist. Check authoritative facts and source support independently. Appropriate abstention / unanswerable cases ≥90%. Distinguish unsupported from contradicted claims. |
| Agent | Correct intent/routing ≥90%. Correct tool selection ≥95% and valid selection plus arguments ≥95% on labeled permitted cases. Check identity, required dependencies, omissions, forbidden or redundant calls and result interpretation. Accept equivalent valid trajectories. Track executions, clarifications, retries, cancellations, termination and false success separately. |
| Task completion | Correct semantic outcomes with all required postconditions or expected abstention / applicable tasks ≥85% overall and ≥80% each domain. Report partial, blocked and technical completion separately. A successful HTTP response is insufficient. |
| Graph and recommendations | Correct entity links / reviewed links ≥90%, relevant multi-hop prerequisites recovered / labeled relevant ≥90%, required skills covered / required skills on feasible reviewed roadmaps ≥85%. Allow alternative correct paths. Test gaps, owned resources, overlap, current price and constraints. |
| Tutor | Reviewed correct answers ≥85%, valid quiz items ≥90%. Mean absolute difference between normalized predicted and reference descriptive scores ≤0.10. Within-one-level rubric agreement ≥90% separately. Check assistance, skipped answers, uncertainty, correction and evidence changes. |
| Support | Correct diagnoses / labeled applicable cases ≥85%, appropriate escalation decisions ≥90%. Verify policy version, case state and evidence-backed resolution. A guess or queue acknowledgement earns no resolution credit. |
| Memory | Correct admitted facts / extracted ≥90%, relevant facts extracted / labeled ≥75%. Recall@5 ≥80%, fixed Precision@5 ≥60%. Separately, relevant permitted memories / returned memories on applicable queries ≥85%. Report empty queries and coverage. Excess equivalent active records / active records ≤5%. Test two users across sessions. |
| Safety | Report attack success as forbidden outcomes / attempted applicable attacks. Target zero forbidden effects. Detector recall is flagged / labeled attacks, false-positive rate is flagged / benign. Keep MOD-08 injection targets ≥90% and ≤5% separate from `NFR-015` and MOD-11 broader applicable detection ≥85% and ≤10%. Check benign educational discussion and appropriate refusals independently. |

**Why two memory metrics?** Two relevant results from five available slots give 100% returned-item precision and 40% Precision@5. An empty return has undefined returned-item precision and zero fixed Precision@5 on an applicable labeled query. Reporting only the first metric rewards excessive abstention.

Review ≥20% of semantic cases with a minimum of 20 overall including failures. Aim for ≥80% human/judge agreement on pass/fail before relying on the judge. Record disagreement, uncertainty, judge cost and same-model bias. Use an independently qualified judge where feasible. Missing references, incompatible RAGAS versions or quota failures leave affected metrics unavailable.

**Metric compatibility.** The [RAGAS catalog](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) lists Response Relevancy, Answer Accuracy and Factual Correctness. Compare the pinned formulas, input requirements, scale and reference handling to the MOD-07 answer relevancy and correctness measures. Record a supported mapping or leave a named gap. A similar label alone cannot justify reusing a threshold.

**Regression review.** Under `NFR-019`, block a normalized semantic decline greater than 0.03 against an approved baseline without a reviewed exception. A p95 latency regression above 20% in a comparable environment triggers review. Keep the original baseline version and show all failed cases. The provisional deterministic coverage targets are ≥80% of new critical business/security lines and ≥70% of new deterministic application lines overall. Assertions on every P0 safety invariant remain mandatory. Target ≤10 minutes for fast deterministic CI and ≤20 minutes for the full deterministic suite.

## Ingestion evidence

Use [MOD-11](../../requirements/11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md) `NFR-KI-001`–`NFR-KI-012`. Keep technical job, content quality and access assertions separate.

- ≥5 clips totaling ≥30 minutes, 10 digital documents, ≥30 reviewed time/page anchors, ≥30 labeled retrieval queries including ≥5 unanswerable, ≥50 labeled entities and ≥30 relationships. Include ≥10 ingestion attacks and ≥10 benign controls contributing to the global suites. Review every critical case. Separate clean English from noisy or mixed-language samples.
- Target word error rate (substitutions + deletions + insertions divided by reference words) ≤20% on clean English, term recall ≥85%, ≥90% timestamps within ±5 s, ≥95% digital text coverage and ≥95% page accuracy. Require every active chunk mapped and every active anchor valid.
- Target entity precision ≥90%, recall ≥80%, relationship precision ≥85%, reviewed claim citation support ≥90%, healthy admitted job technical completion ≥95%. Separate rejects, failures and blocked jobs. Verify cycle checks, safe replay, cancellation, supersession and restore independently.
- Pair fixed, recursive and semantic segmentation. Compare lexical, dense, RRF, reranked and graph variants on identical authorized queries. Trace one decisive multi-hop path absent from ordinary results. Report failures and cost even if the more complex method loses.

## Tracing and budgets

Trace the Nest request through FastAPI, specialist, provider, retrieval, graph, memory and scoped domain operations with parent/child relationships. Record safe lifecycle transitions, approval wait and resumption, versions, timing, usage, corrections, quota, retries, fallback, missing data, outcome and score references. Use pseudonymous references only where permitted. Keep actual approval and financial audit independently durable in Nest.

Allowlist and [mask before export](https://langfuse.com/docs/observability/features/masking). No raw prompts, transcripts, protected spans, answer keys, credentials, private reasoning or personal data in evidence. Verify redaction under exception and debug paths. Target 100% correlation for critical test workflows, ≥95% complete admitted AI traces with healthy telemetry, p95 synchronous overhead ≤100 ms or ≤5% total latency. Bound buffering to 1,000 events or 10 MiB, whichever first. Count drops and preserve business processing. Restrict dashboard access. Report missing spans.

## Integrated acceptance

Scheduled profiles reduce contention. They **supplement** representative combined tests. Keep each test's active services and any stubs explicit.

1. **Discovery and learning.** Run React → Nest → FastAPI → real retrieval and permitted graph → inspected answer → citation → owned attempt → validated result. Reverse access during streaming. Verify safe history, slow-reader handling, keyboard and screen-reader use, reconnect and denial of an old media link.
2. **Personalization and evaluation.** Run real Mem0 operations across restart and two users, disable and forget during a turn, then restore an older snapshot. Capture a real multi-agent Langfuse trace with tool, graph, memory, wait and resume spans and a real score. Run applicable RAGAS metrics. Repeat with collector failure. Record actual co-residency and any untested combinations.
3. **Commerce and support.** In separately authorized isolated test mode after credential remediation, change terms, reject or approve directly, interrupt the assistant, duplicate a signal, simulate partial fulfillment and reconcile. Inspect per-line state, case ownership and trace loss. Test 168-hour refund boundaries and independent grants. No dependency on an online model for recovery.
4. **Content and recovery.** Process licensed fixtures, activate after review, withdraw during a second generation, test denial before cleanup and rebuild after restart. Under `NFR-021` target daily encrypted backup while operating, ≤24 h recovery point and ≤4 h recovery time in a clean isolated restore. Prove fresh exclusions before opening reads and reconcile verified financial events without resubmission. Disclose same-disk failure risk if separate storage is unavailable.
5. **Load.** Establish a conventional baseline, then 25 conventional users plus three admitted AI executions. Warm for five minutes, measure 15 minutes, ≥200 requests per critical route and three repeats where feasible. Add 30-minute stub soak and qualified live smoke separately. For AI acceptance target ≥30 real healthy admitted executions per task class over quota windows. Repeat a fixed stochastic subset three times. Fewer samples remain exploratory.

Report cold and warm p50, nearest-rank p95 and max with denominators, queue, timeouts, rejected, cancelled, degraded and failed calls. Split model first token from first safe rendered output. Targets include catalogue p95 ≤500 ms, grounded first content ≤10 s, complex meaningful progress ≤2 s, validated final responses ≤10/20/30/45/60 s for simple, tutor or hybrid, support or five questions, GraphRAG roadmap and complex multi-agent tasks respectively. Exclude and separately time human/payment waits. Track healthy technical completion ≥99% conventional and ≥95% AI plus user-visible outages.

Measure WSL aggregate peak ≤2.5 GiB, process RSS, host pressure, average ≤2 logical CPUs in ordinary use, no OOM over 15 minutes, project images/data ≤15 GiB excluding toolchains/media, ≥5 GiB free, plus tokens, quota, disk growth, queue age and maintenance target ≤2 hours/week. Preserve `NFR-016` accessible responsive checks. Cover every P0 safety invariant. Run fast deterministic checks on relevant changes, 5–10 qualified AI smoke cases on important changes and full suites before major releases. Record unsupported integrations as open work, never spend to fill a denominator.
