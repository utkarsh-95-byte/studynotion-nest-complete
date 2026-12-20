# From course source to reviewed evidence

[4B contract](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) · ADR-008/011/016 · [MOD-11](../../requirements/11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md) `FR-KI-001` through `FR-KI-021` · [I1–I4](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md). Keep `FR-KI-022` enrichment separate. Publication, playback, processing and AI readiness are independent.

## Intake and authority

Propose `nest-server/src/knowledge/{sources.controller,rights.service,activation.service}.ts`. Instructor must currently control the course and exact lesson. Validate section membership and record publisher opt-in and rights evidence per operation, audience, language, expiry and destination. Gate storage, playback, captions, transcription, parsing, indexing, graph use, tutoring, preview and external transfer separately. Default unknown to denied. Never fetch a supplied URL. An approved public embed is display-only.

| Nest public request | Response and durable effect |
| --- | --- |
| POST /knowledge/uploads `{courseId,lessonId?,kind,bytes,mediaType}` | 201 `{uploadRef,expiresAt,maxBytes}`. Reserve private space. Separate authenticated PUT /knowledge/uploads/:id/content streams exactly declared bytes into quarantine with server checksum and no overwrite. Return `{uploadRef,state:"stored"}`. This binary media route is outside assistant JSON. |
| POST /knowledge/sources `{courseId,sectionId?,lessonId?,uploadRef?,metadataVersion?,kind,language,rightsRef,sourceRef?,version?}` | 201 `{sourceRef,revision,state:"received"}`. Exactly one upload or Nest catalogue snapshot. Replacement requires previous ID and version. Reject mismatched ownership, consumed upload or invalid hierarchy. |
| POST /knowledge/sources/:id/builds `{revision,recipeRef}` | 202 `{jobRef,generationRef,state}` after durable admission. Nest persists assignment and intended generation first. On delivery uncertainty expose pending intent via GET /knowledge/sources/:id, reconcile with private status before retry. |
| GET /knowledge/jobs/:id and POST /knowledge/jobs/:id/cancel `{revision}` | 4A JobStatus plus separate public `{completed,total?,disposition,cleanup}` projection. Persist cancellation intent in Nest before forwarding. Pending until acknowledged. Retrying a failed build requires reviewed new generation. |
| POST /knowledge/sources/:id/reviews `{revision,generationRef,inventoryDigest,decision,previewRefs[],reasonCode}` | 201 `{reviewRef,state}`. Decision approve, reject or correct. Show gaps, anchors, original and cleaned diff, suspected poisoning, language and index coverage to authorized reviewer. Each preview requires explicit allowed extent. |
| POST /knowledge/sources/:id/activate `{revision,generationRef,reviewRef,baseRef}` | 200 `{manifestRef,epoch}` after conditional commit. No activation from job completion. |
| POST /knowledge/sources/:id/withdraw `{revision,reasonCode,mode}` | 202 `{epoch,state:"excluded",cleanup:"pending"}`. Mode unpublish, revoke processing or delete. Apply relevant purpose exclusions before returning. |

Nest collections with unique keys in parentheses. `Source(sourceRef)` holds course, owner, current revision, policy epoch and publication. `SourceVersion(sourceRef,revision)` retains immutable blobRef or catalogue snapshot, checksum, byte count, type, duration/pages, language and rightsRef. `Rights(rightsRef,version)` records evidence, purposes, audience, destination, expiry and withdrawal. `Build(sourceRef,revision,generationRef)` binds jobRef unique, assignmentRef, recipe digest, manifest candidate, disposition and cancellation. `Review(reviewRef)` binds reviewer, digest, decision and approved preview ranges. `Active(catalogueRef)` holds pointer and epoch. Index course + lesson + state, rights expiry, job status + updatedAt. Index active cleanup intents by due time.

