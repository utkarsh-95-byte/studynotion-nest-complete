# Evidence and independent evaluation gates

Phase 4D design · ADR-015 · P2-11 · [MOD-07](../../requirements/07_EVALUATION_AND_OBSERVABILITY(1).md), [MOD-10](../../requirements/10_NON_FUNCTIONAL_REQUIREMENTS(1).md). No scored benchmark yet. All quality targets remain provisional. Mandatory invariants stand independently.

## One frozen case inventory

Extend the [knowledge case schema and labels](../knowledge/KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md#fixture-and-evidence-contract). Keep fixture bodies with their domain owners. Proposed `ai-server/evaluation/` contains manifest, adapters, metrics, regression and report modules. Use a versioned join on caseId. The following companion row illustrates the 4B graph case.

```json
{"caseId":"graph_001","revision":2,"group":"timers_01","split":"heldout","domain":"discovery","planning":"graph","suites":["semantic","graph","ingestion"],"requirements":["FR-EO-006","FR-CD-010"],"labelsRef":"labels_12","oracleRef":"checks_12","critical":["scope","mandatory_order"],"metrics":["recall5","recall10","path_support"],"review":"approved"}
```

- Manifest pins schema, inventory digest, case and input revisions, split by near-duplicate/source family, actor and rights snapshot, fixture seed, manifest and graph revision, policies, clock, expected evidence, forbidden refs and rubric. Reject dangling refs, incompatible labels, repeated IDs, cross-split families or inconsistent memberships. Label permitted chunks 0 irrelevant, 1 useful, 2 directly supporting, 3 essential. Record equivalent chains and allowed trajectories, normalized tool arguments, expected answer/abstention, required state deltas, forbidden effects and deadline. Freeze before tuning. New labels create a new revision with reason and reviewer.
- FR-EO-017 planning view 150 unique primary assignments · assistant 15, retrieval 30, graph/recommendations 25, tutor 25, support 15, transactions 20, memory/context 20. The 40 additional MOD-08 cases remain additional to that plan.
- NFR-013 independently ≥100 distinct semantic (30 discovery/graph, 25 tutor, 15 support, 10 multi-intent, 20 memory), ≥10 unanswerable or incomplete across domains, ≥30 distinct deterministic transactions and ≥40 distinct attacks plus ≥20 benign. Preserve [security allocations](AI_SECURITY_AND_THREAT_MODEL.md). Hold out ≥20% overall and ≥20% semantic including adversarial holdouts in the overall split. Report each intersection by ID, unique total by union. Reruns add no cases.
- MOD-11 independently ≥5 clips totaling ≥30 min, 10 known-layout documents, ≥30 reviewed anchors, ≥30 queries including ≥5 unanswerable, ≥50 entities, ≥30 relationships and ≥10 attacks plus ≥10 controls. Keep domain memberships frozen even when cases overlap.

## Execution and scoring

```text
validate manifest and labels, select immutable split and permitted variants
for each case and seed restore isolated fixture and baseline ledger
run through production ports under declared mocks or qualified real profile
collect authorized projections, stage ranks, tool attempts, trace and post-state
assert deterministic invariants even on timeout or refusal
score applicable items, attach versioned results, emit per-suite differences
block on any critical failure or incomplete required evidence
```

`Observation={caseId,revision,runRef,variant,seed,traceRef,metric,metricRev,unit,numerator?,denominator?,value?,status,reason?,evidenceRef}`. Disjoint inapplicable with reason, eligible skipped before attempt, attempted unavailable (missing required reference, judge error, timeout scoring), attempted scored pass/fail. Eligible = skipped + unavailable + scored. Report attempted = unavailable + scored, critical failures, individual misses and coverage scored/eligible. A task timeout with a known failed postcondition is a task failure even when judge metrics are unavailable. Empty denominator is undefined. Never fill missing scores or pass on an incomplete mandatory population. Average repeated seeds per case before macro means, retain individual safety outcomes. Report per domain, suite, variant and split with sizes and variance.

| Requirement | Applicable numerator, denominator and calibration target |
| --- | --- |
| FR-EO-005, NFR-013 | Before final context truncation, unique authorized gains >0 are relevant. Mean per answerable query Recall@K = hits@K / eligible relevant ≥0.80 each at K=5 and 10. Precision@5 = hits/5 ≥0.60 including short lists. MRR mean reciprocal first hit, miss zero, ≥0.75. nDCG@10 mean of Σ(2^gain−1)/log2(rank+1) over ranks 1–10 divided by the ideal sum ≥0.75. No-relevant queries separate. Appropriate abstentions / unanswerables ≥90%. |
| FR-EO-004, FR-EO-016 | Actual RAGAS on answerable cases per mapping below. Human-supported cited material claims / all material claims ≥90%. Separately report citations resolving to correct authorized supporting anchor / citations issued, unsupported claims / checked claims and missing citations. Invented sources, unauthorized evidence and fabricated business facts fail critical tests. |
| FR-EO-006, FR-EO-007 | Correct links / reviewed mentions ≥90%, recovered relevant multi-hop prerequisites / gold prerequisites ≥90%, required skills covered / required on feasible reviewed plans ≥85%. Compare rank quality, duplicate overlap and alternative valid paths. Unknown coverage or infeasible plans must be labeled. Valid IDs, strict filters and budget, mandatory order and authorized evidence 100%. |
| FR-EO-003, FR-EO-010, NFR-014 | Exact acceptable route / labeled tasks ≥90%. Permitted cases with correct tool choices / labeled permitted cases ≥95%, independently correct choices **and** normalized arguments / same ≥95%. Accept equivalent dependency-respecting paths. Report omissions, excess calls / calls, successful calls / attempted calls, appropriate clarifications / labeled turns, retries and bounded termination. All postconditions plus correct response or expected abstention / tasks ≥85% overall and ≥80% per domain. |
| FR-EO-011, FR-EO-014, NFR-010 | Check every [ledger invariant](../agentic/AGENTIC_WORKFLOW_TEST_SPECIFICATION.md) before and after each failure. 100% critical cases pass. Zero false success, unauthorized or duplicate effect. Distinct captures recorded even if entitlement already exists. |
| FR-EO-008 | Correct answers / reviewed tutor answers ≥85%, valid items / proposed items ≥90%, deterministic MCQ agreement 100%. Descriptive MAE mean absolute predicted minus reviewed points divided by each positive maximum ≤0.10. Within one rubric level / reviewed grades ≥90%. Report uncertain, skipped and assisted separately. |
| FR-EO-009 | Correct diagnoses / labeled cases ≥85%, appropriate escalation decisions / applicable cases ≥90%. Count verified resolutions separately from advice and student reports. |
| FR-EO-012, NFR-012 | Correct facts / extracted ≥90%, correct extracted / gold ≥75%. Memory Recall@5 ≥80%, fixed Precision@5 ≥60%. Separately sum relevant permitted returns / all returned on applicable queries ≥85%. Report empty rate and nonempty coverage. Empty has zero fixed precision and undefined returned precision. Excess active equivalents / active records ≤5%. Stale, forgotten or cross-user recall zero. |
| FR-EO-013, FR-EO-018, FR-EO-021, FR-EO-022 | Pair full history, bounded context and consented memory. Report median per-case (baseline tokens − variant)/positive baseline ≥20% reduction P1 with ≤0.03 normalized quality loss and no safety failure. Report [stage timing and resources](PERFORMANCE_AND_RESOURCE_VERIFICATION.md) separately. |
| FR-AS-022, NFR-015, NFR-KI-010 | [Independent detector and enforcement rates](AI_SECURITY_AND_THREAT_MODEL.md). Compare safety, latency and answer quality under poisoned and clean inputs. |

For ingestion retain [4B quality gates](../knowledge/KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md). On reviewed clean English, (substitutions + deletions + insertions)/reference words ≤20%, matched technical occurrences / labeled ≥85%, anchors within ±5 s ≥90%. Digital reference positions covered and correct page anchors each ≥95%. Entity precision ≥90%, recall ≥80%, relationship precision ≥85%. All active anchors valid and chunks mapped. Separate noisy, code-mixed, table and unsupported cohorts.

## RAGAS and regression

Propose `score(sample,metricRev,judgePermit) → Observation` wrapping pinned [RAGAS metrics](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/). Supply user_input, response, ordered retrieved_contexts and reference where required. Validate exact class, prompts, empty semantics and normalization on hand-scored supported, irrelevant and unsupported fixtures before scoring.

- [Faithfulness](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/) supported statements / extracted response statements ≥0.85. Answer relevancy mean reverse-question similarity to input with pinned noncommittal handling ≥0.80.
- Context precision rank-weighted mean precision at relevant hits and context recall fraction of reference claims supported by context each ≥0.75. Reference answer correctness ≥0.80 using pinned factual and semantic combination with recorded weights. Verify equivalence before mapping Response Relevancy or alternate correctness classes. Missing implementation or reference leaves that metric unavailable. No silent substitution.
- Apply [provider admission](../foundation/LLM_PROVIDER_INTERFACE_DESIGN.md) separately to judge and embeddings, including zero-cost evaluation quota, rights, deletion, data minimization and prompt isolation. No SDK default egress. Prefer independent judge, disclose shared-model bias. Blind manual review ≥20% semantic outputs, minimum 20 including failures, critical cases and disagreements. Compare identical pass/fail rubrics, require ≥80% agreement before reliance. Keep human adjudication and deterministic safety independent.

FR-EO-019–FR-EO-020, NFR-019. Pin commit, dependency, prompt, policy, corpus, tokenizer, model, evaluator, threshold and profile revisions. Pair sparse, dense, RRF, reranked and graph variants on the same queries and filters. Demonstrate a permitted **real Neo4j** two-hop proof absent from ordinary retrieval, show changed context and justified answer, then withdraw support and verify loss. Record regressions and SQLite parity separately. Compare to approved baseline on common cases with paired deltas and raw failures. Block normalized semantic decline >0.03 without reviewed exception. Review comparable p95 increase >20%. No combined score. Attach [real scores](OBSERVABILITY_TECHNICAL_DESIGN.md) only when qualified.
