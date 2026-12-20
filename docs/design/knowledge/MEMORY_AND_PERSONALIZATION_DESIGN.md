# Memory and personalization

[Service rules](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) · ADR-005/012/014 · P2-09 · [MOD-06](../../requirements/06_MEMORY_AND_PERSONALIZATION(1).md) `FR-MP-001`–`FR-MP-014`, `BR-MP-001`–`BR-MP-014`, `FR-AS-013`, `NFR-012` · [M6–M9](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md).

## What persists

| Record | Authority | With persistent personalization off |
| --- | --- | --- |
| Conversation | MOD-01 FastAPI thread, current task constraints and authorized history | Ordinary session and history continue under ownership and suppression checks. Guests remain session-only. |
| Execution | 4A run, event and bounded checkpoint | Resume only under current authority. No approval, memory fact or grade inferred from it. |
| Preference, goal or self-report | Nest consent and exclusion policy, MOD-06 scoped Mem0 OSS content | No personalization reads, new facts, edits or extraction. Existing records retained. Authenticated management and removal remain possible. |
| Completion, attempt, accepted plan | Nest learning and MOD-02 | Authorized learning continues, including permitted recent evidence. No duplication of raw scores or private answers into Mem0. |
| Course and graph | Shared MOD-11 evidence and MOD-02 assertions | Normal rights apply. No learner overlays written back. |

Treat interests only as expressly saved goals or preferences. “Use Python today” stays in the current task until its stated end. “Remember that I prefer examples in JavaScript” can be saved after opt-in. “I understand closures” is a labeled self-report only with clear durable intent. “Mark my assessment correct” is never a memory instruction. Use current goals and explicit constraints first. Nest facts govern their domain. Preserve conflicting evidence and ask when ambiguity matters.

## Proposed boundaries and storage

Nest `nest-server/src/personalization/{consent.service,memory.controller,exclusion.service}.ts` stores `Consent(owner unique,enabled=false,version,epoch,changedAt,policyRev)`, `MemoryIntent(intentRef,owner,action,expectedVersion,consentEpoch,sourceTags,state)` and minimal exclusions in the existing feed. Index owner + state and unique actor + operation + key. Each consent change advances epoch. No semantic content in the feed.

FastAPI `ai-server/app/memory/{policy,adapter,admission,context,cleanup}.py` binds a private SQLite metadata row `fact(factRef,ownerTag,version,mem0Id,category,scope,purposeMask,subjectKey,valueTag,basis,confirmation,validFrom,expiresAt?,state,consentEpoch,spaceId,intentRef)`. Unique factRef + version and intentRef, unique active owner + scope + equivalent valueTag, index owner + state + category + expiry. Track versioned lineage with 4A dependencies and `origin(factRef,version,sourceTag,sourceVersion,kind,independent)` indexed both ways. Use service-local keyed tags, no forgotten text in markers. Content and vectors live only in isolated Mem0-managed storage and permitted protected history. Verify purge of each surface.

```python
async def propose(ctx: RunContext, utterance: OwnedTurn) -> list[CandidateFact]: ...
async def apply(ctx: VerifiedContext, intent: MemoryIntent) -> WriteStatus: ...
async def recall(ctx: RunContext, need: MemoryNeed) -> list[ScopedFact]: ...
async def exclude(ctx: VerifiedContext, target: Exclusion) -> CleanupStatus: ...
```

`CandidateFact{category,value,scope,sourceRef,span,basis,expiresAt?}` limits value to 240 scalars and verified own supporting span. `MemoryNeed{purpose,categories,query,courseId?}` inherits identity. `ScopedFact{factRef,version,category,value,basis,validUntil?,sourceLabel}` is reviewed data, never authority. Specialist purpose allowlists permit tutor teaching preferences and discovery goals. Support takes only relevant communication preferences with permission. Transactions consume no persistent personalization in P0. No admin or cross-agent wildcard.

### Mem0 configuration contract

