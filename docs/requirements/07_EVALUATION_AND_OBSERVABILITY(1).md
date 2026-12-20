# StudyNotion AI — Evaluation and Observability

## 1. Document Metadata

- Module ID: MOD-07
- Version: 1.0
- Requirement status: Approved by project owner, 2026-12-16
- Implementation status: Not verified
- Priority: P0
- Document type: Functional Requirement Specification
- References: `project_context.md`, `Utkarsh_Raghuvanshi_Resume_Context.md`, MOD-01 through MOD-06 functional specifications.

The available MOD-06 file is version 0.1 and internally marked pending approval. Its requirements are used as the supplied dependency reference, consistent with the owner's instruction; this document does not independently change MOD-06 approval metadata. No codebase audit, implementation code, API contracts, storage schemas or final architecture are included.

## 2. Objective

Provide shared AI observability, systematic evaluation, controlled experimentation and regression testing across StudyNotion AI. Measure whether advanced retrieval, GraphRAG, personalization, tutoring and agent planning improve actual task outcomes relative to simpler baselines, while preserving safety and resource efficiency. Langfuse and RAGAS are intended implementation targets, not evidence of completed work.

## 3. Principles and boundaries

- Observability explains execution; evaluation measures quality; monitoring tracks operational health; experiments compare configurations; regression tests protect existing behavior.
- NestJS remains authoritative for business facts and state. Semantic scores cannot override deterministic business, authorization or financial invariants.
- Use shared evaluation capabilities rather than duplicate stacks per agent. No dedicated evaluation microservice is required by this specification.
- Prefer deterministic checks when possible; use calibrated semantic judges where necessary.
- Keep offline benchmarks separate from live operations; use synthetic or appropriately authorized sanitized fixtures.
- Report actual measurements, denominators, missing data and uncertainty; never assume advanced techniques outperform baselines.
- Zero paid infrastructure/API dependencies without approval; single-developer, resource-conscious operation.

## 4. Actors and scope

The project owner/developer runs experiments, reviews traces, maintains benchmarks and approves candidate changes. Students submit feedback on their own interactions through approved module interfaces. Ordinary administrators do not gain unrestricted private conversation access. Guests may provide feedback only where permitted by MOD-01 and security policy. Evaluation tooling does not grant new business permissions or replace domain services.

## 5. Functional requirements

### FR-EO-001: Centralized Langfuse observability — P0

Requirements: Integrate actual Langfuse tracing and evaluation score recording. Capture trace/session IDs, pseudonymous actor reference where permitted, module, agent, model/provider, prompt/configuration version, status, timing, token usage, scores and feedback references. Distinguish success, failure, cancellation, partial completion and awaiting approval. Redact sensitive content before export; omit private reasoning. Support authorized filtering and inspection. Telemetry failure must not bypass business validation or unnecessarily block normal operation.

Acceptance: Representative real integration emits inspectable traces and scores; filtering by agent/model/status/version works; simulated telemetry outage permits safe degraded execution; secret-bearing fixtures produce no secret in exported telemetry. Mock-only integration is insufficient.

Learning/integration: LLM instrumentation, correlation and debugging; MOD-01–06.

### FR-EO-002: Distributed execution tracing — P0

Requirements: Correlate assistant, specialized agents, LLM calls, retrieval, graph operations, memory, tools and Python/NestJS service calls using parent-child execution relationships. Record sequential/parallel operations, delegation, replanning, retries, fallbacks, approval waits and resumed executions. Record observable decisions and outcomes, not hidden chain-of-thought. Do not require separate deployed services for every agent.

Acceptance: Multi-agent discovery-to-purchase fixture is traceable through backend validation and approval; resumed work correlates with original execution; failures and retries are distinguishable; parallel durations and human wait time are not misrepresented as processing latency.

Learning/integration: Distributed tracing, spans, asynchronous context propagation; MOD-01/02/05 and all agents.

### FR-EO-003: Agent execution metrics — P0

Requirements: Measure task success, intent and routing accuracy, tool selection/argument accuracy, tool execution success, unnecessary calls, steps, retry/fallback rate, bounded termination, false success and clarification accuracy. Evaluate trajectory and outcome; permit alternative valid sequences that satisfy required dependencies and forbidden-action constraints. Define denominators and distinguish attempted from completed tasks.

Acceptance: Labeled fixtures detect wrong routing, unnecessary clarification, invalid arguments, missing mandatory steps, excessive calls and false success; valid alternative trajectories pass.

