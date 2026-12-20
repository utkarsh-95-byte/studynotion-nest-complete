# Eight end-to-end workflows

**Phase 3C · Approved target behavior.** These sequences extend the [six AI interactions](ai/AI_ARCHITECTURE.md). They are design traces. [Existing source](ARCHITECTURE_CONSISTENCY_REVIEW.md) shows conventional course, payment and contact paths only in those areas. All proposed guarantees, integrations and timing require [verification](ARCHITECTURE_RISKS_AND_VERIFICATION.md). W1–W8 are local navigation labels.

## W1 Assistant and streaming

`FR-UA-002`, `FR-UA-004`, `FR-UA-007`, `FR-UA-009`, `FR-FE-005`, `FR-FE-006`, `FR-AS-014`, `NFR-003` · [ADR-003](adr/003-communication.md), [ADR-007](adr/007-assistant-orchestration.md), [ADR-008](adr/008-ai-state.md)

```mermaid
sequenceDiagram
    participant U as React
    participant N as Nest relay
    participant A as Private Agno workflow
    participant B as Nest domain
    U->>N: Question and untrusted page reference
    N->>B: Resolve actor, object and allowed purpose
    B-->>N: Permitted scope or denial
    opt Admitted within scope and budget
        N->>A: Delegate bounded task
        A->>B: Request permitted facts
        B-->>A: Minimal current projection
        A->>A: Route, check evidence and checkpoint
        loop Each proposed release
            A-->>N: Inspected progress or response unit
            N->>B: Check current release rights
            alt Still permitted
                N-->>U: Ordered safe update
            else Revoked or uncertain
                N-->>U: Stop affected output
                N->>A: Cancel affected work
            end
        end
    end
    U->>N: Reconnect or inspect outcome
    N->>B: Read authoritative effects
    N-->>U: Revalidated state or explicit uncertainty
```

The two Nest participants are modules in one application. Guests use session-only public help. Signed-in users resume only owned threads. Simple tasks bypass planning. Ambiguity parks the run for clarification. Code constrains replanning, dependencies and total work across handoffs. Never retain a database lock while waiting for a person or model.

Separate cancellation, approval and feedback requests from the one-way stream. Apply backpressure, discard revoked buffers, suppress duplicate or stale updates and recover missing state from the owner. After interruption, reauthorize history and reconcile effects before resuming once. If AI is down, show conventional navigation and verified business state. Never reconstruct an approval from a transcript.

## W2 Hybrid discovery and GraphRAG

`FR-CD-002`, `FR-CD-006`, `FR-CD-008`, `FR-CD-010`, `FR-CD-011`, `FR-CD-013`, `FR-KI-009`, `FR-EO-006` · [ADR-009](adr/009-hybrid-retrieval.md), [ADR-010](adr/010-educational-graph.md)

1. React forwards a goal, skill claims, time and budget constraints. Nest resolves current visibility, price and eligible owned resources. Keep self-report distinct from assessed evidence and optional memory.
2. FastAPI scopes candidates before scoring. Retrieve lexical and dense lists from one authorized generation. Merge by stable identity and reciprocal ranks, then rerank and diversify within hard filters. If one channel fails, label any permitted single-channel result degraded.
3. For a path, expand reviewed dependencies with bounded traversal. Example for a synthetic fixture where search returns React and the graph adds JavaScript and then functions as prerequisites. Show the supporting anchors and put functions first. Check cycles, missing evidence, alternative routes, distinct costs, already owned items and total effort. A traversal cutoff leaves feasibility unknown.
4. Recheck Nest facts and revision. Use an eligible generator only for permitted grounded explanation. Without one, expose independently verified results where possible. Withhold unsupported hops or infeasible claims. Show accessible comparisons and gaps. Nest persists a chosen plan or material revision only after learner acceptance. Prerequisites guide learning without changing eligibility to purchase.

Repeat on reviewed evidence with graph off, integrated Cypher and SQLite adjacency. Withdraw one source and compare surviving independent support. A visually plausible path alone cannot demonstrate GraphRAG.

## W3 Adaptive tutoring and progress

`FR-AT-002`, `FR-AT-005`, `FR-AT-006`, `FR-AT-008`, `FR-AT-011`, `FR-AT-019`, `FR-AT-025`, `FR-FE-014` · [ADR-005](adr/005-data-lifecycle.md), [ADR-013](adr/013-tutor-evidence.md)

