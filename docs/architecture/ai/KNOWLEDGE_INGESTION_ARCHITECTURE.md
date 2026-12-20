# Knowledge ingestion, publication and revocation

**Approved direction · [ADR-011](../adr/011-knowledge-ingestion.md)**

A course can be published and playable while its transcript is awaiting review. An instructor's correction can invalidate a tutor citation before replacement search results are ready. Keep conventional publication, processing permission, approved AI generation and student access as independent decisions.

[MOD-11](../../requirements/11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md) `FR-KI-001`–`FR-KI-021`, `BR-KI-001`–`BR-KI-012` · `FR-CD-007` · `FR-AT-019` · `FR-AS-011` · `FR-FE-021` · P2-07/08/12

## Admission and processing model

Begin with **one short clip and one document**, synthetic or explicitly licensed and owner-authorized. Nest verifies the instructor controls the course and asset, the publisher has opted in for each purpose, applicable source rights, allowed audience, version and delivery restrictions. Permission to show a lesson alone cannot authorize transcription, embeddings, graph extraction, model transfer or public preview. Block unknown rights. An allowed external reference may be displayed within its permitted scope. Do not automatically fetch links, scrape sites or download third-party video.

| Execution choice | Use | Failure cost |
| --- | --- | --- |
| Synchronous | Check actor, rights, type and declared limits, reserve capacity, acknowledge durable intake. Resolve a current citation or authorization. | Long parsing blocks requests and makes retry ambiguous. Avoid it here. |
| Asynchronous, durable | Default for per-source processing. Persist work and stage progress in the [AI application](AGENT_ORCHESTRATION_OPTIONS.md#state-ownership-and-recovery). A bounded runner of the same release claims admitted work. | Requires deduplication, cancellation, stale-job rejection, recovery and visible queue status. An in-process callback alone loses work on crash. |
| Scheduled batch | Rebuild a new embedding generation, compare chunkers, process a verified backlog or reconcile an index. Group by permission and generation. | Slower availability and extra staging space. Check policy per source even within a batch. Never defer revocation to a batch. |

Nest owns the authoritative source decision and tracks requested versus acknowledged work. If notification is lost, compare that intent with the AI job status and safely resubmit the same generation. A separate broker, Redis service or independent deployment needs evidence of contention or isolation benefits. Jobs run deterministic stages. Model calls are bounded transformations.

## From upload to evidence

1. **Quarantine.** Keep originals under controlled access, separate from executable and public content. Validate byte signature, declared type, duration, count, size, compression expansion and parser limits in containment. Disable executable features, external resolution, network and unneeded privileges. Reject encrypted or unsupported documents explicitly. Quarantine suspicious instructions or poisoned spans for authorized review. If containment is unproven, block untrusted processing.
2. **Record provenance.** Distinguish stable asset identity, immutable source revision and processing generation. Capture course, section, lesson, owner, allowed purposes, language, checksum, review and visibility, plus tool/model/configuration versions. Scope duplicate checks to the permitted domain. Never expose another course's asset by confirming a hash match.
3. **Parse documents.** Use [pypdf](https://github.com/py-pdf/pypdf) for supported digital PDFs, [python-docx](https://github.com/python-openxml/python-docx) for DOCX, text decoding and non-executing Markdown structure parsing. Keep pages where real, headings, paragraphs, lists, tables, code and offsets. Preserve original text separately from cleaned views. Flag missing layout, math or images. Scans and advanced OCR remain P1. Offer document-level citation when precise anchors cannot be verified.
4. **Process video and audio.** Validate authorized media and timebase. Extract bounded audio slices from video with a reviewed [FFmpeg build](https://www.ffmpeg.org/legal.html). Apply the same rights and isolation to permitted audio. Run local automatic speech recognition (ASR), store original timed segments, language and uncertainty. Stitch overlap with absolute offsets. Validate duration and ranges. Produce captions. Distinguish validated instructor SRT, VTT or text fallback from automatic transcription. Untimed text earns no invented timestamp.
5. **Clean and segment.** Retain original wording, technical tokens, negation, units and numbers. Remove duplicate overlap and normalize whitespace conservatively. Map each cleaned span to original time or document positions. Flag low confidence and missing speech. Instructor corrections create new versions with revalidated anchors. Keep generated summaries separate.
6. **Compare chunking.** Fixed windows with overlap give predictable sizes but can split examples. Recursive headings and paragraphs preserve structure but need a token cap. Semantic sentence transitions may protect topic continuity but add embedding work and unstable boundaries. Compare all three under `FR-KI-007` on identical fixtures before choosing. Keep source/version/visibility boundaries, stable span references and order. Check true tokenizer length including titles and prefixes. Never silently truncate.
7. **Index and extract.** Batch only eligible changed spans. Validate counts, finite values, dimensions and representation compatibility. Build lexical and dense entries, controlled metadata and candidate graph evidence. Keep extraction confidence and reviewer decisions separate. Use the [MOD-02 vocabulary and traversal checks](GRAPHRAG_AND_RETRIEVAL_ARCHITECTURE.md#educational-graph). Quarantine ambiguous aliases, unsupported relationships and dependency cycles. A model suggestion cannot become a mandatory prerequisite.
8. **Validate and activate.** Compare expected artifacts, allowed scopes, source mappings, coverage, anchor ranges and graph integrity against staged output. A designated reviewer approves activation, each public preview and consequential prerequisite evidence. Nest rechecks version, rights, review and cancellation at activation. Publish one approved generation reference per relevant scope. Readers bind all derivatives to that generation or withhold them. Never expose a partial generation because one index finished early.

**Illustrative lineage.** An approved time range at 07:25–07:43 supports a cleaned span, two overlapping chunks, their vectors and postings, a graph assertion, a quiz explanation and a citation. If “does” should read “doesn't”, re-evaluate every dependent item. Preserve a learner's permitted score and assessment version while withholding invalid restricted explanation text. A second independent, approved source may keep the assertion alive with its own attribution.

## Technology comparisons

| Option | Why consider it | Limit and verification |
| --- | --- | --- |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) tiny/base multilingual on CPU | Initial ASR baseline. The project's model table estimates ~273/388 MB memory respectively. Compare quantization, terminology and timestamp quality. | Native tool, codec and model provenance, safe termination and temporary-file handling. Those estimates exclude our other processes. |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) CPU INT8 | Python integration and batching. Compare on identical audio if build compatibility or quality favors it. | CTranslate2, Python wheel support and batch memory need tests. Published benchmarks use other machines. |
| [Groq Whisper](https://console.groq.com/docs/rate-limits) | Off-host ASR could save local CPU on separately authorized public fixtures. | Request, audio and file limits, retention, transfer and retry accounting. Never send protected audio by default. Manual transcripts preserve partial utility if automatic ASR is blocked. |
| Private local files behind current Nest authorization | Initial fixture storage. Support authenticated range reads and seek without permanent bearer links. | Disk, bandwidth and backup work. Prove denial on every new request, including old links. Local storage alone does not provide disaster recovery. |
| Existing media provider or object storage | Reuse upload and delivery concepts from [SubsectionService](../../../nest-server/src/subsection/subsection.service.ts#L41) and [player](../../../src/components/core/ViewCourse/VideoDetails.jsx#L185). | Existing URL playback cannot establish private revocation. Verify rights, range enforcement, provider copies, egress and enforceable ₹0 caps. Short link lifetimes alone cannot meet immediate denial. |

## Change handling and recovery

| Change | Minimum safe response |
| --- | --- |
| Same bytes and configuration, duplicate notification | Reuse verified stage evidence inside the same authorized scope. Allow one activation per generation. Do not infer rights from deduplication. |
| Reorder or rename | Update metadata, hierarchy and affected projections. Re-embed only if encoded content changed. Preserve valid source anchors. |
| Transcript correction, lesson replacement or model change | Invalidate unsafe old evidence at once. Recompute affected descendants. A new embedding space needs a compatible full index and matching query encoder. Stage separately. Keep the previous generation only while current, authorized and explicitly safe. |
| Cancellation, restart or late completion | Stop dispatch, account for residual calls, fence obsolete owners, discard late outputs and resume only verified current stages. Retry transient faults with backoff. Quarantine permanent errors. Roll back only to a still-authorized coherent version. |
| One learner loses a grant | Re-evaluate surviving grants. Deny affected retrieval, delivery, citation, cache, history and in-flight release without deleting shared knowledge for other learners. Pending refund preserves eligible access until verified completion. |
| Source withdrawn, deleted or unpublished | Nest immediately excludes affected uses. Recheck outbound requests and previously issued links. Invalidate captions, chunks, indexes, graph support, generated aids, summaries and cached answers. Purge eligible physical copies asynchronously and record pending provider cleanup. Reapply minimal exclusions before replay or restore. |

Show received, validation, queued, processing stage, blocked, retry, quarantine, failed, cancelled, superseded, activating and ready states using actual counts and sanitized reasons. A crash after writing vectors but before review leaves the generation unavailable. A revocation racing with activation wins. If current authority is unreachable, deny affected reads. Keep an audit of what was invalidated and whether cleanup completed.

## Provisional capacity and evidence

Apply `NFR-KI-001`–`NFR-KI-012` in addition to MOD-10. These are planning bounds, never measurements.

- Start at ≤200 MB and ≤30 minutes per video, ≤20 MB/100 pages/200k extracted characters per document, queue ≤10 and one heavy local job. A 30-minute video at 1 Mbps is about 225 MB. Both limits apply. Offer a shorter authorized clip or lower bitrate without truncating it silently.
- Scale separately toward 3 courses, 12 lessons, up to 10 video hours and 20 documents. At 1 Mbps, 10 hours is 4.5 GB before staging. Plan ≤6 GB active video, ≤0.4 GB documents, ≤1 GB temporary audio, ≤1 GB derived text/index and ≤15 GB local media including staged copies. Account separately for backups and delivery traffic. Reserve ≥5 GiB free.
- Target batch CPU around two logical processors with brief bursts to four, aggregate ASR profile ≤2.5 GiB WSL. Real-time factor is processing seconds divided by audio seconds. Target ≤3 on clean clips, ≤90 minutes ASR for 30 minutes of audio, ≤2 hours total active job and ≤2 minutes for a representative 20-page digital PDF.
- Target p95 job acknowledgement ≤1 s, heartbeat ≤5 s, cancel acknowledgement ≤1 s and stop dispatch ≤2 s. Cap retries per stage per `NFR-KI-007` at three retry attempts, subject to quota, safety and remaining time. Investigate queue age and permanent failures. Target healthy freshness ≤5 minutes after activation, eligible active purge ≤24 hours and encrypted backup expiry ≤30 days. Exclusion is immediate.
- Require [corpus, quality and fault tests](EVALUATION_AND_OBSERVABILITY.md#ingestion-evidence) before accepting the pipeline. Include a process loss during ASR, two competing publishers, a corrected transcript, old-link playback after revocation, surviving provenance and isolated restore. One clip and document cannot establish corpus-level quality.