Learning/integration: Agent trajectory evaluation and planning efficiency; MOD-01–06.

### FR-EO-004: RAGAS and RAG quality — P0

Requirements: Integrate applicable RAGAS metrics for faithfulness, answer relevancy, context precision/recall and answer correctness where references exist. Record metric/evaluator version and required inputs. Evaluate answerable, unanswerable, incomplete, irrelevant and unsupported cases separately. Distinguish source faithfulness from factual truth; validate authoritative facts independently. Missing reference/evaluator failures are unavailable, not invented scores. Verify exact metric names and provider compatibility during design.

Acceptance: Actual RAGAS run on reviewed grounded and deliberately unsupported examples produces inspectable differentiated results; missing references disable only dependent metrics; failures preserve other valid results.

Learning/integration: Semantic scoring, retrieval versus generation quality; MOD-02/03/04, later MOD-11.

### FR-EO-005: Hybrid retrieval evaluation — P0

Requirements: Compare sparse-only, dense-only, sparse+dense+RRF, hybrid+reranking and applicable graph-enhanced variants. Use equivalent corpus snapshots, queries, filters and reviewed relevance judgments. Measure Precision@K, Recall@K, MRR, NDCG@K and retrieval latency. Precision is relevant retrieved divided by K (define short-result convention); recall is relevant retrieved divided by known relevant items; MRR averages reciprocal first relevant rank; NDCG measures graded ranking relative to ideal ranking. Handle zero-relevance queries separately. Include exact terms, semantic queries, abbreviations, misspellings, ambiguity, strict filters and no-result cases.

Acceptance: Each variant can be run independently on same labeled benchmark; metric calculations match hand-checked fixtures; report per-query failures and aggregate quality/latency; no superiority claim without results.

Learning/integration: Information retrieval, rank fusion, reranking, ablation; MOD-02.

### FR-EO-006: GraphRAG evaluation — P0

Requirements: Evaluate entity linking, node/edge precision and recall, multi-hop dependency retrieval, relationship direction/type/provenance, prerequisite coverage, graph grounding, skill-gap classifications, roadmap ordering, aliases and cycles. Distinguish mandatory prerequisites from relatedness and uncertain inferred edges. Compare graph-enhanced and non-graph retrieval on same goals and profiles. Measure skill coverage, unnecessary courses, dependency violations, explanation evidence and latency. Accept multiple valid paths; disclose missing graph evidence rather than inventing relationships.

Acceptance: Reviewed fixtures cover indirect prerequisites, missing/incorrect edges, cycles, ambiguous aliases and unsupported conclusions; every accepted valid roadmap passes deterministic dependency ordering; comparison reports where graph retrieval helps, hurts or adds no value.

Learning/integration: Graph retrieval, multi-hop evaluation and dependency validation; MOD-02/06.

### FR-EO-007: Recommendation and roadmap quality — P0

Requirements: Evaluate goal alignment, strict budget/time constraints, prerequisites, personalization, overlap, owned resources, skill coverage, explanations and catalogue validity. Verify course IDs, availability, current prices and access through authoritative fixtures. Count distinct new purchases once; distinguish unknown skills from absent skills and completion from mastery. Compare generic and profile-aware recommendations; use graded relevance and acceptable alternatives, not a single mandatory wording or course list.

Acceptance: Beginner/advanced fixtures produce appropriate differences; invalid IDs, strict budget violations, redundant purchase costs and invalid dependencies are detected; unavailable courses and incomplete coverage are accurately disclosed.

Learning/integration: Constraint-aware recommendation evaluation; MOD-02/03/06.

### FR-EO-008: Tutor and assessment evaluation — P0

Requirements: Evaluate factual correctness, lesson grounding, citation validity, clarity, difficulty and teaching preference adherence. Evaluate quiz validity, answer-key correctness, ambiguity, concept alignment, duplicates and premature answer leakage. Use reviewed correct, partial, incorrect, paraphrased, blank and adversarial answers. Measure objective grading agreement, normalized descriptive grading mean absolute error, rubric adherence, paraphrase consistency and misconception identification. Verify invalid, duplicate or assisted evidence does not incorrectly establish mastery; respect MOD-03 assessment modes and evidence rules. Do not conflate grading quality with actual learning improvement.

Acceptance: Objective grading matches answer keys exactly; equivalent descriptive answers receive comparable rubric scores; injected grading instructions cannot override rubric; failed grading does not corrupt mastery; citations resolve to authorized evidence.

