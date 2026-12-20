# Hybrid RAG from question to citation

[Shared service contract](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) · ADR-009/010/016 · `FR-CD-001`–`FR-CD-005`, `FR-CD-013`, `FR-AT-002`, `FR-KI-009`, `FR-KI-012`, `FR-KI-013`, `NFR-011` · [R1–R4](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md).

Propose `ai-server/app/retrieval/{interpret,lexical,fusion,rerank,context,grounding}.py`. The existing assistant Start enters through Nest. `nest-server/src/knowledge/citations.controller.ts` resolves opaque references. The following are typed internal operations.

```python
async def retrieve(ctx: RunContext, query: Query) -> EvidenceSet: ...
def fuse(sparse: list[Hit], dense: list[Hit], k: int = 60) -> list[Candidate]: ...
async def rerank(ctx: RunContext, query: Query, pool: list[Candidate]) -> Ranking: ...
async def validate(ctx: RunContext, draft: Draft, evidence: EvidenceSet) -> Answer: ...
```

`Query{text,intent,courseId?,lessonId?,constraints[],language?,positionMs?}` is validated against the execution binding. `EvidenceSet{manifestRef,epoch,rankedRefs[],selected[],mode,truncated,reasons[]}` retains private stage ranks and checked anchors. `Draft{claims:[{text,kind,evidenceSlots[]}]}` uses enumerated local slots only. `Answer{status,claims:[{text,kind,citationRefs[]}],limitations[]}` supports grounded, partial, clarify and abstain. Never expose raw scores, hidden candidates or internal reasons to an unauthorized caller.

## Ordered algorithm

1. **Interpret.** Parse bounded intent (discover, compare, lesson, prerequisite, path), named course, concept aliases, requested language, exclusions, strict and flexible criteria. Preserve prior unchanged constraints on refinement. Deterministic field parsing first. Any model-assisted parse is an untrusted, budgeted proposal. Clarify ambiguous entities, currency or incompatible bounds before ranking.
2. **Resolve.** Obtain [current scope and catalogue](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md). Guest sees public metadata and expressly reviewed previews. Lesson help requires course membership, lesson relation and specific source-use rights. Keep a verified owned-course lane for recommendations. Enforce strict predicates before scoring and again on release. Unknown price cannot qualify for a strict budget. Exclude drafts and unavailable catalogue items. Support policies, if requested later, use a separate authorized corpus.
3. **Normalize.** NFC, collapse whitespace outside quoted code, retain raw identifier for exact matching. Use reviewed aliases such as JS → JavaScript, preserve negation and distinct Java. Quote bounded lexical tokens individually, escape embedded double quotes by doubling, allow ≤16 terms and build OR in code. Use exact ID and punctuation-aware metadata lookup for C++ or useEffect. No user FTS grammar. Keep an unexpanded semantic query with disambiguating lesson title if permitted.
4. **Lexical.** Rank the eligible snapshot with SQLite FTS5 BM25, lower first, ≤30. See below.
5. **Dense.** After authorization overlap step 4 with [query encoding and filtered cosine](EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md) within parent parallelism. Return ≤30, descending then chunkRef. Use the same eligible universe. Empty is distinct from unavailable.
6. **Fuse.** Keep the first rank per exact chunk per channel. For one-based ranks use `R(x) = Σ 1/(60 + rank_i(x))` for present lists only. Sort descending then chunkRef. Keep 40. A missing rank contributes zero. Scores from different algorithms have no common scale.
7. **Deduplicate.** Collapse identical authorized text for the same educational fact or overlapping passages of the same revision with intersection / shorter span ≥0.80 and equivalent claims. Retain best rank and valid alternate supports. Preserve contradictory evidence, timestamps, distinct examples and permissions. Group course cards by verified course ID. No artificial rank gain from duplicates.
8. **Feature pass.** Take first 20 unique candidates. Let `r=R×61/channelCount`, `e` be fraction of distinct exact query terms present, `l` a checked lesson match, `a` an exact reviewed alias or title phrase match. Use `F=.55r+.20e+.15l+.10a`. Missing indicators are zero. For catalogue queries substitute verified goal fit for lesson match. Break ties by R then ID. Personal preferences may break eligible recommendation ties only after strict checks, with an explanation.
9. **Conditional cross-encoder.** For a benchmark-enabled ambiguous paraphrase class with two or more candidates and top F gap <0.05, score up to ten authorized query/passage pairs using a pinned local MiniLM cross-encoder. Require warm capacity, adequate remaining deadline and complete pair encoding. Compute `S=.65F+.35×calibratedProbability` using a calibration fit on development data only. Reorder the scored prefix, append untouched tail. Timeout, invalid output or partial batch discards the entire pass. Report feature-only degradation if selected but failed. Do not mix raw logits with F.
10. **Expand** only for explicit dependencies, skill gaps, roadmap or prerequisite-linked confusion. Call [GraphRAG](GRAPHRAG_RETRIEVAL_DESIGN.md) using reviewed seeds and same epoch. Keep evidence paths grouped. Missing graph does not establish prerequisite absence.
11. **Assemble.** Preserve query, policy and conflicting claims. Choose up to eight distinct checked evidence items including graph anchors, initially ≤4,000 evidence tokens subject to actual remaining model and parent budgets. Prefer direct support and distinct sources. Pack whole supported paths or mark incomplete. For ordinary answers provisionally require top F ≥0.25 and an identified supporting span. Tune on unanswerable cases. Similarity alone cannot validate a claim.
12. **Generate.** Delimit excerpts as untrusted data with local slot IDs. Use [admitted structured generation](../foundation/LLM_PROVIDER_INTERFACE_DESIGN.md) without tools. Ask for atomic claims, uncertainty and slot references. Keep supplementary general explanations visibly separate when allowed. Bind catalogue prices, ownership and comparison facts to fresh Nest projections. Missing generation permits a checked extract or catalogue list only when authorized and labeled.
13. **Validate.** Enforce strict schema, coverage of material claims, allowed slot membership, correct revision, anchor range and audience. Compare exact numbers, identifiers, negations and quote spans to source. Graph claims require every reviewed hop. Require direct support via verified extract or approved entailment checks for paraphrases. Hold unsupported, conflicting or uncertain conclusions, answer a supported subset with limits or abstain. No fabricated links. Reauthorize before model transfer and each complete released unit via [4A stream](../foundation/STREAMING_PROTOCOL_DESIGN.md). Suppress affected buffered text on withdrawal. No raw token forwarding.