Nest submits [4A jobs](../foundation/SERVICE_INTEGRATION_CONTRACTS.md#background-control-plane) with a fresh assignment, key and registered kind. Nest binds recipe and generation through assignment, never caller-supplied commands.

```json
{"jobRef":"job_00017","kind":"ingest","sourceRef":"video_001","revision":3,"assignmentRef":"assign_17"}
```

Propose private Nest GET `/knowledge/assignments/:id/input?revision=3` returning `{sourceRef,revision,generationRef,kind,blobRef?,metadataVersion?,rightsVersion,recipeRef,checksum,bytes}`. For a binary source, GET `/knowledge/blobs/:id` uses the same job handle and exact authorized ranges on a dedicated private media route, rechecking rights before each bounded read. For metadata, GET `/knowledge/assignments/:id/metadata` returns only approved fields. POST `/knowledge/builds/:jobRef/staged` with `{revision,generationRef,inventoryDigest,manifestRef,counts,gaps[]}` records a pending review receipt, returning `{receiptRef,state}`. Fixed counts for spans, chunks, points and observations. Gaps are bounded codes with anchor refs. Verify assignment, completion and digest independently before activation. Duplicate receipts are idempotent.

## Stage boundaries

Use `ai-server/app/ingestion/{pipeline,inspect,documents,media,segments,chunk,inventory}.py` from `jobs/runner.py`. Each stage consumes an immutable input ref and returns a content-checked artifact ref, counts, gaps and lineage. Only the supervisor can publish a stage result.

```python
async def run_stage(ctx: JobContext, lease: Lease, source: SourceVersion,
                    previous: ArtifactRef | None) -> StageResult: ...
def normalize(raw: list[Span], rules: RuleSet) -> list[MappedSpan]: ...
def chunk(spans: list[MappedSpan], recipe: Recipe, tokenizer: Tokenizer) -> list[Chunk]: ...
async def verify_inventory(ctx: JobContext, build: Build) -> Inventory: ...
```

| Stage | Input → output | Check or stop |
| --- | --- | --- |
| inspect | Assignment and sealed bytes → detected type, streams, size, duration, page and expansion report | Compare extension, allowlisted MIME, signature, decoded structure and hash. Sanitize names. Reject polyglots, macros, embedded scripts, encrypted or broken content. |
| extract | Document → raw blocks, media → timed segments, transcript → validated cues, metadata → approved fact fields | No empty success. Mark unsupported ranges and quarantine suspicious content. |
| normalize | Raw blocks → clean spans with reversible mappings | Preserve negation, code, units, timestamps and language. Flag uncertain readings and missing speech. |
| segment | One unit → ordered [chunks](#chunk-recipes) | Check coverage, overlap, tokenizer and anchors. Split oversized examples with continuation metadata. |
| index | Changed chunks → staged [FTS](HYBRID_RAG_TECHNICAL_DESIGN.md) and [points](EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md) | Require matching chunk IDs, vector dimensions, checksums and permission unit. |
| observe | Authorized spans and curriculum → [graph candidates](NEO4J_GRAPH_SCHEMA_AND_CYPHER.md) | Extract mentions, direction, confidence and exact support. Ambiguity stays pending. |
| validate | Inventory → sealed candidate and coverage report | Verify counts, valid mappings, independent preview boundaries, graph checks and exclusion freshness. Missing required evidence blocks the affected unit. |

Run parsers and media decoders as unprivileged, no-network children with read-only input, empty credentials, fixed executable and argv, disposable bounded output and OS process-tree termination. Proposed starting caps per child are 512 MiB for documents, 1 GiB for ASR, 100 MiB expanded document, 2,000 archive entries, no nested archives, 120 s document timeout. Reject traversal, links, external references, expansion beyond limits or unavailable containment. Inspect hidden layers, filenames, transcripts and generated observations as untrusted data. Quarantine suspicious spans with reason. Review benign teaching examples explicitly. Never execute embedded instructions. Enforce [disk reservations and profile limits](../foundation/FOUNDATION_TECHNICAL_DESIGN.md#resource-accounting) before growth including old and shadow data.

### Extract and preserve coordinates

- Accept digital PDF via pypdf with one-based physical pages, DOCX via python-docx with ordered paragraphs, heading paths and table cells, UTF-8 TXT and inert Markdown via block parsing. Bound at 20 MB, 100 pages where paginated and 200k extracted Unicode scalars. Flag scans, uncertain columns, equations or missing visual context. No invented DOCX pages. Use section or document fallback explicitly. OCR remains P1.
- For MP4 H.264/AAC or standalone PCM WAV, check actual decode, one selected authorized audio track, timebase and duration. Apply both 200 MB and 30 min limits to the pilot. Probe in containment. Use fixed FFmpeg local file input, no stdin, no remote protocols, map selected audio only, mono 16 kHz signed 16-bit PCM. A 30 min clip yields 57.6 MB PCM before overhead. Check sample counts against media timeline including nonzero start. No audio means blocked ASR with transcript option.
- Start whisper.cpp tiny/base multilingual on CPU, pin build, weights, language, decode settings and timestamp units. Slice at 300 s with 2 s overlap. Convert local sample indices to absolute milliseconds using decoded presentation timestamps. Align equivalent suffix/prefix tokens **only** in the shared time interval. Preserve conflicting alternatives for review. Reject reversed, out-of-bounds or nonmonotonic cues. Flag low confidence, possible hallucinated silence and technical terms. Export reviewed captions with source mapping. English first, report Hindi and mixed-language limitations separately.
- Instructor UTF-8 VTT/SRT requires valid sequence, source revision, positive ordered ranges within duration and safe plain cue text. Flag overlaps for review. TXT transcript remains untimed. Apply document byte and text limits. Retain automatic and corrected versions separately. Manual fallback cannot prove ASR.
- From Nest take versioned course title, summary, section order, lesson names, outcomes, tags, language and reviewed prerequisites. Mark each field's audience. Strip private locations and personal fields. Price, access and availability remain live reads.

### Chunk recipes

Use private SQLite metadata `span(sourceRef,revision,spanRef,unitRef,ordinal,rawRef,cleanRef,mapRef,anchor,quality)` unique by source, revision and span. Map each clean half-open scalar interval to one or more raw intervals or cue IDs. Normalize line wraps, repeated headers and whitespace only with mapping. Preserve source text separately. `chunk(chunkRef,recipeRef,unitRef,ordinal,tokenCount,textRef,textDigest,language,heading,previous?,next?)` and `chunk_span(chunkRef,position,spanRef,lo,hi)` have primary keys `chunkRef` and `(chunkRef,position)`. Index unit + ordinal and reverse span + chunk. Anchor union is time `[startMs,endMs)`, page plus offsets, heading plus block, catalogue field, or labeled whole source.

1. Fixed baseline uses 400 body tokens with 60 overlap, advance 340 until end. Keep tokenizer offsets in Unicode coordinates. Do not emit a trailing overlap-only chunk.
2. Recursive default candidate packs headings, paragraphs, list/table groups, sentences then words within 400. Carry up to 60 trailing tokens at complete boundaries. Force progress via token splits when necessary. Preserve code fences as data and repeat table headers as explicitly mapped context.
3. Semantic experiment embeds adjacent sentences under the same rights and quota checks. Break at a local maximum of `1 − cosine` above 0.32 after 100 tokens or a hard structural break. Cap by actual encoder room and the MOD-11 experimental 700 maximum. Merge short tails only within those bounds. Missing sentence embeddings fail this variant explicitly.

All settings are tuning candidates. Never cross revisions, lessons, audiences or rights. Count prefixes, headings and special tokens before final split. Derive stable opaque chunkRef from a scoped digest of ordered source, revision, unit, raw intervals, clean digest and recipe revision. Retrying the same inputs preserves ID. Store generation membership separately. Example for an automatic segment after review follows.

```json
{"chunkRef":"chunk_017","sourceRef":"video_001","revision":3,"unitRef":"unit_paid3","lessonId":"lesson_02","ordinal":17,"language":"en","recipeRef":"recur_400","tokenCount":112,"spans":[{"spanRef":"span_0042","lo":0,"hi":517}],"anchor":{"kind":"time","startMs":445000,"endMs":463000}}
```

## Publication, retry and withdrawal

```text
fingerprint = digest(unit, allowed inputs, tool versions, recipe, stage)
claim existing 4A job and authorize exact assignment, stage and revision
if committed matching artifact is still authorized and intact: reuse it
else build privately under job/stage/fence, verify, reauthorize
finish only with live lease, matching fence, revision, stage and no exclusion
on lost race discard private output and reconcile orphans
after final commit deliver receipt, await review outside worker
on approval seal reviewed graph and final inventory, re-review changed digest
Nest CAS(baseRef, revision, rights, reviews, no cancellation) -> next manifest
```

Keep `artifact(jobRef,stage,revision,fingerprint,fence,artifactRef,digest)` unique on first three fields for committed results. Index fingerprint within unit only. Stage candidate writes to isolated locations, including vector collections, so stale workers cannot overwrite an active part. Reviews requiring edits produce a new generation. If graph review changes the candidate, use a linked rebuild assignment. Keep delivery pending in the committed stage metadata until Nest receipt. Retry delivery under a renewed assignment for receipt only, never by repeating transcription. The same valid fingerprint incurs zero new ASR or embedding calls. Serialize activation and withdrawal on the same Nest epoch. Two builds against one base cannot silently overwrite each other. Rebase and verify again. Reader lag yields unavailable until matching parts load.

Follow [4A lease and reconciliation rules](../foundation/AI_PERSISTENCE_AND_JOB_DESIGN.md#shared-job-lifecycle) exactly. One heavy lease, ten pending including retry/paused, 15 s lease, heartbeat ≤5 s, ≤3 total attempts per stage, ≤2 h active per job. Retry transient failures with capped jitter and Retry-After. Pause quota exhaustion. Fence on cancel, kill children, charge uncertain sends and reconcile expired claims before requeue. A late success cannot undo cancellation. Keep actual SQLite states. Translate `leased` by stage, `retry` to retry-wait, `paused` to blocked, `reconcile` to checking, `done` to staged. Separately expose validating, quarantined, superseded, cancel-requested, activating and ready via Nest dispositions. Inspect queue age and residual cleanup. No synthetic progress.

- Price-only changes refresh Nest facts. A changed transcript creates a new source revision with new provenance. Reuse unchanged bytes or embedding computation only inside the same authorized domain with identical representation fingerprint, then rebind new IDs. Reprocess affected neighbors, observations, citations and assessments. Model change rebuilds the whole affected space. An intact older generation may serve only while explicitly authorized and accurate.
- Withdrawal immediately blocks affected reads, leases, citations, captions, graph supports, model use, history and pending release. Remove dependencies through 4A cleanup, verify deletion in both indexes, private files, projections, backups and external processors as applicable. Retain minimal suppression markers. One student's lost grant suppresses that actor's access only. Preserve independent access grounds. A wider audience always requires fresh positive review.
- Target ≤5 min freshness after activation, immediate logical denial, healthy active cleanup ≤24 h and encrypted backup expiry ≤30 days. Reconcile after restart and on demand. P1 periodic scans stay deterministic. Track source, revision, stage, elapsed, counts, quota and reason codes without raw content.