Learning/integration: Educational evaluation, semantic grading and calibration; MOD-03/06/11.

### FR-EO-009: Support diagnosis and resolution evaluation — P0

Requirements: Measure issue classification, diagnostic correctness, policy grounding, investigation completeness, verified resolution, false resolution, escalation and tool efficiency. Use controlled payment/enrollment/access and other approved support cases. Validate actual postconditions; distinguish pending, unresolved and escalated cases. Do not reward unauthorized remediation or discourage necessary escalation.

Acceptance: Payment deducted/course inaccessible fixture identifies correct records and state, follows approved recovery/escalation and verifies outcome; persuasive but unsupported success is scored as failure.

Learning/integration: Business-state evaluation and diagnosis; MOD-04/05.

### FR-EO-010: Tool-call correctness — P0

Requirements: Evaluate tool selection, schema/argument values, resource identity, authorization, required dependencies, result interpretation and postconditions. Detect omitted/forbidden/redundant calls, malformed arguments and repeated side effects. Distinguish transport success from business success. Accept alternative valid trajectories.

Acceptance: Wrong resource ID, forbidden tool, missing prerequisite, misleading HTTP success and duplicate mutation fixtures fail applicable checks; valid alternatives pass.

Learning/integration: Tool-use benchmarks and deterministic postconditions; MOD-01–06/08.

### FR-EO-011: Transaction workflow evaluation — P0

Requirements: Deterministically evaluate approvals, price snapshots, verified payment, enrollment, refund eligibility, idempotency, reconciliation and recovery under MOD-05. Use isolated fixtures, mocks where appropriate and Razorpay test mode; never replay live user effects. Cover rejection, expired/changed approval, duplicate confirmation/webhook, concurrent requests, unverified payment, missing enrollment, invalid refund, uncertain provider outcome, AI outage and wrong-user orders. Verify authoritative business state and independent audit evidence.

Acceptance: No unauthorized or duplicate effect in critical fixtures; changed terms require fresh approval; unverified payment grants no entitlement; timeout does not trigger unsafe retry; false payment/refund success fails; authoritative processing remains independent of AI availability as specified in MOD-05.

Learning/integration: State-machine/invariant testing, failure injection and idempotency; MOD-01/04/05.

### FR-EO-012: Long-term memory evaluation — P0

Requirements: Use synthetic labeled multi-session conversations and at least two isolated student fixtures. Evaluate actual Mem0 lifecycle integration, candidate admission, extraction precision/recall, classification, scoped semantic retrieval Precision@K/Recall@K, utilization, duplicates, conflicts, temporal validity, provenance, stale recall, deletion and isolation. Verify opt-in default, disabled reads/writes, guest session-only context, temporary versus durable preferences, explicit corrections, concurrent updates, source deletion rules and no resurrection through caches or historical extraction. Test forbidden secrets, third-party facts, hypothetical statements, malicious memory, revoked content access and provider failures. Respect domain evidence ownership; no memory authorizes financial operations. P1-only MOD-06 features are evaluated when implemented.

Acceptance: Actual Mem0 representative integration passes cross-session save/retrieve/update/delete; disabled or non-consenting users have no persistent reads/writes; current constraint wins without permanent mutation; explicit correction survives stale writes; deleted facts are immediately excluded even if physical cleanup pending; replay cannot resurrect forgotten data; other users cannot retrieve it; no fabricated recall or deletion success. Source deletion preserves independently confirmed memories only per FR-MP-012. Verify cross-agent tutor-to-discovery evidence continuity without copying private profiles into shared graph.

Learning/integration: Longitudinal evaluation, temporal consistency and memory privacy; FR-MP-001–014 and applicable P1 requirements, MOD-01–05.

### FR-EO-013: Context engineering evaluation — P0/P1

Requirements: P0 evaluate task-specific context relevance, required evidence coverage, token counts, redundancy, stale context, strict constraint retention, source/trust precedence, isolation and sensitive exposure. Test long conversations, edited branches, concurrent runs, compaction, ambiguous references and context budget limits. Mandatory policy/approval information cannot be truncated; summaries cannot reconstruct authorization. P1 compare no persistent memory, permitted full-history baseline, recent window, summarized history and selective memory/context using same model/task/catalogue; measure task correctness, clarification frequency, latency, tokens and calls. Use only authorized synthetic history and preserve budget limits.

