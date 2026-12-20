# StudyNotion AI high-level architecture

**Phase 3A · 2026-12-20 · Accepted architecture.** The owner approved ADR-001 through ADR-006 under requirements revision 1. No application change, service deployment, runtime acceptance, technology allocation or authorization for 3B follows from this document.

Keep the React application. Put the public application boundary and authoritative domain operations in a modular NestJS backend. Introduce one private, modular Python/FastAPI backend for AI. The most important test of this split is a student closing the assistant just after payment. Nest must still reconcile the order, protect access and report what actually happened.

[Drivers and evidence](ARCHITECTURAL_DRIVERS.md) · [Alternatives](ARCHITECTURE_ALTERNATIVES.md) · [Ownership and trust](SERVICE_BOUNDARIES_AND_DATA_OWNERSHIP.md) · [Learning guide](PHASE_3A_LEARNING_GUIDE.md)

## Decisions for review

The owner accepted all six decisions with three binding conditions. The choices concern how to preserve the [approved requirements](../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals).

- **ADR-002** — Retain required Express functionality until the corresponding NestJS capabilities are verified and migration is safe.
- **ADR-003** — Use scoped REST by default for internal integration. Phase 3B may propose MCP or A2A where demonstrated benefits justify the added complexity.
- **ADR-006** — Scheduled workload profiles supplement representative integrated acceptance tests. Those tests remain required.

| # | Accepted decision | Other choices | Main cost |
| --- | --- | --- | --- |
| [1](adr/001-deployment-boundaries.md) | Two modular backends with a private AI runtime | Single process, many services, independent worker | Second runtime and a network boundary |
| [2](adr/002-conventional-transition.md) | Verify and transfer conventional capabilities individually | Global cutover, permanent dual ownership | Temporary compatibility work |
| [3](adr/003-communication.md) | Nest fronts the browser, with scoped calls, safe streaming and bounded jobs | Direct browser-to-AI, universal graph or tool interface, event bus | Nest must handle slow streams and avoid call cycles |
| [4](adr/004-business-authority.md) | One Nest policy and recovery path for assisted and conventional effects | Parallel coordinators, early commerce service split | Durable state and reconciliation before automation |
| [5](adr/005-data-lifecycle.md) | Separate domain records from AI context and derivatives, with current use checks | Shared history, copied access lists, fully live reconstruction | More checks, lineage and restore work |
| [6](adr/006-operating-profiles.md) | Scheduled local profiles and independent evaluation gates | Always-on stack, hosted-first demo | Less simultaneous coverage and more repeat runs |

## Existing baseline

