# Embedding and vector storage

[Shared contract](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) · ADR-009/014 · `FR-KI-008`, `FR-KI-014`, `FR-KI-017`, `FR-KI-019`, `FR-CD-002`, `NFR-006`, `NFR-011` · [V1–V3](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md).

## Space and encoding contract

Implement later in `ai-server/app/providers/{contracts,admission,local_embedding,gemini}.py` and `app/retrieval/{spaces,vectors,manifest}.py`. Reuse [4A Embedding and Permit](../foundation/LLM_PROVIDER_INTERFACE_DESIGN.md) as written. Only admission obtains an adapter. These signatures describe internal calls.

```python
class Embedding(Protocol):
    async def embed(self, req: Embed, permit: Permit) -> Vectors: ...

class VectorIndex(Protocol):
    async def stage(self, build: AuthorizedBuild, points: list[Point]) -> Receipt: ...
    async def search(self, scope: CheckedScope, query: QueryVector,
                     limit: int) -> list[Hit]: ...
    async def purge(self, order: CleanupOrder) -> PurgeReceipt: ...

async def encode(ctx: RunContext | JobContext, req: Embed) -> Vectors: ...
```

`Embed{spaceId,mode:query|document,texts[]} → Vectors{spaceId,revision,values:float[][],usage}`. Internal `QueryVector{spaceId,manifestRef,values}` and `Hit{chunkRef,unitRef,generationRef,similarity}` never enter public DTOs. `Receipt{partRef,count,digest}` and `PurgeReceipt{targetTag,remaining,verifiedAt}` require read-back. Nest supplies [scope, catalogue and verify](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) or job assignment, never vector coordinates or a caller's filter.