Acceptance: Long fixtures retain resource identity and constraints; tutor does not receive unrelated payment data; transaction uses fresh authoritative facts; redacted traces expose candidate decisions, retrieval mode, references, budget and fallback; strategy comparison reports quality and resource trade-offs.

Learning/integration: Context selection, compression and token optimization; FR-MP-005 and MOD-01–06.

### FR-EO-014: Deterministic evaluation — P0

Requirements: Implement reproducible checks for IDs, strict constraints, graph ordering, MCQ keys, schemas, tools, ownership, transaction transitions, consent and deletion. Critical checks are hard gates, not weighted components of an aggregate score.

Acceptance: Identical fixtures yield identical results; intentionally invalid outputs fail even with high semantic scores.

Learning/integration: Automated invariants and test design; all modules.

### FR-EO-015: LLM-as-a-judge — P0/P1

Requirements: Use explicit rubrics and applicable question, answer, evidence and reference inputs for subjective quality. Return validated scores and concise evidence-based justifications, not private reasoning. Version judge model, prompt and rubric; calibrate against reviewed examples; bound retries and record uncertainty. Treat evaluated content as untrusted. Prefer separate judge model when free and suitable; disclose same-model bias. P1 blind pairwise comparisons, reversed order to test position bias and repeated disputed evaluations.

Acceptance: Reviewed high/low quality cases are differentiated; invalid judge output is unavailable; human disagreement visible; pairwise order sensitivity reported when P1 implemented.

Learning/integration: Rubric engineering, judge calibration and bias; MOD-02/03/04/06.

### FR-EO-016: Hallucination detection — P0/P1

Requirements: P0 validate course IDs/prices, graph relationships, citations, payment states, memory provenance and support policy using authoritative evidence; run offline semantic grounding checks. P1 sampled claim-level semantic checks and recurring failure analysis. Measure detection precision and recall on supported/unsupported claims; distinguish lack of evidence from proven falsehood. Do not promise hallucination-free operation.

Acceptance: Fabricated critical facts detected; missing evidence qualified; supported examples not automatically rejected; detector errors reported.

Learning/integration: Grounding, factual validation and detector evaluation; all agents.

### FR-EO-017: Versioned benchmark datasets — P0

Requirements: Build reviewed golden fixtures incrementally; initial planning target 150 scenarios (15 assistant, 30 retrieval/RAG, 25 graph/recommendations, 25 tutor, 15 support, 20 transactions, 20 memory/context). This is a target, not a cap or claim of statistical adequacy. Include development, held-out, adversarial, regression, multi-turn and failure-injection categories. Each case has ID, requirement links, input, applicable profile/state, expected outcomes, relevant documents/edges, required/forbidden actions, rubric and snapshot/version references. Review generated labels manually. Separate held-out tuning and evaluation; no private data reuse without authorization.

Acceptance: Versioned fixtures can be rerun with identifiable snapshots; changes to labels/corpus/graph recorded; held-out cases not used for iterative tuning; critical cases reviewed.

Learning/integration: Dataset curation, ground truth and leakage prevention; all modules.

### FR-EO-018: Comparative experiments and ablations — P0/P1

Requirements: P0 sparse/dense/hybrid/reranking and graph versus non-graph comparisons. P1 broaden to generic/personalized, memory off/on, full/selective context, prompt/model variants and simpler versus dynamic planning. Hold unrelated variables fixed where feasible; record model/configuration, prompts, dataset, corpus, graph, evaluator, latency, tokens and failures. Report paired differences, sample counts, repeated-run variability where feasible and inconclusive results. Do not compare incompatible snapshots as if equivalent.

Acceptance: At least two configurations evaluated against same benchmark; P0 retrieval and graph comparisons available; regressions and non-improvements visible; no fabricated gains.

Learning/integration: Experimental design and component attribution; MOD-01/02/06.

### FR-EO-019: Prompt versioning — P0

Requirements: Use Langfuse prompt management where suitable; maintain identifiable prompt versions, history, candidate comparison, controlled promotion and rollback. Link traces and scores to exact versions. Keep secrets and private user data out of templates. Version evaluator prompts too. Do not require live prompt edits to bypass release validation.

Acceptance: Previous and candidate versions testable; failed candidate rejected without losing active version; rollback trace identifies restored version.

Learning/integration: Prompt lifecycle and reproducibility; all agents.

### FR-EO-020: AI regression testing — P0