**Source inspection only.** [Root scripts](../../package.json#L42-L45) pair React with Express via `dev` or Nest via `dev2`. [REST configuration](../../src/services/apis.js#L1) defaults to port 4000. [Express](../../server/index.js#L19) defaults to 4000 and [Nest](../../nest-server/src/main.ts#L19) to 5000. The [core audit](../audit/01_CORE_APPLICATION_AUDIT.md) records separate backends, a same-origin GraphQL path and no verified forwarding chain. Deployed routing is unknown. The [consolidated audit](../audit/CODEBASE_AUDIT.md) found conventional features and no reachable AI stack.

**All four Mermaid views describe the accepted target design.** Existing names indicate intended reuse. Arrows describe responsibilities or message directions, with no claim of live connectivity. Express is a compatibility concern during transition and has no target AI authority.

## System context

```mermaid
flowchart LR
  G["Guest"] -->|Public discovery| S["StudyNotion AI proposed system"]
  L["Student"] -->|Learning, support and approved actions| S
  I["Instructor"] -->|Own courses and source permissions| S
  O["Assigned operator or designated reviewer"] -->|Cases or source review within role| S
  S <-->|Test checkout and verified status| P["Razorpay test mode"]
  S <-->|Authorized source and playback requests| M["Media delivery boundary"]
  S -.->|Permitted minimized input only| E["Qualified external AI or telemetry provider"]
```

Guests receive public information and session-only context. Student operations require current identity and resource checks. Instructor, operator and reviewer functions use conventional authorized interfaces. Those roles do not imply access to a student assistant, arbitrary learner records or finance.

## Container view

```mermaid
flowchart TB
  UI["Browser - React with incremental TypeScript"]
  subgraph Core["NestJS business application"]
    Edge["Public entry, identity and stream relay"]
    Domain["Domain modules and policy checks"]
    Recovery["Durable business recovery"]
    Edge --> Domain
    Recovery --> Domain
  end
  subgraph AI["Private Python and FastAPI application"]
    Run["One assistant and bounded specialists"]
    Knowledge["Retrieval, graph and memory"]
    Batch["On-demand ingestion and evaluation"]
    Run --> Knowledge
    Batch --> Knowledge
  end
  UI <-->|Conventional requests and assistant updates| Edge
  Edge -->|Scoped task| Run
  Run -->|Permitted domain operation| Domain
  Batch -->|Current rights and source version| Domain
  Domain <-->|Test mode| Pay["Razorpay"]
  Domain --> B[("Business records and audit")]
  Run --> H[("Conversation and AI state")]
  Knowledge --> K[("Derived knowledge and optional memory")]
  AI -.->|Filtered egress| Ext["Qualified providers"]
```

Boxes inside each backend are logical modules. Cylinders group information by responsibility and imply no physical database count. Business recovery runs without an AI process. Heavy AI jobs can use a separate run of the same application. Domain operations called from AI never dispatch back into orchestration. The browser may interact with a provider checkout surface, while Nest alone initiates authorized orders and verifies outcomes.

## Communication view

Illustrative responsibility trace for an assisted purchase. This is a boundary test. It leaves message formats, tools, agent steps and transport selection open.

```mermaid
sequenceDiagram
    actor S as Student
    participant U as React
    participant N as NestJS
    participant A as Private AI
    participant P as Test provider
    S->>U: Ask about a purchase
    U->>N: Authenticated request
    N->>A: Limited task context
    A->>N: Request permitted facts and proposed terms
    N-->>A: Scoped result or denial
    A-->>N: Safe progress and proposal reference
    N-->>U: Reviewed display data and current terms
    S->>U: Explicitly confirm exact effect
    U->>N: Submit decision directly
    alt Terms changed or authority lost
        N-->>U: Block and require appropriate review
    else Still eligible and approved
        N->>P: Initiate test checkout
        N-->>U: Authorized checkout handoff
        U->>P: Student completes test checkout
        P-->>N: Outcome signal subject to verification
        N->>P: Resolve provider state
        P-->>N: Evidence or uncertainty
        N-->>U: Verified per-line status or pending investigation
    end
```

Approval does not depend on a model echo. A missed callback, browser exit or interrupted stream leaves Nest responsible for checking unresolved work. Never hold a business transaction or scarce request capacity open while waiting for a person or a model.

## Communication choices

| Pattern | Intended use | Avoid and verify |
| --- | --- | --- |
| REST | Reuse conventional resource operations. Use narrow authenticated requests between Nest and AI for task admission, current projections and permitted operations. | Avoid a generic remote database interface or per-token calls. Bound latency, fan-out and retries. |
| GraphQL | Preserve the existing admin read surface only with verified resolver and field controls. Consider for complex composed reads if profiling shows value. | A second public mutation surface duplicates policy work. Check role, object, field and query cost independently of navigation. |
| Model Context Protocol (MCP) | Consider an adapter later if multiple trusted clients genuinely need reusable tool discovery. | One internal consumer can use scoped operations. Tool discovery adds trust and version concerns. Every invocation still needs independent authorization. |
| Direct calls | Use module interfaces for eligibility, grading validation, specialist coordination and retrieval within a process. | Avoid reaching through another module to its persistence or loading AI dependencies into the conventional path. |
| Events | After durable changes, notify consumers of updated course versions or pending work. Authenticate provider notifications independently. | Expect duplicates, delay and loss. Reconcile against the owner. An event alone cannot grant access or establish payment. No broker requirement. |
| Background processing | Bound and resume ingestion, cleanup, evaluation and deterministic reconciliation under their owning application. | Avoid long request locks, unlimited retries or autonomous scheduled agents. Surface backlog, stale versions, cancellation and terminal failure. |
| Streaming | Prefer one-way incremental progress and inspected text via Nest, with separate authenticated controls. Compare HTTP streaming or server-sent events against a bidirectional channel if needed. | Test proxy buffering, slow readers, interruption, ordering and recovery. Existing course chat proves little about AI isolation. |

For `FR-FE-005`, `FR-UA-007` and `NFR-003`, show meaningful progress separately from heartbeat. Buffer sensitive output until safe, release structured components only after complete validation, suppress stale or duplicated updates and reconcile on reconnect with the record owner. Stop new work on cancellation, account for residual usage and preserve submitted financial recovery. A lost connection never proves cancellation.

**Prevent circular dependence.** Reserve capacity for conventional reads, callbacks and authorization. Separate AI admission from domain handlers, cap concurrent streams and propagate remaining time and cancellation. If a scoped read stalls, return an explicit unavailable result. If a write's outcome is unknown, inspect durable state before another attempt. Compare this relay against a direct client stream only if measured overhead warrants another public trust boundary.

## Local feasibility and deployment

The [audit host snapshot](../audit/CODEBASE_AUDIT.md#baseline-and-scope) and [Phase 2 inventory](../requirements/reconciliation/REQUIREMENTS_RECONCILIATION.md#scope-and-feasibility) recorded about 7.8 GiB physical RAM, eight logical CPUs, integrated graphics, roughly 31.5 GiB free disk and a declared 3 GB WSL memory cap in Phase 1. These are historical observations. WSL overhead, actual headroom, model throughput, current provider entitlement and concurrent fit are unknown. Node 18 and missing test launchers limited earlier verification. No fresh install or workload run in 3A.

| Proposed scheduled profile | What runs | Evidence needed before claiming feasibility |
| --- | --- | --- |
| Conventional | React, Nest and necessary business dependencies with AI unavailable. Compare legacy workflows separately on isolated copies. | Supported toolchain, startup, permissions, parity, cold/warm latency, checkout recovery with synthetic fixtures and AI down. |
| Interactive | Add one AI runtime and only needed retrieval capabilities. Begin with public synthetic inputs. | Mix normal traffic and bounded AI load. Compare conventional p95, stream timing, memory and refusals with the baseline. Qualify protected inputs separately. |
| Ingestion | One authorized short clip and one document, staged with bounded processing. Keep heavy evaluation idle. | Measure transcription real-time factor, peak CPU/RAM, temporary disk, queue age, retry, cancellation, reindex and revocation. At target factor 3, ten audio hours would take 30 serial hours before indexing. |
| Evaluation and recovery | Time-box heavy comparisons, real integrations and isolated restore drills in separate windows. | Record versions, quotas, unavailable cases, operational effort and recovery time. Prove end-to-end integration where required. Separate profiles cannot prove simultaneous fit. |

**Calibration examples from [MOD-10](../requirements/10_NON_FUNCTIONAL_REQUIREMENTS(1).md), all unmeasured.** Target a lean WSL backend peak ≤2.5 GiB, average ≤2 logical CPUs during ordinary work, no out-of-memory failure over 15 minutes and ≥5 GiB free disk. Include WSL overhead and report host pressure separately. Test 25 conventional users plus three admitted AI executions, one generation per student, at most five pending and five seconds of queue wait before explicit busy. Compare warmed catalogue p95 ≤500 ms, grounded first visible content p95 ≤10 s and complex progress p95 ≤2 s. Use a 15-minute mixed run and 30-minute soak with stubs, then controlled provider smoke where qualified. Shed AI first. Record misses and preserve the original targets pending owner review.

**Operations.** Use reproducible configuration, separate test environments, health and readiness per capability, injected secrets, bounded telemetry, versioned releases and a rollback rehearsal. Protect business audit during telemetry failure. Test encrypted backup and isolated restore including deletion and financial reconciliation under `NFR-021`. Measure setup and weekly maintenance for one developer. An unavailable dependency remains visible as a gap.

**Hosting remains conditional.** Scheduled local demonstrations carry no continuous uptime promise. Before any separately authorized free-tier deployment, verify license, no-billing controls, quota ceilings, persistence, sleep and cold starts, ingress and callbacks, encrypted transport, stream buffering, private connectivity, data terms, deletion, bandwidth, backup and rollback. Reserve quota before a run. Stop on unknown cost, unsafe data handling or exhausted capacity. No paid fallback, quota evasion or claim of free hosting availability.

## Review boundary

The [six records](#decisions-for-review) retain their verification requirements. Frameworks, model and storage allocation remain for a separately authorized 3B. Contract shapes, schemas, exact retry mechanisms, approval representation and agent workflows remain later design work. No deployment, provider exercise or commercial policy is authorized.
