# Phase 4A · Foundation and integration contracts

**Proposed for owner review · 2026-12-20.** Design only. The owner approved [Phase 3C](../../architecture/CONSOLIDATED_SYSTEM_ARCHITECTURE.md) subject to verification. Commit `0719f65` contains all eight documents. Local correction `15d63cc` restores only evaluation labels in two summaries. [Entry checks](../../development/PROJECT_STATUS.md#phase-4a-entry-check) establish the baseline. No runtime acceptance, provider qualification or learning confirmation follows from them.

## Reading order and scope

[Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals), the [16 ADRs](../../architecture/ARCHITECTURE_RISKS_AND_VERIFICATION.md), [eight workflows](../../architecture/END_TO_END_WORKFLOWS.md) and [Phase 4 handoff](../../architecture/PHASE_4_READINESS.md) govern. The [Phase 1 matrix](../../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv) remains historical evidence. Proposed numbers beyond the requirements are initial settings for synthetic tests. Mandatory safety rules and ₹0 apply even when a provisional performance target fails.

| Read | Decision and proposed location | Acceptance |
| --- | --- | --- |
| [Migration](EXISTING_APPLICATION_MIGRATION_DESIGN.md) | ADR-001, ADR-002, ADR-004, ADR-005. Move verified capabilities to Nest, fence old writers, check current access and preserve obligations. | M1–M5 |
| [FastAPI](FASTAPI_COMPONENT_DESIGN.md) | ADR-001, ADR-007, ADR-008. One private `ai-server` release, one bounded Agno workflow and durable local work. | F1–F2 |
| [REST](SERVICE_INTEGRATION_CONTRACTS.md) | ADR-003, ADR-004, ADR-016. Nest owns public requests, identity, decisions and scoped domain callbacks. | C1–C4 |
| [Providers](LLM_PROVIDER_INTERFACE_DESIGN.md) | ADR-009, ADR-014. Direct generation and embedding adapters with a single quota ledger. Live routes off. | P1–P3 |
| [SQLite](AI_PERSISTENCE_AND_JOB_DESIGN.md) | ADR-005, ADR-008, ADR-011, ADR-012. Separate checkpoints, messages, claims, usage and suppression from business truth. | D1–D5 |
| [Streaming](STREAMING_PROTOCOL_DESIGN.md) | ADR-003, ADR-016. Fetch with SSE framing, filtered replay and separate commands. | S1–S3 |
| [Security and tests](FOUNDATION_SECURITY_AND_TEST_SPECIFICATION.md) | ADR-006, ADR-015, ADR-016. Negative cases, contract fixtures, release gates and measurements. | X1–X3 and all rows above |
| [Learning guide](PHASE_4A_LEARNING_GUIDE.md) | Trace the source before explaining the proposed changes. | Owner confirmation pending |

```mermaid
flowchart LR
  UI[React shared client] -->|commands and reads| N[Nest public API]
  N -->|validated SSE| UI
  N -->|delegated REST| A[Private FastAPI]
  A -->|scoped checks| B[Nest domain modules]
  N --> B
  B --> M[(MongoDB and business audit)]
  R[Nest recovery] --> B
  A --> S[(Private SQLite)]
  J[Job loop in FastAPI] --> S
  J -->|fresh job authority| B
  A --> Q[Admission and provider adapters]
  J --> Q
  Q -. qualified only .-> H[Hosted inference]
```

The two Nest entry paths share domain policy. A callback cannot start another orchestration. If a lesson grant disappears after retrieval, the Nest relay must withhold buffered evidence even when the AI execution has finished. If the relay disappears after checkout, Nest still reconciles the payment. An execution ID grants neither playback nor payment authority. ADR-013 keeps learning evidence and accepted changes in Nest. ADR-010 requires the integrated graph demonstration even if the lean profile fits.

## Dependency order for later implementation

1. Establish isolated builds, credential hygiene, route inventory, synthetic copies and rollback rehearsal. Harden identity and domain access before exposing a capability. Independent AI fixture work can use a deny-by-default fake Nest.
2. Freeze versioned JSON contracts, run both validators, then connect mutually authenticated services with zero external egress. Establish SQLite migration, exclusion freshness and job fencing before admitting durable work.
3. Prove bounded admission, safe replay, UI cancellation and Nest continuity under fault. Exercise adapters with fakes. Qualify each external route and real integration separately before any authorized smoke run.
4. Collect isolated and combined evidence. [Roadmap](../../development/ROADMAP.md#phase-4--technical-design) reserves knowledge, retrieval and learning details for 4B, agent workflows, transactions and UI components for 4C and integrated review for 4D. None is started or authorized here.

## Resource accounting

Apply [six operating profiles](../../architecture/DEPLOYMENT_AND_RESOURCE_PROFILES.md) and `NFR-001`–`NFR-011`, `NFR-020`–`NFR-022`, `NFR-KI-007`. Local deployment keeps React, Nest, MongoDB and private AI under local control. Qualified hosted inference is a separate data transfer. It consumes network and quota even when no server is deployed externally.

| Profile | Admission and proof |
| --- | --- |
| Conventional | AI off. Compare separate Express and Nest snapshots, then measure Nest alone. |
| Interactive AI | Add single-owner search, lean adjacency and scoped memory as applicable. Measure first safe output with no heavy batch. |
| Ingestion | One heavy job, at most ten queued. Isolate parsing and ASR, retain rights checks. Record temporary peak, backlog, restart and cleanup. |
| GraphRAG demonstration | On-demand Neo4j with FastAPI and grounded generation. Compare lean adjacency separately. Require actual multi-hop Cypher contribution under ADR-010. |
| Evaluation and observability | Batch applicable real RAGAS and qualified Langfuse work. Record dropped traces, overhead and evaluator failures. |
| Integrated acceptance | Retain every [combined scenario](../../architecture/DEPLOYMENT_AND_RESOURCE_PROFILES.md#integrated-acceptance), including revocation, AI loss, restore and mixed load. Record missing components as blocked. |

Propose `ai-server/app/resources.py` and a test harness `bench/profile.py` within the AI release. Record `runId, revision, profile, fixtureHash, concurrency, cache, component, startUtc, elapsedMs, cpuSeconds, rssPeakBytes, wslPeakBytes, swapDelta, freeBytes, reservedBytes, queueAgeMs, result`. Sample each second plus allocation, stage and cleanup boundaries. Record process high-water marks and host pressure. Count WSL once in host totals. Measure lean and separate ASR WSL peaks ≤2.5 GiB, interactive mean CPU ΔCPU seconds / elapsed seconds ≤2 cores, batch bursts ≤4, no OOM over ≥15 minutes. Stop new heavy work on pressure, sustained swap growth or exceeded budget. Checkpoint safely, preserve recovery capacity and remeasure before increasing load. Track maintenance ≤2 h/week.

**Disk admission** under one serialized reservation per job and volume, including WSL host backing storage.

```text
remaining = sum(max(0, reservedPeak - materialized) for other live reservations)
headroom = measuredFree - remaining - proposedAdditionalPeak
deny if unknown, headroom < 5 GiB, or a category cap would be exceeded
reserve before staging, recheck before growth, release after verified cleanup
```

Measure distinct allocated bytes including WAL, old and shadow generations, parser output, model caches, images, backups and restore scratch. Never credit future deletion. Reconcile reservations on restart before dispatch. At the historical 31.2 GiB free, 15 GiB managed data plus 15 GB media leaves about 2.2 GiB. These separate ceilings cannot both be assumed available. Start with one approved clip and one document. Enforce 6 GB active video, 0.4 GB documents, 1 GB temporary audio, 1 GB text/index and 15 GB media including staging, accounting for overlaps once in disk totals. Bound a clip by both 200 MB and 30 min, a document by 20 MB, 100 pages and 200k extracted characters. Preserve [MOD-11](../../requirements/11_COURSE_CONTENT_AND_KNOWLEDGE_INGESTION(1).md) performance and isolation gates.

**Retrieval timing** uses a monotonic span from permission filtering and query preparation through final checked evidence. Log child spans for sparse 250 ms, embedding 1,500 ms, dense excluding embedding 500 ms, fusion 100 ms, rerank 1,000 ms and graph 750 ms. The allowances total 4,100 ms before overhead. Measure each warm p95 and the independent combined p95 ≤4,000 ms from paired observations. Adding percentiles cannot predict combined p95. Test overlapping independent permitted reads within the parent concurrency cap. Count queueing, validation and contention. Preserve limits 30 per channel, 40 fused, 20 reranked, eight final, graph four hops/200 nodes/500 edges. Report truncation. A miss blocks accepting that configuration. Profile the slow path and retest without weakening checks or claiming degraded results as passes.

## Owner review boundary

Review the proposed migration order, session transition, internal trust model, stream protocol and storage defaults. Safe parity exceptions, changed checkout windows, non-purchase approval lifetimes, production retention or commercial policy require separate decisions where applicable. Keep the provider, deployment, private egress and implementation gates closed. No change to requirements, ADRs or roadmap is proposed.