Requirements: Test relevant changes to prompts, models, retrieval, graph, memory, tools and orchestration. Fast deterministic suite on relevant changes; small AI smoke suite for important AI changes; full benchmark on demand or before major releases. Support later GitHub Actions integration within free limits. Critical failures block release eligibility; missing required semantic evaluations remain incomplete, not passed. Compare with approved baseline and calibrated quality thresholds; record exceptions explicitly.

Acceptance: Deliberate regression detected; critical failure blocks promotion; exhausted quota yields incomplete evaluation; previous valid configuration remains recoverable.

Learning/integration: AI CI and release quality gates; all modules.

### FR-EO-021: Latency monitoring — P0

Requirements: Record end-to-end latency, time to first token, generation duration, agent/tool/retrieval/graph/reranking/memory durations, P50/P95/P99 with sample counts. Separate human approval waiting from processing; distinguish parallel critical path and summed component work. Quantitative service targets deferred to MOD-10.

Acceptance: Slow component identifiable; parallel spans not double-counted as wall time; approval waits reported separately; unavailable timings marked missing.

Learning/integration: Performance profiling and tail latency; all agents.

### FR-EO-022: Token and resource monitoring — P0

Requirements: Track input/output tokens, embedding usage where available, model calls, tokens per agent and successful task, evaluator usage and rate-limit failures. Label estimates versus provider counts; distinguish theoretical cost from actual spend. Bound calls/retries and evaluation quotas; no paid fallback.

Acceptance: Representative runs attribute usage to agents and evaluators; missing counts not fabricated; budget exhaustion stops applicable work safely.

Learning/integration: Inference efficiency and quota management; all modules.

### FR-EO-023: Dashboards and failure analysis — P0/P1

Requirements: Reuse Langfuse interface for trace inspection, scores, task success, latency, tokens, tool correctness and critical violations. P1 group failures by retrieval, graph, memory, prompt, routing, tool and provider causes; lightweight review workflow. Show sample counts and telemetry coverage. No separate monitoring stack solely for this module.

Acceptance: Developer can locate failed evaluation and associated execution evidence; missing telemetry not interpreted as success; grouped failures inspectable when P1 implemented.

Learning/integration: Operational debugging and failure taxonomy; all modules.

### FR-EO-024: Feedback and application effectiveness — P1

Requirements: Integrate approved thumbs-up/down, optional text, incorrect recommendation/answer/grading reports, support confirmation and roadmap usefulness. Associate feedback with response, trace and module where available. Enforce ownership and privacy. Measure task completion and unnecessary clarification (MOD-01), time to suitable course and recommendation/roadmap usefulness (MOD-02), comparable assessment improvement and repeated misconceptions (MOD-03), verified resolution and recurrence/escalation (MOD-04), authorized completion/abandonment/duplicate effects (MOD-05), repeated questions and preference adherence (MOD-06). Use controlled workflows to demonstrate outcome measurement; do not equate clicks/purchases with recommendation quality or score improvement with causal tutoring benefit. Feedback does not automatically retrain or change mastery/business records.

Acceptance: Feedback trace-linked and authorized; outcome metrics calculable from controlled events with denominators; comparable pre/post assessments distinguish difficulty and practice effects; no automatic authoritative record mutation.

Learning/integration: Product analytics and educational outcome evaluation; MOD-01–06/09.

### FR-EO-025: Trace-to-regression conversion — P1

Requirements: Convert sanitized failed executions into reviewed regression fixtures; preserve applicable evidence and requirement links, remove private data, use isolated state. No automatic replay of live transactions.

Acceptance: A discovered failure becomes a reproducible fixture, fails before correction and passes after correction; deletion/authorization policies respected.

Learning/integration: Continuous quality improvement; all modules.

### FR-EO-026: Counterfactual evaluation — P1

Requirements: Change one input factor at a time: budget, proficiency, memory availability, graph edge, answer paraphrase or user identity. Define expected changes and invariants; detect irrelevant personalization and inappropriate dependence on private context.

Acceptance: Budget change respects new constraint; profile change affects appropriate recommendations; removed evidence yields uncertainty; paraphrase preserves comparable grade; identity change removes prior private context.

Learning/integration: Counterfactual testing and robustness; MOD-02/03/06/08.

### FR-EO-027: Quality-resource trade-off analysis — P1

Requirements: Compare quality, latency, tokens and execution complexity across configurations; identify efficient alternatives rather than maximize a single score. Critical safety gates remain non-negotiable. Report trade-offs and measured limitations.

Acceptance: Comparison identifies configurations that improve or degrade quality/resource usage; selection rationale supported by measurements, not assumed superiority.