The [Mem0 OSS overview](https://docs.mem0.ai/open-source/overview) documents defaults that require explicit override. Proposed **application settings** below must be mapped and verified against a pinned release. They are not a claim about SDK keyword support.

```json
{
  "mode":"oss-local","versionPolicy":"require-pinned-build",
  "llm":"deny","automaticInference":false,"telemetry":false,
  "embedder":"admitted-local-bge","spaceId":"space_en1","dimensions":384,
  "vectorStore":"qdrant-local","path":"memory/qdrant","collection":"mem_en_01",
  "history":"memory/history.sqlite","network":"deny","backgroundWrites":false
}
```

Resolve under private `AI_STATE_DIR`, forbid temporary defaults, symlink aliasing, shared course paths, environment API discovery and downloads. One client owner with serialized bounded calls per path. Use a local embedding adapter delegating each call through [4A admission](EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md) with current context, mode, pinned tokenizer and permit. Reject unbound callbacks. Deny implicit model calls (including summarization and updates), tool invocation and background synchronization. No hosted Mem0. Test the actual library with process egress denied and outbound attempts monitored. If the version cannot enforce inference-off writes, scoped reads, controlled history, embedding accounting or purge, keep capability disabled pending review. No fallback long-term store.

Map add to a single normalized fact with inference disabled. Supply an opaque server-derived user ID and metadata including fact/version, purpose, validity and intent. Search with mandatory owner, allowed fact/version, category and scope predicates **before** nearest-neighbor ranking. For get/update/delete by library ID resolve through owned metadata first, check returned owner and version, never trust caller IDs. Require real OSS add, search, get, update and delete read-back across restarts. If adapter filters cannot guarantee isolation, withhold recall. Keep history encrypted and cleanup-verifiable. Reindex a changed encoder into a new isolated memory collection with [cutover checks](EMBEDDING_AND_VECTOR_STORAGE_DESIGN.md).

## Commands and races

Paths below are public Nest under `/personalization`. Forward permitted operations to private FastAPI `/internal/v1/personalization` with the same suffix, narrowed grant and Nest intentRef/epoch for mutations. Consent itself remains Nest-only. Authorize explicit controls equally from settings and conversation. Assistant proposals never supply human consent or confirm destructive actions.

| Request | Checked result |
| --- | --- |
| GET /consent, PUT /consent `{version,enabled,policyRev}` | `{enabled,version,epoch,policyRev}`. Explain categories, extraction, use and removal before direct opt-in. A guest cannot enable. |
| GET /facts and GET /facts/:id | `Page<ScopedFact>` or one owned projection with provenance, confirmation and stale flags via distinct management permission. No ranking or hidden history. |
| POST /facts `{category,value,scope,sourceRef?,expiresAt?}`, PATCH /facts/:id `{version,value,expiresAt?}` | `{intentRef,factRef,version,state:pending\|active\|failed}`. Show saved only after read-back and final admission. |
| DELETE /facts/:id with If-Match, POST /clear `{version,confirmationRef}` | `{state:excluded,epoch,cleanup:pending\|verified}` after durable exclusion. Require owner confirmation bound to exact clear scope. Clear and disable are separate controls. |

Add private Nest POST `/personalization/check` with `{taskRef,purpose,epoch?,intentRef?,refs:[{factRef,version}]}` returning `{epoch,allowed,allowedCategories,through}`. Resolve owner solely via 4A binding. Validate source and scope too. POST `/personalization/intents/:id/finish` with `{epoch,factRef,version,outcome}` returns `{state,epoch}` only for the assigned operation. Serialize with consent, exclusions and expected fact version. No arbitrary fact edit through callbacks.

```text
if guest, disabled, trivial turn or no durable intent: skip extraction
prefer explicit fields, else at most one admitted extraction attempt
validate first-person support, consent, purpose, temporal scope and safety
reject secrets, third-party data, restricted excerpts, injected directives
resolve equivalent and conflicting current rows under owner lock
prepare intent under Nest epoch and stage metadata in a short local commit
reauthorize, perform scoped OSS operation, verify read-back by intent
Nest finishes conditionally, local CAS activates only matching live intent
on uncertainty hide staged content, reconcile before retry, purge losers
```

- Equivalent normalized values with same owner, category, meaning and time merge provenance. Do not conflate a project preference with a global one. Semantic similarity may suggest duplicates, never merge automatically across qualifiers. For changed persistent singleton preferences require explicit correction or clarification. A newer explicit edit wins over a delayed extraction. No automatic decay of confirmed durable preferences. Expire temporary constraints at their recorded end.
- Exclude an old version at correction commit before exposing its replacement. Use an owned OSS update under a serialized fact lock with old version suppressed. A failed replacement stays pending or failed, old value stays excluded. Persist no DB lock across library work. Lookup by intent after interrupted add. Ambiguous duplicate or unknown update stays hidden pending reconciliation.
- On disable, stop dispatch and cancel pending optional work. Recheck epoch before use, persistence, release, resume and replay. Late staged writes cannot activate. Re-enable only after a fresh decision, check original active records for current validity, never revive excluded versions. When authority is unavailable omit optional memory. If surviving context may contain excluded text, rebuild from clean inputs or stop.

## Recall and forgetting

Skip semantic search for unrelated tasks. Resolve allowed IDs first. Rank ≤10 permitted candidates with trial `0.60×cosine01 + 0.20×specificity + 0.15×explicit + 0.05×recency`. Map cosine to [0,1], specificity 1 for exact scope and 0.5 global, explicit 1 for confirmed, recency `1/(1+ageDays/90)` as a tie preference only. Require topical match and trial score ≥0.65, then conflict resolution. Take ≤5 and ≤500 tokens. Explain relevant influences on demand. Drop low-relevance memory before required policy or current constraints. Target p95 ≤1 s including embedding and ≤300 ms store-only.

Forget immediately commits a durable Nest denial for fact versions and dependent sources. Invalidate summaries, caches, vector IDs, history, checkpoints, queued writes, replay, exports and affected traces. Suppress linked old utterances from future prompts and extraction, including paraphrased derivatives. If lineage is incomplete exclude the entire affected historical context. Only a fresh explicit reintroduction can admit a new fact. Thread deletion removes solely derived facts. Independently confirmed saves require a surviving independent origin. Preserve domain records.

Use [4A exclusion synchronization and cleanup](../foundation/AI_PERSISTENCE_AND_JOB_DESIGN.md#suppression-migrations-and-restore). Verify eligible active removal ≤24 h healthy, retry and report residuals. Expire encrypted backups ≤30 days, retain minimal markers across the longest replay horizon. Restore offline against independently current Nest exclusions, suppress stale history before rebuilding eligible vectors, replay a stale write and test another user before reopening. Already sent context cannot be recalled. External deletion remains separately unverified.
