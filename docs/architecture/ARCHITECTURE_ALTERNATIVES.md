# Which boundaries deserve a process?

**Phase 3A · Option B accepted under ADR-001.** Apply the [drivers](ARCHITECTURAL_DRIVERS.md) in order. All options retain React, test-only payments, deterministic business authority, scoped access, durable recovery and independent learning records. Effort and footprint below are relative hypotheses for one developer. No option has a measured throughput or cost advantage yet.

## Four options

### A. Single modular NestJS application

Keep catalogue, commerce, learning, orchestration, retrieval and ingestion as modules in one backend process. Calls are local. Debugging, packaging and sharing transactions are simplest. There are fewer network identities and fewer opportunities to lose context in transit.

AI dependencies share the runtime, privileges and failure domain of checkout. CPU-heavy parsing needs isolation and all traffic scales together. Base process overhead is likely lowest, yet loading model and indexing dependencies still costs memory. Initial wiring is small, while matching the intended Python capabilities inside Nest adds porting and learning cost. Moving them to a Python subprocess would already introduce a second execution boundary. This option would require revisiting the agreed Python direction and gives weak protection against AI saturation.

### B. Modular NestJS business core and one modular FastAPI application

Keep policy, authoritative writes and recovery together. Nest exposes the browser boundary and delegates bounded AI work. FastAPI houses the assistant, specialists, memory and knowledge processing behind internal interfaces. Shared contracts are limited to approved context, scoped operations, results and progress. Two application backends can restart and scale separately.

This preserves the existing Nest module seams and the Python learning direction. Identity propagation, backpressure, timeout handling, tracing and compatibility tests add real work. A separate process limits some failures, yet shared host exhaustion can still take down both. Two runtimes cost memory. Scheduling heavy profiles separately makes this plausible for local use. One AI bottleneck can still affect every specialist. **Recommended starting point**, subject to the measurements below.

### C. Distributed domain microservices

Deploy identity, catalogue, orders, enrollment, support, tutor, retrieval, ingestion and memory independently with isolated data and network contracts. This can isolate expensive workloads, narrow privileges and allow independent scaling and releases where load and team ownership differ.

Keeping a paid order, access decision and refund consistent across failures now requires cross-service recovery and contract compatibility. Every service needs health checks, credentials, authorization, logs, incident handling and version tests. Many idle runtimes and supporting processes compete for the same RAM. Debugging one incomplete purchase becomes a distributed investigation. Highest expected effort and operational burden. No audit evidence of independent teams, sustained traffic or bottlenecks offsets that cost. Poor fit.

### D. Two backends plus an independently operated processing worker

Keep B's business and interactive boundaries. Deploy the ingestion or evaluation workload separately with narrowly scoped inputs and job permissions. This protects interactive latency during transcription, enables independent resource limits and permits stronger isolation of untrusted files. It can also run on demand.

This adds a release unit, authenticated work transfer, stale-job handling, duplicate control and monitoring. Peak RAM may rise when work overlaps. Development cost sits between B and C. A worker must never carry standing access to all private sources. Keep the logical job boundary in B and revisit independent deployment if measured contention, recovery requirements or necessary file containment justify it. Block unsafe processing until isolation is proven.

## Comparison for owner review

| Option | Relative build / operations | Local pressure | Independent scaling | Main security or recovery cost |
| --- | --- | --- | --- | --- |
| A | Low wiring, high stack deviation / low | One runtime with shared peaks | Whole backend only | Model and commerce share privileges and outages |
| B | Moderate / moderate | Two runtimes, selective profiles | AI versus business | Protect delegation and avoid request cycles |
| C | Very high / very high | Many processes even when idle | Per domain | Multiple writers and many trust boundaries to reconcile |
| D | Moderate to high / higher than B | B plus active worker | Batch independent of interactive AI | Job authority, replay and version checks across another boundary |

B and D both support durable work. In B, a bounded job runner belongs to its application and can execute in a separate scheduled run of the same release. An independently deployed worker has its own version, credentials and operations. Neither option needs an autonomous background agent.

## Why B wins here

- **Existing leverage.** [R-01–R-07](../audit/REUSABLE_CAPABILITIES.md) and [Nest feature modules](../../nest-server/src/app.module.ts) give useful boundaries. [1A-05](../audit/01_CORE_APPLICATION_AUDIT.md) shows how much drift even two existing backends can create. More public interfaces would multiply parity checks.
- **Consistency.** [1B-01/02](../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md) already expose a payment-to-enrollment gap. Keep the decision and recovery together. Separate the assistant because it can fail independently without losing that obligation.
- **Resources.** [Phase 2 feasibility](../requirements/reconciliation/REQUIREMENTS_RECONCILIATION.md#scope-and-feasibility) records limited host memory, uncertain providers and no paid fallback. Measure conventional latency while AI is busy before accepting B. If simply running both fails, reduce concurrent profiles and qualify free capacity. Splitting more processes alone cannot create RAM.
- **Revisit on evidence.** Compare the same authorized clip, mixed load and interrupted job under B and an isolated runner if needed. Require a repeatable improvement in latency, containment or recovery that covers the added setup and maintenance cost. Reconsider a domain split only with a stable authority boundary and demonstrated independent load or ownership need.

## Transition alternatives

1. **Switch the SPA base URL globally.** Simple mechanically, unsafe given different methods, authorization gaps and unknown record compatibility.
2. **Keep two interchangeable business writers.** Avoids immediate migration but allows competing prices, permissions and enrollment outcomes. Never retry a failed purchase against the other backend.
3. **Move one verified capability at a time.** Accepted under ADR-002. Retain required Express functionality until the corresponding NestJS capabilities are verified and migration is safe. Prove route, data, error, permission and recovery parity or obtain a named exception. Keep one active owner per related set of effects. See [ADR-002](adr/002-conventional-transition.md).