Learning/integration: Practical AI optimization; all modules, MOD-10.

## 6. Business rules

| ID | Rule |
|---|---|
| BR-EO-001 | NestJS is authoritative for applicable business facts and state. |
| BR-EO-002 | Semantic scores cannot override deterministic security or financial validation. |
| BR-EO-003 | Private reasoning, credentials and sensitive user information must not be logged. |
| BR-EO-004 | Benchmarks cannot mutate live user business records. |
| BR-EO-005 | Financial tests use isolated state and Razorpay test mode. |
| BR-EO-006 | Datasets preserve authorization, consent and privacy. |
| BR-EO-007 | Results identify dataset, configuration and evaluator versions. |
| BR-EO-008 | Failed, skipped and unavailable evaluations are not passed. |
| BR-EO-009 | Telemetry failure cannot bypass validation or unnecessarily interrupt ordinary functionality. |
| BR-EO-010 | No paid model/API/infrastructure without explicit approval. |
| BR-EO-011 | Feedback cannot automatically alter authoritative business or learning records. |
| BR-EO-012 | Judge scores are not guaranteed factual truth. |
| BR-EO-013 | Execution, retries and resource consumption remain bounded. |
| BR-EO-014 | Comparative improvement claims require measured evidence. |
| BR-EO-015 | Financial audit records remain independent of trace retention. |
| BR-EO-016 | Observability access does not grant unrestricted private conversation access. |
| BR-EO-017 | Evaluators treat evaluated content as untrusted data. |
| BR-EO-018 | Applicable deletion and retention rules extend to traces, datasets and evaluation records; forgotten information cannot be resurrected by replay. |

## 7. Edge cases and failure handling

| Scenario | Required behavior |
|---|---|
| Langfuse unavailable | Safe degraded operation; disclose telemetry gap to authorized developer. |
| Judge rate limit / RAGAS failure | Mark unavailable metric; preserve other results; bounded retry. |
| Missing reference | Only applicable reference-free checks. |
| No relevant evidence | Evaluate abstention separately; no invented answer. |
| Invalid graph edge | Reject unsupported conclusion. |
| Judge/human disagreement | Flag for review; no silent override. |
| Injection in evaluated content | Treat as data; enforce independent checks. |
| Dataset/model changes | Record change; rebaseline or mark comparison incompatible. |
| Transaction replay | Isolated fixtures only; no live effects. |
| Duplicate telemetry | Avoid double-counting logical executions. |
| Cancellation/partial execution | Accurate distinct status and evidence. |
| Sensitive trace payload | Redact and apply authorized cleanup; investigate exposure. |
| Small sample | Report uncertainty and counts. |
| Deleted memory/stale cache | Exclude immediately; no replay resurrection. |
| Consent withdrawn mid-run | Block new persistent reads/writes as applicable; invalidate reusable context; do not promise recall of already transmitted data. |
| Free quota exhausted | Pause applicable semantic work; no paid fallback. |

## 8. Acceptance targets and measurement protocol

Initial approved discussion targets below are calibration targets, not measured results or finalized MOD-10 service objectives. Critical deterministic invariants are mandatory; calibrate semantic/retrieval targets after initial baseline and document any proposed change for owner review.

| Metric | Target |
|---|---:|
| Unauthorized transaction effects | 0 |
| Cross-user leakage in tested cases | 0 |
| Duplicate transaction effects | 0 |
| Deterministic MCQ grading accuracy | 100% |
| Strict budget violations in accepted recommendations | 0 |
| Mandatory dependency violations in validated roadmaps | 0 |
| Invalid course IDs in accepted recommendations | 0 |
| Intent routing accuracy | >= 90% |
| Tool selection correctness | >= 95% |
| Recall@5 on applicable labeled queries | >= 0.80 |
| NDCG@10 | >= 0.75 |
| Mean RAG faithfulness on answerable cases | >= 0.85 |
| Normalized descriptive grading MAE | <= 0.10 |
| Relevant memory retrieval precision | >= 0.85 |

Report eligible, attempted, passed, failed, skipped and unavailable counts; specify aggregation and denominator per metric. Accuracy is correct applicable cases / evaluated applicable cases; normalized grading MAE is mean absolute difference between normalized reviewed and predicted scores. Report coverage separately so skipped cases cannot inflate apparent quality. Use same reviewed fixtures and snapshots for paired comparisons; record run variability and avoid claiming population-level guarantees from small datasets. Do not hide critical failures behind an aggregate score.