1. In the player, Nest verifies learner, lesson, access and source use. The tutor uses W2 evidence and authorized results to suggest an explanation, prerequisite or practice item. Resolve timestamps and pages again on click. Abstain if the lesson cannot substantiate the claim.
2. Nest validates the candidate and preserves the original item and scoring basis. Keep solutions hidden until permitted. Record an owned submission once, including assistance, hints or skipped status. Disconnecting after submission must allow recovery.
3. Nest grades MCQs deterministically. Short and descriptive answers use accepted variants or reviewed rubric evidence with partial credit. AI can propose criterion evidence. Uncertain or interrupted grading stays pending for retry or review without updating mastery.
4. Retain corrections and reassessments separately. Distinguish independent evidence from assisted performance and activity. Show recency without automatic decay. Missing evidence remains unknown. Advice can change while the saved plan waits for acceptance. With memory off or AI unavailable, authorized progress and validated results remain available. Suppress protected historical payloads after access loss.

## W4 Ingestion, activation and revocation

`FR-KI-004`, `FR-KI-010`, `FR-KI-012`, `FR-KI-015`, `FR-KI-016`, `FR-KI-019`, `FR-AS-011` · [ADR-005](adr/005-data-lifecycle.md), [ADR-011](adr/011-knowledge-ingestion.md)

```mermaid
sequenceDiagram
    participant I as Instructor
    participant N as Nest content and rights
    participant J as AI jobs
    participant V as Designated reviewer
    I->>N: Submit controlled source and per-use permission
    N->>J: Admit current authorized version
    J->>J: Contain, extract, stage and validate
    J-->>N: Anchors, coverage and candidate evidence
    V->>N: Review activation, previews and prerequisites
    alt Current, complete and approved
        N-->>J: Authorize matching generation
    else Unsafe, stale or incomplete
        N-->>J: Withhold publication
    end
    I->>N: Withdraw rights
    N->>N: Deny affected uses and old links
    N->>J: Invalidate jobs and descendants
    J-->>N: Cleanup evidence and residuals
```

Reject unknown rights and unsafe input before processing. Preserve page and time offsets through cleaning, segmentation, transcription, embedding and indexing. MOD-11 proposes edges. MOD-02 publishes reviewed assertions. Failed, duplicate or cancelled stages cannot publish partial data. Recheck authorization at claim, restart, activation and use. An older version can serve only while still authorized and current.

Withdrawal during a rebuild defeats a late completion. Block dependent excerpts, graph paths, answers, cached citations, practice aids and playback before purge. Invalidate only affected support and rebuild from eligible versions. One student's lost grant changes that student's access without deleting shared evidence for other eligible users.

## W5 Checkout, recovery and refunds

`FR-TA-003`, `FR-TA-006`, `FR-TA-010`, `FR-TA-011`, `FR-TA-013`, `FR-TA-015`, `FR-TA-017`, `FR-TA-020`, `FR-TA-021`, `FR-TA-025`, `FR-FE-019` · [ADR-004](adr/004-business-authority.md), [ADR-016](adr/016-ai-security.md)

```mermaid
sequenceDiagram
    participant U as Student via React
    participant N as Nest commerce
    participant A as Assistant
    participant P as Razorpay test
    U->>N: Request selected courses
    N->>A: Resolve bounded intent
    A->>N: Request eligible proposal
    N-->>U: Verified lines, total and consequences
    U->>N: Direct decision on exact terms
    alt Rejected, stale or changed
        N-->>U: Stop or require new review
    else Approved and still eligible
        N->>N: Persist obligation and claim effect once
        N->>P: Initiate test order
        N-->>U: Authorized checkout handoff
        U->>P: Complete test checkout
        opt Signal arrives
            P-->>N: Untrusted outcome notification
        end
        N->>P: Independently reconcile payment
        P-->>N: Capture evidence or unknown
        N->>N: Verify each paid line and entitlement
        U->>N: Read status even if AI stopped
        N-->>U: Verified, partial or unresolved
    end
```

