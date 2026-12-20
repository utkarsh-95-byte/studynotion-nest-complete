# StudyNotion AI architecture

**Phase 3B · Approved direction · 2026-12-20 · Requirements revision 1**

A student can ask why a course fits, practice a prerequisite and ask to buy it in the same conversation. Only NestJS can decide which lesson to show, record a validated attempt or act on the student's direct approval. If the model disappears halfway through, the student can still find the order and the attempt.

Start with the [ten decisions and their alternatives](TECHNOLOGY_DECISION_MATRIX.md). Each row links to an accepted ADR and its verification needs. Use the [learning guide](PHASE_3B_LEARNING_GUIDE.md) to challenge the choices. This design allocates responsibilities and candidate technologies. Contracts, schemas, implementation, provider use and Phase 3C are outside its scope.

## Architecture in one request

1. **React → NestJS.** Keep one workspace, global panel and player conversation. Nest authenticates the actor, resolves page references, checks role, object, field and purpose, admits bounded work and relays inspected progress. The conventional application remains available during AI outages.
2. **NestJS → private FastAPI.** Use short-lived, authenticated, scoped REST delegation. One [Agno workflow](AGENT_ORCHESTRATION_OPTIONS.md) selects from discovery, tutoring, support and transaction assistance. A model may propose a plan. Code limits eligible actions, validates each result and decides whether to ask, continue, stop or wait. No nested framework, public AI endpoint or agent business database access.
3. **FastAPI → evidence.** Use current Nest projections for authoritative facts. Use [hybrid retrieval and reviewed graph paths](GRAPHRAG_AND_RETRIEVAL_ARCHITECTURE.md) for evidence, and separate [consented memory and learning evidence](MEMORY_AND_TUTOR_ARCHITECTURE.md) for tailoring. A missing authorization decision stops the affected operation. Recheck before model use and release.
4. **FastAPI → NestJS → React.** Filter model output, validate sources, resolve business references and render only allowed components. Human decisions go directly to Nest. Nest owns eligibility, exact terms, durable business effects and reconciliation. A resumed assistant reads the result.
5. **Outside the turn.** A bounded runner of the same AI release handles [knowledge ingestion](KNOWLEDGE_INGESTION_ARCHITECTURE.md) and separate evaluation runs. Nest owns publication, permissions and business recovery. [Provider admission](LLM_PROVIDER_EVALUATION.md), [security](AI_SECURITY_ARCHITECTURE.md) and [independent evaluation](EVALUATION_AND_OBSERVABILITY.md) apply across the lifecycle.

## Binding baseline