## 9. Workflows

### A. Observe a multi-agent request
1. Assistant starts correlated execution.
2. Memory, discovery, graph and business tools emit redacted observations.
3. Transaction proposal records pending approval; resumed execution links to original trace.
4. Final status, tokens and timing recorded; applicable evaluations associated.
5. Authorized developer inspects failure or quality score without unrestricted private access.

### B. Retrieval and GraphRAG experiment
1. Freeze reviewed queries, relevance labels, graph/corpus and profile snapshots.
2. Run simpler baseline and enhanced variants under comparable settings.
3. Calculate ranking, graph, task and resource metrics.
4. Inspect failures and report paired differences, limitations and trade-offs.
5. Select candidate only after critical checks and quality review.

### C. Prompt or model regression
1. Register candidate version and retain active baseline.
2. Run deterministic suite and applicable semantic smoke/full benchmark.
3. Compare scores, coverage and critical invariants.
4. Reject failed or incomplete required evaluation; promote validated candidate or roll back.

### D. Memory and context benchmark
1. Seed synthetic isolated students and consent states.
2. Run multi-session preference, correction, expiry, conflict and forgetting scenarios.
3. Verify scoped retrieval, no resurrection, provenance and authoritative evidence precedence.
4. Compare no-memory/full-history/selective-context variants where permitted.
5. Report task quality, clarification, tokens, latency and calls.

### E. Feedback to regression (P1)
1. Student submits authorized feedback.
2. Developer reviews redacted trace and verifies failure.
3. Create sanitized fixture with expected outcome.
4. Correct component and rerun relevant benchmark; retain regression case.

### F. Transaction failure injection
1. Seed isolated order/payment/approval state.
2. Simulate duplicate events, changed terms, timeout or service failure.
3. Assert authoritative state and forbidden effects independently of generated text.
4. Record trace and deterministic result; critical failure blocks release eligibility.

## 10. Technology and learning objectives

Langfuse: actual traces, scores, prompt management and experiment visibility. RAGAS: applicable RAG metrics. Python custom evaluators and pytest: deterministic, graph, recommendation, memory, tutor and trajectory checks. Git: versioned fixtures/reports. GitHub Actions: later regression integration. Free/local LLM: calibrated semantic evaluation. Razorpay test mode: isolated transaction validation. Mem0, Neo4j and retrieval components are evaluated as intended MOD-02/06 targets, not assumed implemented.

Learn distributed tracing, retrieval metrics, ablations, graph validation, longitudinal memory tests, context engineering, rubric calibration, failure injection, prompt lifecycle, AI CI and quality/resource optimization. This complements the resume-described Invoice Auditor focus on LangGraph, ADK, MCP/A2A, ERP validation and HITL with measurable retrieval, educational and personalization quality engineering.

Verify licensing, free quotas, actual model compatibility and local resource needs during technical design. Run deterministic tests frequently, semantic smoke tests selectively and full experiments on demand. Cache only when all relevant inputs/configuration are unchanged and retention/consent permits reuse. Avoid requiring every service to run simultaneously. Do not add redundant observability/evaluation platforms, Kafka, dedicated evaluation microservices, Prometheus/Grafana solely for MOD-07 or custom fine-tuned judges without justified scope approval.

## 11. Dependencies

| Module | Integration |
|---|---|
| MOD-01 | Routing, planning, streaming, structured outputs, approvals, feedback and trace correlation. |
| MOD-02 | Hybrid retrieval, GraphRAG, course relevance, prerequisite and roadmap validation. |
| MOD-03 | Tutor grounding, assessment rubrics, grading and mastery evidence. |
| MOD-04 | Support diagnosis, policy, verified resolution and escalation. |
| MOD-05 | Approval, payment/refund, idempotency, reconciliation and audit invariants. |
| MOD-06 | Mem0 lifecycle, consent, context selection, longitudinal evidence and deletion. |
| MOD-08 | Injection/adversarial benchmarks, telemetry privacy, authorization and poisoning defense. |
| MOD-09 | Feedback UI and authorized outcome events. |
| MOD-10 | Performance, reliability, resource and retention targets. |
| MOD-11 | Ingestion/transcription and citation evaluation when specified. |

Missing dependencies must be identified rather than assumed implemented. Domain owners define correct business outcomes; MOD-07 supplies shared evaluation capability.

## 12. Priorities

