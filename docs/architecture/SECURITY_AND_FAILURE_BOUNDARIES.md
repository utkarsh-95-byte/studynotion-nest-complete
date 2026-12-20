# Security and failure boundaries

**Architecture requirements · Verification pending.** [Current source gaps](ARCHITECTURE_CONSISTENCY_REVIEW.md) include token expiry, object scope and payment binding. The controls below follow [ADR-003](adr/003-communication.md), [ADR-004](adr/004-business-authority.md), [ADR-005](adr/005-data-lifecycle.md), [ADR-014](adr/014-model-providers.md) and [ADR-016](adr/016-ai-security.md). Provider controls and recovery times are unproven. Use [W1–W8](END_TO_END_WORKFLOWS.md) for the initiating actors.

## Where authority changes hands

| Crossing | Required control | Negative evidence to collect |
| --- | --- | --- |
| Browser → Nest | Resolve authenticated identity, expiry, current account, role, assignment, resource relationships, field and purpose. Protect direct submissions against forgery and replay. Guests get public scope. Enforce equivalent decisions across REST, GraphQL, chat, history, stream, reconnect, files and caches. | Student B cannot resume A's thread, see its metadata or act on its card. Admin status alone grants no private chat access. An instructor cannot submit another publisher's content. |
| Nest ↔ FastAPI | Authenticate both workloads over protected channels. Bind short-lived delegation to audience, actor, task, purpose, resource and time. Recheck on every domain call and delayed resume. Keep reusable user credentials, payment secrets and business database access outside AI. | Missing service identity, stale scope, wrong audience or replay stops the call. An authenticated service cannot invent student consent. |
| Workflow → specialist → tool | Intersect current user rights, delegated scope, specialist allowlist, dependencies, permitted goal and budget. Validate destination, identifiers, relationships, units, ranges and required fields. Reject unknown operations and extra arguments. Fixed parameterized operations only. | A tutor cannot refund. A support handoff cannot expand access. Block arbitrary commands, URLs, model-written database queries and cyclic delegation. |
| Content → context | Contain parsers, limit expansion, isolate files and reject unknown rights. Treat OCR or transcript text, documents, graph edges, memory, feedback, tool results and other agents as untrusted data. Preserve provenance. Separate data from instructions. | A malicious lesson cannot approve a cart or change policy. No hidden titles, scores, counts or relationship leaks through filtering, summaries or diagnostics. |
| Context → processor | Authorize before search, before reranking and before model use. Check destination, current purpose, license, version, retention, deletion, quota and spend. Pin reviewed dependencies and artifacts. Disable implicit library telemetry and hosted defaults. | An unavailable local encoder cannot silently forward private text. A refusal cannot trigger provider shopping. Verify blocked egress with network-denied fixtures. |
| AI → Nest → React | Validate evidence and inspect each release. Recheck current rights and effect status. Allowlist complete components and safe destinations, sanitize text, withhold partial action cards and hidden reasoning. Provide keyboard and text alternatives. | Revoke while buffered, repeat after reconnect and try the previous link. No protected output or actionable stale control may escape. |

Apply `FR-AS-001` through `FR-AS-024` according to priority and conditions. Optional Lakera Guard requires separate qualification. Compare local detection only within resource limits. Force misses and benign false alarms. Mandatory enforcement remains independent of classification. Where required inspection is unavailable, block the operation. Only explicitly permitted low-risk functions may degrade.

## Approval and durable effects

Follow [P2-02 through P2-06 and P2-08](../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals), `FR-UA-009`, `FR-TA-018`, `FR-TA-019`, `FR-TA-022`, `NFR-010`.