| Candidate | Pinned configuration to test | Gate |
| --- | --- | --- |
| [BAAI/bge-small-en-v1.5](https://huggingface.co/BAAI/bge-small-en-v1.5) | English, 384 float32 values, 512 total model tokens, first token pooling, L2 normalization, Cosine. Prefix queries with `Represent this sentence for searching relevant passages: ` including one trailing space. No query instruction on documents. | Start local and offline with reviewed artifact checksums. Verify tokenizer boundaries, pooling and output against fixed pairs. |
| Gemini Embeddings | Separate qualification of an exact available revision, query/document task modes and supported output length. Experiment with 768 only if supported. Record count method, provider preprocessing and normalize explicitly. | Public authorized comparison subset only. Verify account, terms, eligibility, quotas, deletion and ₹0 independently of generation. No silent alias drift or live fallback. |
| Multilingual E5 small candidate | For demonstrated Hindi or mixed-language misses compare a separate 384-dimensional trial with `query: ` and `passage: `, masked mean pooling and L2. Verify revision-specific length and format before use. | Require licensed parallel examples, technical terms and per-language gains within budget. English evidence alone gives no multilingual guarantee. |

Store `space(spaceId PK,provider,modelRevision,weightsDigest,tokenizerRevision,normalizerRevision,queryTemplate,docTemplate,pooling,dimensions,dtype,metric,maxTokens,adapterRevision)`. Derive spaceId from canonical configuration including normalization and task modes. Keep immutable, fail closed if a remote version cannot be pinned. Equal width does not ensure compatibility. Distinct memory corpus and path even when weights are shared.

1. Reauthorize exact text and destination. NFC, preserve identifiers, casing and code. Document template joins allowed heading and clean body by newline. Never attach role, private metadata or model instructions from content. Single query per interactive request. If over limit, refine the question or re-segment a document with new mappings. No implicit truncation.
2. Group documents within one unit, generation and space. Start with ≤16 texts and ≤4,096 encoded tokens per batch, lowered by route and memory limits. Count actual tokens including special tokens. Reserve via `admit` before each dispatch, use one permit per input digest, call `embed` once, then `settle` even on error. Do not retry an uncertain charge blindly. Count local work, wall time and peak memory too.
3. Verify exact revision and space, batch cardinality and row order using request indices, finite components and nonzero norm. Set `v = raw / sqrt(sum(raw²))`, require `abs(norm(v)−1) ≤ 0.0001`. Reject wrong shape or any invalid row before staging the batch. Record batch fingerprint and output digest. Replay identical committed batches once. A partial generation stays hidden.
4. Compare vectors only within the checked space. For unit vectors cosine equals dot product. Query `(1,0)` ranks `(0.8,0.6)` above `(0,1)` by 0.8 versus 0. These two-dimensional values are an arithmetic fixture. Calibrate relevance per space with [paired queries](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md).

## Dense parts and permissions

Use persistent Qdrant local path `AI_STATE_DIR/knowledge/qdrant` with one FastAPI owner. Proposed collection `edu_<spaceId>_<partRef>` uses one unnamed Cosine vector of the registered size. A part is a sealed set of units from the same build. Manifest entries map each unit to exactly one active part and generation. Prefer a compact build for the pilot. Bound fan-out to four parts initially, compact eligible units to a fresh shadow part before exceeding it. Never omit a partition silently.

Use a deterministic [UUID point ID](https://qdrant.tech/documentation/concepts/points/) derived by UUIDv5 over a fixed project namespace and canonical array `[spaceId,unitRef,sourceRef,revision,chunkRef]`. A retry preserves the ID. Rebuilds in separate parts cannot overwrite live data. Verify collisions by comparing the identity tuple. Example point header and payload, with vector omitted.

```json
{
  "id":"e5821359-00e7-52f4-94e0-1eba1ba54117",
  "payload":{
    "spaceId":"space_en1","partRef":"part_0003","generationRef":"build_003",
    "unitRef":"unit_paid3","sourceRef":"video_001","revision":3,
    "courseId":"course_01","lessonId":"lesson_02","audience":"restricted",
    "chunkRef":"chunk_017","anchorRef":"span_0042","language":"en",
    "kind":"transcript","ordinal":17
  }
}
```

No raw text, storage URL, learner ID or entitlement list. Request keyword payload indexes on space, part, generation, unit, source, course, lesson, audience, language, kind and chunk, integer indexes on revision and ordinal for server-side filtering or ordered maintenance when useful. Treat local indexing support and speed as unproven. Maintain SQLite `part_unit(partRef,unitRef,generationRef,sourceRef,revision,count,digest)` unique by part and unit, reverse index on source + revision. Test effective filters against exact authorized scans even if payload indexes are unavailable.

```text
for each checked part:
    require matching query space, pinned manifest and nonempty authorized units
    must = space equality AND part equality AND hard catalogue constraints
    must also match ANY complete allowed tuple of
      (unit, generation, source, revision, course, audience, lesson if bound)
    search with that predicate before scoring and no payload text
merge the permitted streams by decreasing cosine then chunkRef, global top 30
confirm each tuple and live permission before materializing its text
```

Never form a Cartesian product of separate allowlists. A stale part, empty filter, filter overflow or unsupported predicate cannot become an unrestricted search. Skip ineligible parts. Bound per-part streams to top 30 and expose ≤30 total dense candidates to fusion. Use exact local reference on already isolated eligible data for diagnostics, measure server approximate recall separately. Detect leakage with unauthorized near-identical vectors, stale revisions and partial grants. If prefilter isolation is unproven disable that route.

## Ownership and cutover

One lifetime lock and one client per path. Start with a serialized executor, up to eight pending operations, deadline-aware admission and cancellation. Prioritize denial and interactive reads over the next bounded ingest batch. Reject saturation with BUSY. Never let multiple ASGI workers, CLI maintenance, Mem0 or parser processes open this path. Separate owners for separate paths in the same release. Drain and close before releasing locks. Record queue delay in dense latency.

- Stage under unique build and fence. Verify point identities, counts, payload tuples, deletion, reopen, filtered top-K overlap with exact search, and lexical parity. Seal before [Nest activation](INGESTION_PIPELINE_DESIGN.md). Pin old parts for authorized in-flight reads only until epoch change. Retire after drain. Rebuild all parts on incompatible space change. A failed encoder yields labeled lexical-only results where permitted.
- On exclusion deny at Nest immediately, evict dependent queries and suppress old part membership. Delete by checked unit/revision or enumerated IDs across live and staged copies. Verify by ID, filter and reopen. Rebuild a shared part if selective removal is unsafe. Never delete a shared course for an actor-only grant change. Log residual copies until verified.
- Trigger private Qdrant server rehearsal when multiple processes are needed or queueing defeats the measured budget. Under approved resource and deployment scope, authenticate a single private client and verify transport, version, limits, backup and deny-by-default access. Freeze builds, drain writes, record manifest and exclusion watermark. Denials continue. Rebuild server shadow collections from permitted artifacts using identical vectors, IDs, schema and filters. Replay deltas. Compare counts, ID and payload digests, exact scores within tolerance, ranked recall, denial, deletes, restart, contention and cold/warm timings.
- Switch endpoint generation via one conditional manifest update after parity. Fence local writers. Reopen builds only after smoke checks. For rollback freeze again, rebuild a compatible local snapshot with **all** subsequent activations and withdrawals, reapply suppression, repeat parity, then switch and fence server writes. If history or space is unavailable keep dense search closed. Do not migrate memory implicitly or claim rollback from an old backup alone.