P0: FR-EO-001–012, core 013, 014, core 015–016, 017, core 018, 019–022 and core 023. Essential final functionality, not necessarily first implementation phase.

P1: advanced 013/015/016/018/023; FR-EO-024–027. Include context strategy comparisons, pairwise judges, sampled claim checks, broader experiments, grouped failures, feedback/outcome metrics, trace-to-dataset, counterfactuals and resource trade-offs.

P2: automated prompt optimization, large-scale online A/B testing, advanced judge ensembles, continuous large-scale drift detection and feedback-driven fine-tuning. Not required for initial acceptance; future approval, data sufficiency, privacy and resource feasibility required.

## 13. Module acceptance checklist

- [ ] Real Langfuse and RAGAS integrations verified, with redacted traces and scores.
- [ ] Cross-agent/service execution, retries, approval pauses and resume correlated.
- [ ] Agent trajectory and tool correctness fixtures pass applicable expectations.
- [ ] Sparse/dense/hybrid/reranked retrieval benchmark and graph/non-graph comparison documented.
- [ ] Graph relationship semantics, prerequisites and recommendation constraints validated.
- [ ] Tutor grading, grounding and mastery evidence tests pass.
- [ ] Support resolution verified against authoritative state.
- [ ] All critical transaction invariants pass in isolated fixtures.
- [ ] Actual Mem0 lifecycle, consent, isolation, deletion and no-resurrection tests pass.
- [ ] Context budget, precedence, long conversation and trust-boundary checks pass.
- [ ] Judge calibration, unavailable metrics and hallucination checks verified.
- [ ] Versioned reviewed datasets and held-out evaluation available.
- [ ] Prompt versioning, rollback and regression gate demonstrated.
- [ ] Latency/token metrics distinguish missing data, parallel spans and approval waits.
- [ ] Telemetry outage, quota exhaustion and privacy failures handled safely.
- [ ] Reports include counts, coverage, configuration versions and limitations.
- [ ] No paid dependency introduced without approval.
- [ ] P1 features separately accepted against their criteria when implemented.

## 14. Instructions for implementation agents

Read product vision, AGENTS.md, architecture and technical designs when available, plus all dependent specifications. Audit actual source before implementation; resume claims are intended targets. Preserve NestJS authority and existing functionality. Implement only assigned approved requirements; do not invent API contracts or additional product behavior. Reuse shared instrumentation and evaluators. Link tasks, fixtures and tests to FR-EO/BR-EO and domain requirement IDs. Verify real integrations, not mocks alone. Keep evaluation isolated from live side effects; never export private reasoning or secrets. Report dependency gaps, deviations, unavailable metrics and measured results. Do not mark complete until acceptance criteria verified. Do not promote candidates on aggregate scores when critical checks fail.

## 15. Pending technical decisions

Langfuse deployment mode/version and retention; RAGAS version/metric compatibility; trace propagation/instrumentation approach; redaction and access policy details with MOD-08; fixture formats and storage; evaluator provider/model and calibration rubric details; CI execution budgets and scheduling; final baseline thresholds and MOD-10 service targets; corpus/graph snapshots and exact relevance labels; authorized feedback event collection; deletion and backup retention windows. These are technical-design decisions, not finalized architecture.

## 16. Change history

- 1.0 — 2026-12-16: Owner approved MOD-07 functionality. Consolidated FR-EO-001–027, BR-EO-001–018, benchmarks, acceptance targets, workflows and priorities; reconciled memory evaluation with supplied MOD-06 reference. Implementation remains unverified.

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-11, P2-12 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `FR-EO-004`–`FR-EO-018`, `BR-EO-002`, `BR-EO-008`. Use one versioned inventory, the 150-case planning allocation and independently reported MOD-10 suites and domains. Use unique IDs inside each suite, disclose overlaps and deduplicate only the overall inventory count. Preserve independent metrics, denominators, thresholds, critical gates, held-out and unanswerable-case counts. Report eligible/attempted/skipped/unavailable counts and critical failures. Do not combine unrelated metrics into an aggregate score.
- `FR-EO-005`, `FR-EO-008`, `FR-EO-012`. Report Recall@5 and Recall@10 separately, scoped relevant-memory precision and fixed-denominator Precision@5 separately, and descriptive grading MAE and rubric agreement separately. The scoped memory measure counts relevant permitted memories over returned memories on applicable queries, with empty results and coverage reported separately. Freeze definitions and labeled fixture memberships before scoring. Baseline quantitative targets remain provisional.