- Nest checks eligibility **before** presenting a proposal. Human decisions go directly to Nest. Recheck the same actor, resource, action, approved terms, policy and validity at execution. Reject changes, expiry, replay or cancellation before initiation. A conversation, earlier approval or operator assignment cannot authorize another effect.
- Separate reversible cart intent, consented ticket creation and confirmed own display-name editing from financial actions. Purchase, assisted repair and refund each require their own applicable human decision. Never use generic approval for compensation, account security or access changes.
- Persist accepted terms and outstanding responsibility before external dispatch. Coordinate concurrent conventional and assisted attempts against the same obligation. A repeated request recovers existing status. A changed request cannot inherit approval. Repeated provider evidence cannot multiply effects. Distinct successful payments demand investigation.
- Verify signal authenticity **and** provider capture, order, amount, currency, owner and exact course allocations. Reconcile late events, stalled grants and pending refund amounts. Verify each grant and preserve concurrent cart additions. Never infer success from a signature, notification, model response or stream completion. [W5](END_TO_END_WORKFLOWS.md#w5-checkout-recovery-and-refunds) defines the synthetic pilot limits.
- Separate required durable audit from optional diagnostics. If mandatory recording fails, withhold new effects. If an effect might already exist, retain responsibility, surface uncertainty and reconcile independently of AI. Reconcile before rollback, retry or repair. Preserve existing obligations even across software or credential changes.

## Bounded execution

Provisional `NFR-003` through `NFR-007` limits from the [execution review](ai/AGENT_ORCHESTRATION_OPTIONS.md#execution-limits-and-failure-semantics) apply to the **whole run**, including nested calls, retries and parallel branches. They do not predict throughput.

| Target | Standard | Complex |
| --- | --- | --- |
| Active deadline | 30 s | 90 s |
| Steps / model attempts / tool attempts | 8 / 4 / 8 | 15 / 8 / 15 |
| Delegation depth / parallel work | 2 / 2 | 3 / 3 |
| Cumulative input / output tokens | 12k / 2k | 32k / 6k |

Allow one retry per safe operation and two total within these ceilings. Bound tools to 5 s and models to 30 s or remaining time if smaller. Respect backoff and provider guidance. Park human waits separately. Resume without resetting abuse limits. Bound slow consumers and cancel new dispatch within 2 s, targeting acknowledgement within 1 s p95. Track unresolved remote work. Apply separate durable job limits under `NFR-KI-007`.

Target five starts/minute and one active generation per student, two starts/minute per guest session, aggregate abuse limits, three active runs and five pending for at most five seconds. Return busy explicitly. Reserve policy, callback, recovery and conventional capacity. See [quota accounting](DEPLOYMENT_AND_RESOURCE_PROFILES.md#provider-admission).

## Failure decisions

| Lost dependency | Continue safely | Withhold or reconcile |
| --- | --- | --- |
| FastAPI, model or quota | Conventional catalogue, authorized playback, learning records, cases, checkout status and Nest recovery | AI-only generation and unconfirmed proposals. Reauthorize before bounded resume. |
| Current rights, consent or identity | Independent public navigation where permitted | Protected retrieval, output, playback and writes. Isolate optional memory if consent alone is uncertain. |
| Search channel, graph or evidence | Labeled eligible partial results and source navigation | Unsupported grounding, prerequisite closure or equivalent-quality claims. Never broaden scope. |
| AI storage or interrupted worker | Nest operations and previously verified outcomes | New durable admissions without persistence. Reclaim eligible jobs only after checking current versions and prior effects. |
| Payment provider | Existing independent access and visible pending status | Unverified grants, repeat charges, speculative reversal or removal of access on pending refund. |
| Trace collector or judge | Independently audited domain operations and deterministic checks | Integration pass claims. Count losses, bound buffers and keep secrets outside diagnostics. |

## Revocation, deletion and restore

Apply `FR-KI-019`, `FR-MP-012`, `FR-AT-019`, `NFR-012`, `NFR-021` and [ADR-008](adr/008-ai-state.md). The authority must deny affected new uses immediately even if invalidation messages or jobs are delayed. Previously delivered bytes cannot be recalled. Protected delivery stays blocked if an old link can authorize a new request on its own.

1. Distinguish source withdrawal, learner grant loss, chat deletion, memory disable, forgetting and account deletion. Respect independent grants and permitted retention. Propagate exclusions through derivatives, summaries, queues, traces, providers and backups. Persist minimal suppression evidence without forgotten content.
2. Measure eligible healthy active-copy cleanup within 24 hours and encrypted backup expiry within 30 days as provisional targets. Track exceptions, third-party deletion and unresolved copies explicitly. Real order, support and assessment retention needs approved purpose-specific rules.
3. Restore offline with reads and dispatch closed. Obtain current exclusions, consent, rights and outstanding obligations from reliable evidence newer than the snapshot. Reconcile provider state without resubmission. Reject obsolete jobs, rebuild eligible derivatives and test old links, two-user isolation and forgotten facts before reopening. If freshness cannot be established, keep affected functions closed.
4. On a critical violation, restrict the affected route, generation or provider, preserve minimal controlled evidence and reconcile effects. Verify remediation with regression cases before reopening. A single forbidden effect blocks acceptance regardless of aggregate quality. See [incident handling](END_TO_END_WORKFLOWS.md#w8-evaluation-traces-and-incidents).
