# Who can decide, write and disclose?

**Phase 3A · Accepted design responsibilities and trust boundaries.** Read with the [container view](HIGH_LEVEL_ARCHITECTURE.md#container-view), [vision ownership table](../PRODUCT_VISION.md#6-cross-module-dependencies-and-ownership) and [approved decisions](../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals). These are logical owners. Storage allocation, data structures and protocol details remain open.

## Ownership and trust diagram

```mermaid
flowchart LR
  U["Untrusted browser and user input"]
  subgraph Business["NestJS authority boundary"]
    Gate["Identity, policy and scoped operations"]
    Facts[("Business, access and learning records")]
    Audit[("Approval and financial evidence")]
    Gate -->|Validated effects| Facts
    Gate -->|Durable evidence| Audit
  end
  subgraph Assisted["Private AI boundary - no business DB access"]
    Runtime["Scoped assistant and jobs"]
    Sessions[("Conversation and task state")]
    Memory[("Optional personal memory")]
    Derived[("Versioned knowledge and citations")]
    Runtime --> Sessions
    Runtime -->|Current consent| Memory
    Runtime -->|Current rights| Derived
  end
  U <-->|Requests and explicit decisions| Gate
  Gate -->|Minimum authorized context| Runtime
  Runtime -->|Recheck scope or propose effect| Gate
  Gate <-->|Verify test evidence| Pay["External payment provider"]
  Runtime -.->|Approved data only| Providers["External processors"]
  Gate -.->|Sanitized signals| Obs["Restricted evaluation and telemetry"]
  Runtime -.->|Sanitized signals| Obs
```

Arrows to records identify control of writes. The assistant receives scoped projections through business operations. It has no business database credentials, unrestricted queries, provider payment secrets or ability to manufacture approvals. Telemetry is a separate access purpose. Shared infrastructure would still need independently enforceable credentials and scopes.

## Responsibilities by logical module

| Capability | Runs where | Responsibility and limit |
| --- | --- | --- |
| Presentation, MOD-09 | Existing React shell, incrementally typed | Workspace, global panel and player share one conversation. Render accessible, validated components, current state and confirmation controls. Treat local cart, route guards, cached role and model text as untrusted hints. |
| Business core | Nest modules | Identity, role and resource policy, courses, pricing, orders, cases, source rights, learner records and verified outcomes. Share deterministic operations across conventional and assisted entry points. |
| Assistant, MOD-01 | FastAPI | Own conversation, intent routing, clarification, bounded planning, coordination, cancellation, feedback and safe progress. Adjust plans to intermediate evidence and combine specialist results. Recheck task scope and permissions on each handoff. No standing permission for later actions. |
| Discovery, MOD-02 | FastAPI plus Nest saved-path operations | Hybrid sparse/dense retrieval, fusion, reranking, multi-hop graph evidence, comparisons, gaps and pathway suggestions. Verify current catalogue facts. Require reviewed prerequisites and learner acceptance of material saved revisions. Advice cannot block purchase. |
| Tutor, MOD-03 | FastAPI tutoring plus Nest learning operations | Ground answers in permitted lessons, identify sources and linked positions, explain uncertainty, generate practice and propose feedback. The learning domain validates attempts, scoring evidence and progress. |
| Support, MOD-04 | FastAPI investigator plus Nest case operations | Retrieve reviewed policy and authorized diagnostics, distinguish facts from hypotheses and preliminary eligibility, escalate or request case creation. Operator manages case outcomes. No parallel financial executor. |
| Transactions, MOD-05 | FastAPI specialist plus Nest commerce and recovery | Resolve references and plan within the action allowlist. Nest calculates, authorizes, verifies and records each effect. The provider supplies independent payment evidence. |
| Personalization, MOD-06 | FastAPI memory capability with Nest-controlled consent | Admit, recall, explain, correct and forget scoped facts. Keep lineage and expiry. Never confer authority, alter assessments or silently revise a saved plan. |
| Ingestion, MOD-11 | Nest source controls plus bounded FastAPI jobs | Check submission rights, isolate files, transcribe, parse, derive indexed evidence and track versions, provenance and failures. MOD-02 consumes graph evidence. Publication alone gives no AI rights. |
| Quality and security, MOD-07/08/10 | Across both applications and UI, with on-demand evaluation | Apply containment, redaction, workload bounds, trace correlation, regression and denial tests at the point of use. No separate security microservice or model-only gate. |

## Data and consistency

| Data class | Authoritative owner and allowed writes | Consistency and recovery expectation |
| --- | --- | --- |
| Identity, roles, consent, entitlements and rights | Nest domain policy. Only verified changes by authorized actors. | Current decision on each affected use. Recheck after delay or changed scope. Deny protected access if uncertain. |
| Courses, prices, cart, orders, refunds, access grants and audit | Nest business modules. Provider evidence independently verified. Redux can mirror authorized cart state. | Serialize competing effects on the same obligation. Keep durable accepted terms and per-line outcomes. Pending is visible until reconciled. |
| Support policy and cases | MOD-04 in Nest. Owner-reviewed policy versions, consented case records and assigned operator actions. | Retain case evidence independently of chat. Check ownership, assignment and policy version on reads and changes. |
| Learner records and saved paths | MOD-03 learning and MOD-02 saved paths in Nest. Students submit attempts and accept material revisions. | Preserve original versions, corrections and reassessments separately. Current permissions govern protected payloads. Rebuild advice from permitted evidence. |
| Conversation, generated responses and execution context | MOD-01 in AI application. Guest session only, scoped multi-turn history for authorized signed-in users. | Recover ordered status with duplicate suppression. Check ownership and protected references again on replay. Deleting a chat cannot erase an order or case. |
| Goals, preferences and labeled self-reports | MOD-06 holds permitted memory. Nest owns the consent decision. User controls admission, correction and forgetting. | Immediate logical exclusion on forget. Derived summaries and caches can lag physically only while inaccessible. Restore must honor exclusions. |
| Source originals, approved versions, visibility and review | Nest content domain with controlled delivery. Publisher permissions and designated review govern activation. | Separate course publication, processing rights, AI readiness, preview and paid visibility. Use current source state for every release. |
| Transcripts, segments, indexes, graph evidence, citations and generated learning aids | MOD-11 produces source derivatives. MOD-02 owns educational graph interpretation, MOD-03 its learning aids. | Rebuildable from permitted versions. Publish coherent generations only. Allow delayed indexing, never delayed access denial. Preserve lineage through graph edges and summaries. |
| Evaluation fixtures, results, traces and metrics | MOD-07 owns restricted, versioned evidence. Applications emit minimized signals. | Retain reproducible suite definitions and results. Operational telemetry may be delayed or dropped with counts. Nest financial audit must survive telemetry failure. |

A module owns the meaning of its records. For example, MOD-03 defines what an attempt means even though the proposed Nest learning module persists it and the AI tutor suggests feedback. This placement lets the student resume learning without persistent personalization or a live model.

## Authentication and execution boundaries

1. **Browser to Nest.** Verify identity, expiry and current status. Distinguish guest, student, instructor, designated reviewer and assigned operator. Public discovery and general help remain available across roles. Check object and field access on REST, GraphQL, stream, history, download and reconnect. Bind browser decisions to authenticated sessions and protect against forged or repeated submissions. An admin role confers no general conversation access.
2. **Nest to AI and back.** Authenticate each workload in both directions over protected channels. Use short-lived, audience- and purpose-limited delegated context tied to the verified actor and task. Keep service identity separate from the student. Reject expired, substituted, replayed or expanded authority. No forwarding reusable browser credentials to models. Revalidate on resumed jobs and every business operation.
3. **Assistant to specialist or tool.** Intersect actor permissions, agent capability, task, resource, current policy and required approval. Validate sender, destination and bounded arguments. Treat documents, prompts, model outputs, retrieved graph data and tool responses as untrusted. No arbitrary command, query, URL or dynamic tool execution. Cap steps, context, tokens, retries and elapsed time. A tutor cannot invoke refunds even for an eligible purchaser.
4. **Results to UI.** Filter and minimize at source, inspect output before release, allowlist components and destinations, sanitize text and provide an accessible fallback. Resolve consequential values and references from the owner. Reject stale, partial or invented action controls. Never stream hidden reasoning or raw private tool results.
5. **External processing.** Qualify the provider, dependencies, data terms, retention, deletion, usage rights, license and verifiable free limits first. Default to public or synthetic input. Private processing also needs explicit owner approval of purpose and class, source permissions and applicable user authority. Apply the same gate to embeddings, transcription, detectors, evaluation and trace export. Minimize and redact even locally. Deny unsafe egress. Preserve conventional operations on quota exhaustion.
6. **Containment.** Correlate denied attempts without sensitive payloads. Isolate suspicious sources, constrain affected tools and recheck outstanding approvals. Resolve [D-SECRET and D-AUTH](../audit/AUDIT_DECISIONS_AND_BLOCKERS.md) before dependent work, including owner verification and rotation of any active exposed key, authorized cleanup and sanitized diagnostics. No secret values belong in evidence.

## Human decisions and financial safety

The following design boundaries reflect P2-02–06 and P2-08 in the proposal. `FR-TA-003` distinguishes reversible cart intent from approval of a financial action.

| Request | Permitted authority and evidence |
| --- | --- |
| Investigate or change a cart | Use owned, minimal facts. Explicit intent permits authorized reversible cart edits. Clarify ambiguous destructive changes. Adding a course never approves checkout. |
| Change an account | Only a confirmed own display-name proposal after field verification and current Nest checks. Route identity, credentials, reset, deletion, security and access changes to conventional verified flows or escalation. |
| Open or resolve a case | Use consented native cases. Students add evidence and request closure or reopening. The assigned demo operator investigates, requests information, escalates, records evidence-backed resolution and closes or reopens. Escalate explicit requests, uncertainty or exhausted diagnosis. Apply P2-06 severity and report queued status without an SLA. |
| Start checkout | Validate the full selection, student, eligibility, duplicates, pending conflicts, currency, authoritative published prices, exact allocations and strict budget. Present exact terms from Nest and obtain explicit student confirmation directly. Recheck before initiation. Changed material terms need fresh approval. Honor valid initiated terms. |
| Receive a payment signal | Verify origin and correspondence to the owned order, amount, currency, lines and provider capture state. Correlate callbacks, webhooks and later checks. Suppress repeated effects, investigate distinct duplicate payments and record partial fulfillment accurately. Verify all expected grants before success. Remove only purchased cart items while preserving concurrent additions. |
| Repair enrollment | Reconcile first. Assisted repair requires affected-student confirmation and may add only an exact missing verified paid entitlement after ownership, access, duplicate and refund checks. Never charge again to repair. Escalate mismatch or ambiguity. |
| Refund | Only synthetic Razorpay test demonstration orders through 168 elapsed hours from verified capture, independent of consumption, under the policy accepted at purchase. Check each eligible line or all remaining paid lines for whole-order eligibility. Use actual paid minor units less successful and pending refunds with zero pilot deduction. Require explicit affected-student confirmation, current validation and verified provider capability. |
| Exception or compensation | Keep blocked without separate action-specific authorization and policy. Escalate uncertain outcomes. Commercial refund policy remains unresolved. Wallet and subscriptions stay conventional-only. |

All project financial operations use Razorpay **test mode only**. Bind approval to the exact actor, effect, resource, terms and applicable validity. A plan, chat assertion or model-generated card cannot substitute. Pilot targets of 15 minutes from approval to initiation and 30 minutes from initiation to checkout expiry depend on provider verification. Stop issuing or reusing expired checkout access. Reconcile late or uncertain outcomes before another effect or reversal claim. Keep repeat protection while unresolved. Core reconciliation is deterministic and independent of AI. Periodic reconciliation remains P1.

## When derived state goes stale

**Refund during tutoring.** While pending, retain existing eligible access. On verified completion remove the refunded basis and evaluate independent grants. If no valid basis remains, block further protected retrieval, active response release, replay, historical questions and solutions, citation resolution and playback requests including previously issued links. Recheck before releasing buffered content. Keep only authorized safe status, progress and score summaries subject to retention. Bytes already delivered cannot be recalled. A delivery provider unable to enforce new-request denial cannot serve that protected flow.

**Source change during ingestion.** Begin with one short clip and one document, synthetic or explicitly licensed and owner-authorized. Require instructor control and publisher opt-in by source and purpose, plus designated review for activation, previews and consequential prerequisites. Quarantine unsafe input. Checkpoint bounded work and check current version, rights and cancellation before activation. Keep an earlier generation only while valid. Suppress revoked chunks, graph evidence, captions, caches, citations and derived aids immediately, including after restart. Purge eligible copies asynchronously with evidence. A shared fact needs surviving independent provenance.

**Personalization off or forgotten.** Persistent reads and writes default off. Ordinary session context and authorized progress continue. Admit opted-in self-owned durable preferences, goals and labeled self-reports only with clear intent. Ask on consequential ambiguity, expire temporary constraints and exclude secrets and raw protected content. Disable preserves stored items without use. Forget excludes immediately from recall, summaries, replay and regeneration. Source deletion removes solely derived memories except independently and explicitly saved or confirmed ones. Domain retention is separate.

**Learning evidence changes.** Distinguish completion, self-report, assisted attempts and independent work. Grade MCQs deterministically and use accepted variants or reviewed rubrics with partial credit elsewhere. Uncertain grading goes to review or retry without a mastery update. Keep unknown evidence unknown, show recency without automatic decay and preserve original attempts on correction. Recompute suggestions without silently rewriting saved paths.

**Recovery from stale backup.** Isolate restored state. Apply current minimal deletion and revocation markers before serving, rebuild permitted derivatives, verify ownership and reconcile financial gaps with the provider without blind resubmission. Block affected reads if current policy or exclusions cannot be established. Demonstrate clean restore and provider deletion limits. Real order, case and assessment retention periods remain release gates under `NFR-021`.

## Evaluation is independent evidence

Keep minimal cross-service correlation, timings, versions, resource usage, refusal, retry and failure outcomes. Restrict access and bound buffering. Exclude raw prompts, secrets and private reasoning. Maintain durable business evidence separately from operational traces. Use reviewed synthetic data and reset disposable runs.

For P2-11, `FR-EO-017` and `NFR-013`–`NFR-014`, version one inventory with a 150-case planning view and independent suites of at least 100 semantic, 30 transaction and 40 adversarial cases. Preserve domain allocations, ≥20% held out and ≥10 cross-domain unanswerable cases. Use distinct IDs per suite, disclose overlap and deduplicate only the overall inventory. Freeze labels, membership and denominators before scoring. Report eligible, attempted, skipped and unavailable cases.

Report provisional Recall@5 and @10 each ≥0.80, relevant-memory precision ≥0.85 with empty results and coverage separate, fixed-denominator memory Precision@5 ≥0.60, grading MAE ≤0.10 and rubric agreement ≥90% independently. A single critical invariant failure blocks acceptance regardless of quality scores. Missing integration evidence stays open. No evaluation was run in 3A.
