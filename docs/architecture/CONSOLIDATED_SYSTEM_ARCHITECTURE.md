# StudyNotion AI consolidated system architecture

**Phase 3C · 2026-12-20 · Owner review pending.** This is the target from the sixteen accepted ADRs and [requirements revision 1](../requirements/reconciliation/DECISION_REGISTER.md). The [source review](ARCHITECTURE_CONSISTENCY_REVIEW.md) describes what exists at `5ba1c1d`. The AI stack, safe migration, provider eligibility and performance await implementation or qualification.

**Read next** · [Eight workflows](END_TO_END_WORKFLOWS.md) · [Security and failures](SECURITY_AND_FAILURE_BOUNDARIES.md) · [Operating profiles](DEPLOYMENT_AND_RESOURCE_PROFILES.md) · [ADR verification](ARCHITECTURE_RISKS_AND_VERIFICATION.md) · [Coverage and Phase 4 gate](PHASE_4_READINESS.md) · [Learning guide](PHASE_3C_LEARNING_GUIDE.md)

## Where work runs

The browser presents one assistant across the global panel, workspace and player. NestJS serves the public application and owns business decisions. FastAPI runs bounded AI work privately. A student can finish a valid checkout or inspect a saved result after the entire AI application stops.

```mermaid
flowchart TB
  UI["React / TypeScript migration"]
  subgraph Nest["NestJS application"]
    E["Public API and inspected stream relay"]
    B["Policy and business modules"]
    W["Business recovery and notifications"]
    E --> B
    W --> B
    B --> DB[("Business records and audit")]
  end
  subgraph AI["Private FastAPI release"]
    A["Agno workflow and four specialists"]
    J["Durable ingestion and cleanup jobs"]
    S[("SQLite history, checkpoints and jobs")]
    K["Search, graph and citations"]
    M["Mem0 behind consent policy"]
    A --> S
    A --> M
    A --> K
    J --> S
    J -->|Stage derivatives| K
    K --> I[("FTS5 and local Qdrant")]
    K --> G["Neo4j on demand or SQLite adjacency"]
    A --> P["Model and egress controls"]
  end
  UI <-->|Requests, decisions and safe output| E
  E -->|Scoped REST delegation| A
  A -->|Limited domain operations| B
  J -->|Rights and activation checks| B
  B <-->|Verify independently| R["Razorpay test"]
  UI -->|Approved checkout| R
  B --> D["Protected media delivery"]
  P -.-> L["Qualified generation provider"]
  AI -.-> T["Qualified redacted tracing"]
  Nest -.-> T
```

Arrows denote responsibilities and permitted calls. Replies use the originating channel. Only reviewed checkout or protected delivery handoffs may carry the corresponding external access. The diagram omits transitional Express routes, local parser subprocesses and offline experiments. Dotted exports require separate qualification.

| Boundary | Responsibility and reason |
| --- | --- |
| React client, MOD-09 | Keep the existing React shell and adopt TypeScript incrementally. Render validated cards, citations, accessible text, pending states and direct decisions. Redux mirrors state. User-supplied page context conveys no privileges. |
| NestJS application | Keep modules for identity, catalogue, authoring, access, learning, cases, commerce and consent together so conventional and assisted requests use the same rules. Preserve existing MongoDB/Mongoose investment where safe. Transactional guarantees and detailed persistence remain design questions. |
| Private Python application | One Agno Workflow routes short deterministic steps or bounded plans to discovery, tutor, support and transaction specialists. Clarification and approval suspend work. A specialist is a module with narrower capabilities, never a new principal. |
| Background work | Nest owns financial reconciliation, business follow-up and pending obligations. The AI release owns admitted ingestion, indexing and derived cleanup with durable local work claims. Processing can be scheduled separately. File containment remains mandatory. No independent business coordinator in Python. |
| Data services and local libraries | SQLite supports durable AI state, FTS5 and lean graph traversal. Qdrant local paths each have one process owner. Neo4j Community is an on-demand service for integrated Cypher. No additional broker, universal cache, second orchestrator or per-agent deployment is required. |
| External boundaries | Razorpay test only. Media needs enforceable current access. Generation prefers qualified Gemini API, with Groq GPT-OSS 20B as secondary candidate. Hosted embeddings, inspection, judges and Langfuse each need their own permission and cost checks. A generation approval grants none of these implicitly. |