Use the [vision](../../PRODUCT_VISION.md), final amendments in [MOD-01 through MOD-11](../ARCHITECTURAL_DRIVERS.md#requirements-that-determine-boundaries), [P2-01 through P2-12](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) and [readiness gates](../../requirements/reconciliation/ARCHITECTURE_READINESS.md). MOD-06 and MOD-11 have effective approval. Preserve their historical labels and specific activation gates. P0 still describes essential final behavior. Provisional targets guide experiments. Only the owner can amend scope or accept a changed target.

| Accepted record | Consequence for 3B |
| --- | --- |
| [001](../adr/001-deployment-boundaries.md) | One modular Nest backend and one private Python/FastAPI backend. Specialists and jobs belong to the AI release. Isolate unsafe processing or block it. |
| [002](../adr/002-conventional-transition.md) · P2-01 | Retain required Express functionality until verified Nest parity and safe migration or a specific owner exception. One active writer, reconcile rollback. No legacy AI writes. Wallet and subscriptions stay conventional-only. |
| [003](../adr/003-communication.md) | Scoped REST by default, local module calls, one-way safe updates via Nest, separate controls. MCP and A2A add no demonstrated benefit here. |
| [004](../adr/004-business-authority.md) · P2-02–06 | Nest owns policy, approvals, sensitive effects, audited evidence and recovery across both entry paths. Razorpay test mode only. |
| [005](../adr/005-data-lifecycle.md) · P2-07–10 | Current permission before retrieval, disclosure, playback and replay. Separate business records, optional memory, conversation, execution and versioned derivatives. Reapply exclusions before restore. |
| [006](../adr/006-operating-profiles.md) · P2-11–12 | ₹0 incremental spend. Schedule heavy workloads separately and still test representative integrated scenarios. No aggregate can release a failed safety gate. |

### What can be reused

At intake `main/bdd5fcd28e9fe4236fca2305b95a95ec4c61a375` the accepted Phase 3A edits were in the working tree. Git comparison with `07bb5187` found unchanged tracked application paths under `src`, `public`, `server`, `nest-server` and root package manifests. [Phase 1](../../audit/CODEBASE_AUDIT.md) remains static E2 evidence. The [429-row matrix](../../audit/REQUIREMENT_TRACEABILITY_MATRIX.csv) still has 0 implemented, 17 partial, 198 missing, 33 conflicting and 181 unverified at its historical baseline. No AI runtime was established.

- [R-01–04](../../audit/REUSABLE_CAPABILITIES.md) give route, catalogue, lesson and completion candidates. [Published category reads](../../../nest-server/src/category/category.service.ts#L68) and [course fields](../../../nest-server/src/course/models/course.schme.ts#L9-L45) can seed public evidence after projection review. [Full details](../../../nest-server/src/course/course.service.ts#L295-L321) select by course ID before a user-scoped progress read. That sequence cannot establish permission to tutor.
- R-05–08 offer checkout presentation, contact forms, cards and human chat patterns. [Checkout verification and enrollment](../../../nest-server/src/course/course.service.ts#L519-L633) lack the required durable terms, capture and fulfillment proof. [Course checkout cart reset](../../../src/services/operations/studentFeaturesAPI.js#L245-L261) needs purchased-only behavior. Do not expose these mutations as tools.
- R-09–10 offer test and module structure. The [gap register](../../audit/IMPLEMENTATION_GAP_REGISTER.md) and [blockers](../../audit/AUDIT_DECISIONS_AND_BLOCKERS.md) carry forward identity, authorization, data quality, routing, credential remediation, supported toolchain and integration work. Neither earlier syntax checks nor this document review establishes runtime readiness.

<a id="six-proposed-interactions"></a>

## Six planned interactions

Each sequence shows logical responsibilities. The actor can switch surfaces without acquiring new permissions. Labels describe intent, leaving transport details, storage layout and step contracts open.

### 1. Grounded course question

```mermaid
sequenceDiagram
    actor S as Student
    participant U as React player
    participant N as Nest access and relay
    participant A as FastAPI tutor
    participant R as Retrieval
    participant M as Qualified model adapter
    S->>U: Ask about the example at 07:30
    U->>N: Submit question and<br/>lesson reference
    N->>N: Check identity, course,<br/>lesson and source rights
    alt Access missing or uncertain
        N-->>U: Withhold protected context
    else Current grant
        N->>A: Scoped lesson task
        A->>R: Search permitted<br/>active versions only
        R-->>A: Ranked spans and<br/>verified anchors
        A->>N: Recheck evidence<br/>scope before use
        A->>A: Check task capability, data rights<br/>and reserved zero-cost quota
        alt Sufficient evidence and allowed processing
            A->>M: Minimized permitted<br/>spans and question
            M-->>A: Draft with candidate<br/>references
            A-->>N: Checked claims and<br/>source references
            N->>N: Recheck current rights<br/>before each release
            N-->>U: Safe answer or<br/>suppress revoked spans
            U->>N: Resolve citation on click<br/>under current access
            N-->>U: Authorized seek or unavailable
        else Missing evidence or processor
            A-->>N: Abstain or offer permitted<br/>source navigation
            N-->>U: Explain limitation
        end
    end
```

`FR-AT-002`, `FR-FE-021`, `FR-KI-012`, `FR-AS-008`. A course name alone cannot support a claim about the lesson. Suppress buffered text if access changes.

### 2. GraphRAG discovery and prerequisites

```mermaid
sequenceDiagram
    actor S as Student
    participant N as Nest via React
    participant A as FastAPI discovery
    participant R as BM25 and Qdrant
    participant G as Neo4j on demand
    participant M as Qualified generator
    S->>N: Find a React path<br/>within a strict budget
    N->>A: Scoped goal, constraints<br/>and owned resources
    A->>R: Search public catalogue<br/>and permitted resources
    R-->>A: RRF candidates with<br/>selective reranking
    A->>G: Bounded Cypher over<br/>reviewed prerequisites
    G-->>A: Versioned paths, anchors<br/>and traversal limits
    A->>N: Verify course identities,<br/>access, prices and effort
    N-->>A: Current facts and unknowns
    A->>A: Check full mandatory order,<br/>gaps and distinct costs
    alt Feasible supported path
        alt Eligible model and permitted evidence
            A->>M: Minimized paths and anchors<br/>under reserved quota
            M-->>A: Draft grounded explanation
            A->>A: Check claims against traversed hops
        else No qualified route
            A->>A: Mark generation blocked<br/>retain verified path only
        end
        A-->>N: Verified order with citations<br/>and generation status
        N->>N: Recheck grants and graph revision
        N-->>S: Accessible roadmap<br/>and cost estimate
        S->>N: Accept saved path<br/>or material change
        N->>N: Validate and save<br/>owned revision
    else Unknown, cyclic or over budget
        A-->>N: Incomplete advice and reason
        N-->>S: Clarify or show<br/>labeled alternatives
    end
```

`FR-CD-002`, `FR-CD-008`, `FR-CD-010`–`FR-CD-013`. The [worked example](GRAPHRAG_AND_RETRIEVAL_ARCHITECTURE.md#what-the-graph-changes) illustrates the required comparison. Test the same revision with SQLite adjacency for low-resource use. Only integrated FastAPI and Neo4j evidence can close the Cypher demonstration. Saving a plan never initiates payment.

### 3. Adaptive tutoring with durable evidence

```mermaid
sequenceDiagram
    actor S as Student
    participant N as Nest learning and access
    participant A as FastAPI tutor
    participant R as Authorized knowledge
    S->>N: Practice a weak concept
    N->>A: Current activity and<br/>permitted assessment summary
    A->>R: Retrieve reviewed explanation<br/>and prerequisites
    R-->>A: Versioned sources<br/>and concept links
    A-->>N: Candidate practice<br/>and scoring basis
    N->>N: Validate item and freeze<br/>original criteria
    N-->>S: Present question<br/>without hidden answer
    S->>N: Submit owned attempt
    N->>N: Persist submission once<br/>with assistance evidence
    opt Reviewed semantic rubric needs a proposal
        N->>A: Request bounded<br/>rubric assessment
        A-->>N: Criterion evidence<br/>and uncertainty
    end
    alt Validated result
        N->>N: Record result against<br/>original version
        N-->>S: Confirmed score
        opt Advice available
            N->>A: New permitted<br/>learning evidence
            A-->>N: Suggested practice<br/>or roadmap change
            N-->>S: Optional advice
        end
    else Uncertain or interrupted
        N-->>S: Submission retained<br/>for review or retry
    end
```

`FR-AT-004`–`FR-AT-011`, `FR-AT-025`. Nest can show a validated result without the last AI step. Optional memory may remain off throughout. A later correction preserves the original.

### 4. Purchase with direct approval

```mermaid
sequenceDiagram
    actor S as Student
    participant U as React
    participant N as Nest commerce
    participant A as Transaction specialist
    participant P as Razorpay test
    S->>U: Help buy the selected courses
    U->>N: Authenticated request
    N->>A: Scope the intent<br/>and references
    A->>N: Request eligible proposal<br/>for full selection
    N->>N: Verify ownership, conflicts,<br/>budget and exact lines
    break Ineligible or unresolved selection
        N-->>A: Stop this proposal
        N-->>U: Show reason without<br/>an approval control
    end
    N-->>A: Eligible proposal reference
    A-->>N: Park assistance after<br/>eligible proposal
    N-->>U: Render current terms<br/>and consequences
    S->>U: Confirm or reject exact terms
    U->>N: Send decision directly
    alt Rejected, changed, expired or unauthorized
        N-->>U: Stop or present new<br/>eligible terms for review
    else Eligible and confirmed
        N->>N: Bind durable terms and<br/>prevent duplicate effects
        N->>P: Initiate test order
        N-->>U: Checkout handoff
        U->>P: Student completes<br/>test checkout
        P-->>N: Outcome signal if delivered
        N->>P: Resolve capture and<br/>correspondence independently
        P-->>N: Evidence or uncertainty
        N->>N: Reconcile and verify<br/>each paid line
        N-->>U: Verified, partial or<br/>pending status on read
    end
```

`FR-TA-006`–`FR-TA-013`, `FR-TA-018`–`FR-TA-026`. The assistant may be offline after the proposal. [Effect rules](AI_SECURITY_ARCHITECTURE.md#who-can-authorize-an-effect) govern eligibility, expiry, duplicate evidence, refunds and repair.

### 5. Ingestion, publication and revocation

```mermaid
sequenceDiagram
    actor I as Instructor
    participant N as Nest content and access
    participant J as AI job runner
    participant D as Staged derivatives
    actor V as Designated reviewer
    I->>N: Submit controlled source<br/>and evidence of rights
    N->>N: Verify publisher opt-in,<br/>version and allowed uses
    N->>J: Admit authorized generation
    J->>J: Isolate, validate,<br/>parse or transcribe
    J->>D: Stage matching encoder and<br/>index versions plus candidate edges
    D-->>J: Coverage and<br/>integrity evidence
    J-->>N: Report validation and<br/>proposed generation
    V->>N: Review activation, previews<br/>and prerequisite evidence
    alt Approved, current and complete
        N->>N: Authorize coherent generation<br/>for intended visibility
        N-->>J: Permit eligible reads<br/>under current policy
    else Incomplete, unsafe or superseded
        N-->>J: Block activation<br/>and report reason
    end
    I->>N: Withdraw source permission
    N->>N: Deny affected new uses<br/>and old links now
    N->>J: Invalidate descendants<br/>and pending jobs
    J->>D: Purge eligible copies and<br/>rebuild surviving evidence
    J-->>N: Report residuals, failures<br/>and cleanup evidence
```

`FR-KI-010`–`FR-KI-019`. Conventional publication is separate. Withdrawal by a rights holder and loss of one student's grant have different scopes. Delayed cleanup never postpones denial.

### 6. Persistent memory admission, recall and forgetting

```mermaid
sequenceDiagram
    actor S as Student
    participant N as Nest consent and relay
    participant A as Memory policy in FastAPI
    participant M as Scoped Mem0
    S->>N: Opt in and explicitly<br/>save a preference
    N->>A: Verified actor, purpose<br/>and current consent
    A->>A: Check category, ownership,<br/>source and expiry
    alt Clear and permitted
        A->>M: Store minimal scoped fact
        M-->>A: Verified result or failure
        A-->>N: Actual save status
    else Ambiguous or disallowed
        A-->>N: Ask or decline without saving
    end
    N-->>S: Show outcome and controls
    S->>N: Ask for practice in<br/>a later conversation
    N->>A: Recheck opt-in and purpose
    opt Eligible for personalization
        A->>M: Search current<br/>owner scope only
        M-->>A: Bounded candidate facts
        A->>A: Recheck lineage,<br/>conflicts and exclusions
    end
    A-->>N: Permitted tailored<br/>or ordinary response
    N-->>S: Show result after<br/>current checks
    S->>N: Forget that preference
    N->>A: Authenticated removal request
    A->>A: Commit exclusion for recall,<br/>replay and re-extraction
    A-->>N: Confirm exclusion<br/>or report pending
    N-->>S: Show actual status
    A->>M: Purge eligible derivatives<br/>and verify deletion
    A-->>N: Report cleanup status
```

`FR-MP-002`–`FR-MP-005`, `FR-MP-012`–`FR-MP-014`. A disable request stops persistent reads and writes while retaining items. Forgetting must survive old summaries, in-flight work and restored backups. Neither operation erases authorized academic records.

## Feasibility and review boundary

Host inventory on 2026-12-20 showed eight logical CPUs, integrated Intel UHD graphics, 7.8 GiB RAM and about 31.2 GiB free on C. WSL configuration declares 3 GB, four processors and 2 GB swap. Node reported v18.20.8. These are inventory observations. No resident set, throughput, provider account or workload was tested.

Keep local deployment independent of inference location. Prefer qualified zero-cost Gemini API generation with Groq GPT-OSS secondary. Block affected tasks without a qualified route. Start with local BGE and a single owner per Qdrant path. Schedule the integrated FastAPI and Neo4j demonstration, ASR and full evaluation in separate windows if needed. Measure the [integrated scenarios](EVALUATION_AND_OBSERVABILITY.md#integrated-acceptance) before claiming fit.