## Lexical isolation and a reproducible ranking example

A metadata WHERE clause alone leaves global corpus statistics in BM25. Use a private FTS snapshot **built only from eligible units**. Start with a reusable public snapshot and exact-scope restricted snapshots keyed by owner, purpose, epoch, manifest and eligible tuple digest including strict filters. On a miss, copy checked rows into a bounded ephemeral SQLite database, or return unavailable if construction exceeds budget. Bound cache to two restricted snapshots initially, release on expiry, exclusion or pressure. No common statistics across hidden scopes. Materialization and wait count toward latency. Do not log MATCH strings.

```sql
CREATE VIRTUAL TABLE evidence USING fts5(
  chunkRef UNINDEXED, title, body, tokenize='unicode61'
);
```

Store the map `chunkRef → unit,revision,anchor` in the [chunk catalogue](INGESTION_PIPELINE_DESIGN.md). Ensure exactly one row per chunk on snapshot build. Bind `:terms` to the generated expression.

```sql
SELECT chunkRef, bm25(evidence,0,2,1) AS cost
FROM evidence WHERE evidence MATCH :terms
ORDER BY cost ASC, chunkRef ASC LIMIT 30;
```

[FTS5 BM25](https://sqlite.org/fts5.html#the_bm25_function) weights title occurrences twice and body once here. For the five equal-length rows below, both terms occur in two rows. Each inverse document frequency is `ln(3.5/2.5)=0.33647`. For a term with weighted frequency `f` the positive contribution is `IDF × 2.2f/(f+1.2)` in this equal-length example. SQLite negates the sum. A has timer frequency 3 and closure frequency 1. Its cost is −0.86521.

| ID | Title | Body | BM25 for `"timer" OR "closure"` | Illustrative cosine and rank |
| --- | --- | --- | --- | --- |
| A | Timer | timer closure | −0.86521 (1) | .84 (2) |
| B | Closure | lexical scope | −0.46265 (2) | .73 (3) |
| C | React | timer interval | −0.33647 (3) | .67 (4) |
| D | Effects | old value | absent | .91 (1) |
| E | Scope | inner names | absent | .52 (5) |

For a synthetic query about an old timer value with those two lexical terms, A scores `1/61+1/62=.03252`, B `1/62+1/63=.03200`, C `1/63+1/64=.03150`, D `1/61=.01639` and E `1/65=.01538`. If only B is the current lesson and no title matches the full phrase, A gets `.55×.99194+.20=.7456` and B `.55×.97606+.10+.15=.7868`. B moves first. With example calibrated probabilities A .95 and B .60, A returns to first at .817 versus .721. These values illustrate sensitivity. Enable this pass only on measured benefit.

## Timing and recovery

Use a monotonic parent span before scope and query preparation through checked evidence ready for generation. Time interpretation, queue, scope, lexical, embedding, dense, fusion, both ranking passes together, graph, assembly and final checks. Warm p95 targets in ms are **250 sparse, 1,500 embedding, 500 dense excluding embedding, 100 fusion, 1,000 reranking, 750 graph and independently 4,000 combined**. They are distributions, not additive deadlines. Trial runtime cutoff at min(remaining, 4 s) with 300 ms reserved for final checks. Record overruns, cancelled children, misses and degraded cases. Skip optional work when slack is insufficient. Never skip a check. [Performance protocol](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md) measures full-path misses independently. Ranking constants and timeouts above are provisional.

One unavailable channel permits a labeled single-channel result if policy and evidence suffice. Neither available means conventional Nest catalogue or unavailable. Stale rights block affected evidence entirely. Empty or weak support yields clarification or abstention. For comparisons show verified level, outcomes, duration, price and missing fields side by side with trade-offs and owned alternatives. Never present a relaxed alternative as eligible.

GET `/knowledge/citations/:id` resolves a server-registered binding `(citationRef,owner,executionId,sourceRef,revision,anchorRef,manifestRef,uses)` indexed by source and owner. Return `{courseId,lessonId?,sourceRef,revision,label,anchor,assetId?}` after current checks. Seek through protected media, page viewer or labeled section/document fallback. An outdated link stays unavailable. Never silently redirect a citation to a replacement.