- **Before checkout** allow explicit reversible owned cart edits, clarify ambiguous removal and validate the full selection. Never silently drop an ineligible line. Nest uses published prices, currency and exact per-line amounts. Dynamic rules need independent approval and verification. Target initiation within 15 minutes of approval and checkout within 30 minutes of initiation, conditional on provider support. Reapprove material changes before initiation. Honor valid initiated terms.
- **After dispatch** stop reusing expired checkout access. Cancellation cannot establish reversal. Authenticate and correlate callbacks, webhooks and later reads. Verify actual capture and correspondence. Uncertain or late outcomes require reconciliation before another effect. Deduplicate repeated signals. Escalate distinct successful payments for the same obligation.
- **Fulfillment** verify all expected grants against paid allocations. Preserve concurrent cart additions and remove only purchased items. Record partial failure. Assisted repair requires affected-student confirmation after ownership, duplicate, access and refund checks, limited to an exact verified missing paid entitlement. No second charge. Escalate ambiguity. Compensation needs separate action-specific authority and policy.
- **Refund** support may explain policy. Nest validates the purchase policy version and affected student's explicit decision. For synthetic Razorpay test orders only, include exactly 168 elapsed hours from verified capture, regardless of consumption. Allow eligible lines or the whole order if all remaining paid lines qualify. Use actual paid minor units less successful and pending refunds, zero deduction. Serialize competing requests. Keep eligible access pending verification. On verified completion remove only the refunded grant, preserve independent grounds and apply W4 and W3 protections. Commercial policy remains open.

## W6 Support and escalation

`FR-CS-002`, `FR-CS-003`, `FR-CS-008`, `FR-CS-011`, `FR-CS-012`, `FR-CS-014`, `FR-FE-017` · [ADR-004](adr/004-business-authority.md), [ADR-007](adr/007-assistant-orchestration.md)

The support specialist distinguishes a reported symptom from verified evidence. Through Nest, inspect only permitted orders, access, playback or account facts and reviewed versioned policy. A missing course after payment enters W5 investigation. Support cannot grant access, issue money or declare resolution from a model response.

Escalate explicit requests, uncertain finances or access, and blocked or exhausted investigation. With request or consent, Nest creates a native case once with minimal evidence. If consent is absent, offer the handoff without silently sharing the conversation. Suspected compromise or serious financial discrepancy is critical, verified inaccessible purchase high, persistent playback issue medium and general question low. Show queued status without promising an SLA.

Students read their cases, add evidence and request closure or reopening. The assigned demo operator investigates, requests information, escalates and records evidence-backed resolution, closure or reopening. Conventional case access survives AI failure. Only a confirmed own display-name proposal is eligible for assisted profile editing after field verification. Route sensitive account changes to verified conventional flows or escalation.

## W7 Consent, retrieval and forgetting

`FR-MP-002`, `FR-MP-003`, `FR-MP-004`, `FR-MP-012`, `FR-MP-013`, `FR-AS-013`, `NFR-012` · [ADR-005](adr/005-data-lifecycle.md), [ADR-012](adr/012-personalization-memory.md)

1. Nest checks current opt-in, owner and purpose. Guests stay session-only. Admit a minimal self-owned goal, preference or labeled self-report only with clear intent. Ask about consequential ambiguity. Expire task constraints. Exclude secrets and restricted excerpts.
2. MOD-06 uses scoped local Mem0 operations, resolves corrections and conflicts, verifies actual save status and retrieves bounded relevant facts across eligible sessions. Recheck consent, exclusions, provenance and expiry before use, write and release. If unavailable, continue without personalization.
3. Disable stops persistent reads and writes while retaining items. Forget excludes selected facts immediately from recall, summaries, replay, queued writes and re-extraction. Clear applies removal across the chosen scope. Deleting a source removes solely derived items except independently and explicitly saved or confirmed facts.
4. If exclusion cannot be confirmed, withhold affected use and show pending status. Verify purge across history, indexes and backups separately. Restore under current exclusions. Preserve authorized academic and business records under their own policies.

## W8 Evaluation, traces and incidents

`FR-EO-001`, `FR-EO-004`, `FR-EO-014`, `FR-EO-017`, `FR-EO-020`, `FR-AS-021`, `FR-AS-022`, `NFR-019` · [ADR-015](adr/015-evaluation-observability.md), [ADR-016](adr/016-ai-security.md)

Freeze reviewed synthetic cases, expected outcomes, splits and component versions. Correlate safe browser, Nest, workflow, retrieval, tool, wait, resume and job observations. Nest persists mandatory business evidence independently. Export minimized redacted traces and scores only through qualified Langfuse. Compare actual trajectories and postconditions with deterministic checks, relevant real RAGAS metrics and calibrated human or judge review.

Record missing spans, unavailable judges, dropped exports and failed cases. Collector loss leaves integration evidence open. A critical disclosure or forbidden effect blocks acceptance. Contain the affected route, provider or generation, preserve minimal restricted evidence, reconcile effects and revoke compromised access. Require reviewed remediation and a sanitized regression case before re-enabling. See [independent gates](ai/EVALUATION_AND_OBSERVABILITY.md#independent-gates) and [integrated profiles](DEPLOYMENT_AND_RESOURCE_PROFILES.md).