See [ADR-001](adr/001-deployment-boundaries.md), [ADR-002](adr/002-conventional-transition.md), [ADR-003](adr/003-communication.md), [ADR-006](adr/006-operating-profiles.md), [ADR-007](adr/007-assistant-orchestration.md) and [ADR-014](adr/014-model-providers.md). Preserve required Express behavior until verified transfer or an approved exception. Keep exactly one writer for coupled records through cutover and rollback. No assisted legacy writes. Wallet and subscriptions remain conventional-only.

## Which answer is authoritative?

| Question | Owner | What other components may retain |
| --- | --- | --- |
| Who may act, and on what? | Nest identity, domain authorization and current consent | Expiring, purpose-limited projections. Every sensitive use renews the decision. |
| Was the order fulfilled or the case resolved? | Nest commerce and support respectively, with verified provider or operator evidence | A safe reference and last observed state. Refresh before reporting an outcome. |
| What did the learner demonstrate or accept? | Nest learning records for MOD-03 attempts and MOD-02 accepted plan revisions | Tutor explanations, proposed grades, skill gaps and possible paths. Completion is activity. |
| May this source be used? | Nest records rights, publication, review and active versions. MOD-11 processes permitted inputs. | Rebuildable segments, timestamps, page anchors and index generations. No index grants access. |
| Which prerequisites are supported? | MOD-02 alone publishes reviewed graph assertions under Nest-authorized visibility. | Cypher and adjacency read the same revision. Private learner overlays stay separate. |
| Where did the conversation stop? | MOD-01 in FastAPI owns history and minimal compatible SQLite checkpoints. | Ordered, filtered updates. A checkpoint cannot settle a business effect. |
| What may personalize future answers? | Nest controls consent. MOD-06 manages admitted facts, provenance and exclusions through Mem0 OSS. | Isolated private persistence and local embeddings, separate from course search. Optional memory defaults off. |
| What evidence supports acceptance? | MOD-07 owns versioned experiments and redacted diagnostics. Nest retains required audit independently. | Real RAGAS results and qualified Langfuse traces supplement deterministic checks. MOD-08 policy and MOD-10 limits apply throughout. |

Ownership follows [ADR-004](adr/004-business-authority.md), [ADR-005](adr/005-data-lifecycle.md), [ADR-008](adr/008-ai-state.md), [ADR-012](adr/012-personalization-memory.md), [ADR-013](adr/013-tutor-evidence.md), [ADR-015](adr/015-evaluation-observability.md) and [ADR-016](adr/016-ai-security.md). [Earlier boundary inventory](SERVICE_BOUNDARIES_AND_DATA_OWNERSHIP.md) gives the role and lifecycle context.

## How a lesson becomes usable evidence

1. **Prepare** under [ADR-011](adr/011-knowledge-ingestion.md). Stage authorized documents and timed media through isolated parsing or FFmpeg and whisper.cpp. Preserve versioned anchors and propose graph evidence. Conventional publication, processing, public preview and reviewed activation are separate decisions.
2. **Retrieve** under [ADR-009](adr/009-hybrid-retrieval.md). Scope evidence before ranking. Fuse BM25 and local BGE-small-en-v1.5 dense results by reciprocal rank fusion (RRF). Apply a transparent second pass. Enable a local MiniLM cross-encoder only for measured winning query classes. Compare qualified Gemini Embeddings separately with matching query and index generations.
3. **Explain dependencies** under [ADR-010](adr/010-educational-graph.md). Traverse reviewed prerequisites using Neo4j/Cypher or the lean SQLite projection. Validate complete mandatory ordering and constraints independently of prose. The Cypher demonstration remains required.
4. **Use and recheck** under [ADR-013](adr/013-tutor-evidence.md) and [ADR-016](adr/016-ai-security.md). Ground a response in permitted evidence, check claims and release through Nest. A withdrawal stops affected uses immediately across streams, history, old links and replay. Purge and rebuild can follow later.

These are logical dependencies. A missing model blocks unsupported generation. A stale graph blocks a feasibility claim. Neither takes ownership away from conventional operations. [Failure rules](SECURITY_AND_FAILURE_BOUNDARIES.md) specify what may still proceed.
