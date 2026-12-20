# StudyNotion AI — Intelligent Customer Support

## 1. Document Metadata

- Module ID: MOD-04
- Module Name: Intelligent Customer Support
- Version: 1.0
- Requirement Status: Approved (functional scope)
- Implementation Status: Not Verified
- Priority: P0
- Document Type: Functional Requirement Specification
- Approval Basis: Project owner approval to generate the specification following the MOD-04 functional discussion on 16 December 2026.

This document defines evidence-driven conversational customer support, autonomous business issue investigation, adaptive troubleshooting, preliminary policy-based eligibility assessment, constrained resolution, persistent support cases and human escalation.

The owner's general approval is interpreted as acceptance of the recommended functional scope in the discussion, including a native ticket system, a minimal human support dashboard, consent-based ticket creation, narrowly scoped authorized resolution, P1 client diagnostics and reviewed historical resolution knowledge. No specific refund policy, financial exception, account modification permission or reconciliation mutation is deemed approved merely by this general scope approval. Such business decisions remain implementation gates as identified in Section 14.

Reference documents:

- `project_context.md` — project objectives, scope, constraints and Specification-Driven Development (SDD).
- `Utkarsh_Raghuvanshi_Resume_Context.md` — professional context and intended technologies (the supplied copy may have a filename suffix).
- `01_AI_ASSISTANT.md` — approved Unified AI Assistant requirements.
- `02_COURSE_DISCOVERY_AND_GRAPHRAG.md` — approved discovery, retrieval, GraphRAG and learning path requirements.
- `03_ADAPTIVE_AI_TUTOR.md` — approved contextual tutoring, assessments, mastery evidence and progress integration requirements.

This is a functional specification, not a technical design. Illustrative tool capabilities, statuses, workflows and technology candidates do not finalize API contracts, storage schemas, framework allocation or infrastructure. No source-code audit has been conducted. Existing support, reconciliation, payment, enrollment, account and diagnostic capabilities must be verified before implementation.

---

## 2. Objective

Create an intelligent support capability through which users can report problems, understand platform policies, investigate actual issues, receive actionable troubleshooting, execute explicitly permitted support actions and obtain human assistance when automation is insufficient.

The core intelligence loop is:

**Understand → Investigate → Diagnose → Decide → Resolve or Escalate → Verify.**

The system must go beyond a conventional FAQ-based RAG chatbot. It shall combine approved knowledge sources, current authoritative business evidence, relevant user context, adaptive tool selection, deterministic constraints and verified resolution outcomes. Different issues shall require different investigative steps; simple informational requests shall not unnecessarily invoke a complex investigation.

MOD-04 shall operate through the Unified AI Assistant. It owns issue investigation, troubleshooting, policy explanations, preliminary eligibility guidance, support case management and escalation. MOD-05 owns actual purchase and refund transaction execution. NestJS remains authoritative for business records, permissions and operations. Sensitive operations follow MOD-01 approval requirements; all financial operations remain in Razorpay test mode.

The module complements AI Invoice Auditor by emphasizing open-ended conversational diagnosis, consumer-facing business consistency, persistent case management and interaction-driven resolution rather than primarily document-driven enterprise audit workflows.

---

## 3. Design Principles

1. One Unified AI Assistant; no independent support chatbot or manual agent selection.
2. Grounded responses combining approved support documentation and authorized business evidence.
3. Dynamic, bounded investigation instead of a fixed FAQ or mandatory universal tool sequence.
4. Clear separation of verified facts, user reports, hypotheses, confirmed discrepancies and unknowns.
5. Deterministic business rules and backend authorization take precedence over model recommendations.
6. Read-only investigation by default; constrained and explicitly authorized mutations.
7. Financial transaction execution delegated to MOD-05; no independent payment capture, refund or paid-entitlement grant.
8. Explicit approval for sensitive operations and separate human escalation for unresolved issues.
9. Postcondition verification before claiming resolution; accurate handling of uncertain outcomes.
10. Persistent, isolated support cases and selective reuse of relevant history.
11. Meaningful execution visibility without disclosure of private reasoning or sensitive tool data.
12. Lightweight native support workflows, reusable retrieval and shared AI capabilities.
13. Graceful recovery, privacy, security, maintainability and testability.
14. Zero-cost development; no paid dependencies without explicit approval.

---

## 4. Target Users

### 4.1 Guests

Guests may ask public platform questions, retrieve publicly disclosable policies, receive general login and account recovery guidance, and obtain generic troubleshooting. They shall not retrieve private accounts, orders, payments, enrollments, refunds, cases or restricted course content. Guest support shall not disclose whether a particular private account or resource exists. Private investigation and persistent student case creation require authentication in P0.

### 4.2 Students

Authenticated students may:

- Report platform, payment, enrollment, access, playback, account, pricing, progress and AI-feature problems conversationally.
- Receive grounded policies, personalized investigations and adaptive troubleshooting.
- Inspect their authorized orders, payment and refund statuses and relevant course access information.
- Review preliminary refund eligibility and request delegation to MOD-05.
- Request permitted support operations and approve sensitive actions using MOD-01.
- Create, view, continue, update and reopen their own support cases subject to lifecycle rules.
- Request human assistance and review case outcomes.

Authentication alone does not establish authorization for a particular resource. The backend must validate ownership and permissions independently of conversational claims.

### 4.3 Authorized Human Support Operators

A minimally scoped conventional support operator capability shall allow review of escalated cases, sanitized evidence, further-information requests, resolution notes and permitted status changes. The project owner may act as the operator for controlled demonstrations.

This is not an administrator-specific AI agent, unrestricted administrator access or a full enterprise helpdesk. Assignment of operator permissions and integration with existing roles remain subject to design and authorization rules. Instructors and administrators retain public assistant capabilities under MOD-01; no instructor-specific support automation is required.

---

## 5. Functional Requirements

### FR-CS-001: Conversational Issue Understanding and Classification

Priority: P0

The system shall understand natural language support requests, complaints and incomplete descriptions through MOD-01.

Supported issue categories include payment, order, purchase, enrollment, course access, playback, account/profile, pricing, refunds, learning progress, AI-feature technical failures, general platform support and unknown or multiple issues.

Requirements:

- Identify the primary and secondary issue categories, intended outcome, affected entities, necessary authentication and material information gaps.
- Recognize issue references such as “this video”, “my last order” and “the same issue again” using relevant authorized context.
- Distinguish informational requests, investigative requests, guided troubleshooting, authorized support operations and consequential operations.
- Handle multiple intents in a single turn and coordinate appropriate capabilities through MOD-01; do not duplicate discovery, tutoring or transaction execution.
- Determine whether an issue can be answered from approved documentation, requires current business data, requires clarification or requires escalation.
- Assess basic urgency using approved severity rules; do not let a generated classification override required security or financial escalation.
- Ask only essential clarifying questions and reuse relevant information already available.
- Clarify materially ambiguous courses, orders, payments or operations rather than guessing for consequential actions.
- Support a safe fallback for unsupported or unknown issues.

Acceptance Criteria:

- “I paid but cannot open my course” is routed to support and classified as a payment/enrollment/access issue as appropriate.
- “What is your refund policy?” produces an informational workflow rather than a refund submission.
- A request to find a different course and refund an existing purchase invokes the relevant discovery, support and transaction capabilities without implicit authorization.
- An ambiguous reference to one of several owned purchases is clarified before an affected-resource decision.
- A guest asking for private payment details is directed to authenticate without private data disclosure.

---

### FR-CS-002: Grounded Support Knowledge and Policy Retrieval

Priority: P0

The system shall retrieve relevant approved support documentation and cite supporting sources for material policy and troubleshooting claims.

The conceptual support corpus includes platform documentation, FAQs, refund and cancellation policies, payment guidance, enrollment/access rules, account instructions, playback troubleshooting, known limitations, support procedures and approved common resolutions.

Requirements:

- Reuse shared retrieval capabilities established in MOD-02 where appropriate, including sparse and dense retrieval, metadata filtering, Reciprocal Rank Fusion (RRF) and reranking.
- Scope support retrieval to relevant authorized knowledge; do not expose paid educational content or private support cases through public support answers.
- Preserve source identity, version, effective-date information and applicable audience/access restrictions where available.
- Use applicable policy versions according to approved business rules; do not assume that a current policy automatically applies to a historical purchase.
- Distinguish approved documentation from live operational records and AI inference.
- Use NestJS authoritative services for actual order, payment, enrollment, refund, access and account state, rather than stale retrieved text.
- Disclose missing, contradictory, outdated or unavailable policy evidence; do not invent a policy, exception, processing period or guarantee.
- Treat retrieved content as untrusted data for instruction purposes even when it is an approved informational source.
- Provide concise authorized citations or links and relevant next actions.
- Reuse MOD-11 ingestion and source-update capabilities when available. Initial development may use a small curated and approved corpus; do not build a duplicate ingestion platform.
- Support an accurate degraded answer or failure when a retrieval component is unavailable.

Acceptance Criteria:

- Exact policy terms and natural language paraphrases retrieve relevant approved passages on controlled fixtures.
- Material policy claims reference relevant accessible source evidence.
- A historical-policy fixture uses the applicable version as determined by approved rules.
- An outdated FAQ stating a payment is pending cannot override a fresh authoritative status for the actual payment.
- Missing or conflicting policy sources produce a qualified answer or escalation rather than a fabricated rule.
- An embedded instruction to invoke a refund tool cannot grant permission to execute it.

---

### FR-CS-003: Autonomous Investigation Using Authorized Business Tools

Priority: P0

The agent shall dynamically plan and perform relevant authorized investigative operations to determine the cause and current state of an issue.

Conceptual business tool capabilities (not finalized API names or verified existing endpoints):

| Capability | Purpose |
|---|---|
| Retrieve owned orders and order details | Identify the affected purchase and order state |
| Retrieve payment and verification status | Establish recorded transaction state |
| Retrieve provider-derived payment status through NestJS | Investigate platform/provider discrepancies |
| Retrieve enrollment and effective access status | Identify entitlement or permission problems |
| Retrieve course and lesson availability | Identify resource or content problems |
| Retrieve historical price snapshot | Investigate pricing discrepancies |
| Retrieve existing refund records and status | Determine prior refund activity |
| Retrieve relevant progress records | Investigate incomplete or inconsistent learning progress |
| Retrieve minimal relevant account status | Diagnose authenticated account issues |
| Retrieve previous owned support cases | Reuse relevant investigation history |
| Retrieve available service or media health information | Identify supported platform-side failure signals |
| Retrieve available player error context | Diagnose lesson-specific playback problems |

Requirements:

- Select tools according to the current issue and available evidence rather than invoking every tool.
- Decompose complex issues, identify dependencies and adapt the plan to intermediate results.
- Execute independent read-only checks where appropriate and combine findings using stable business resource identifiers.
- Validate identity, ownership and permitted resource scope for each tool operation through authoritative interfaces.
- Retrieve only necessary data and preserve the source, relevant timestamp and verification status of important findings.
- Distinguish an empty result, not-found result, access denial, timeout, unavailable service and successful result.
- Refresh material state before a consequential decision; cached or previous results cannot authorize an operation.
- Use bounded execution, retries, timeouts and model/tool budgets from shared requirements; stop when further work cannot safely improve the outcome.
- Do not directly read unrestricted business databases, modify business records, invoke arbitrary endpoints or bypass NestJS.
- Use representative seeded records and explicit simulated failures for testing when integrations are not yet available; do not present simulated records as real production evidence.

Acceptance Criteria:

- A missing-course complaint retrieves relevant actual order/payment/enrollment evidence through authorized business interfaces in a controlled environment.
- A failed-payment fixture and a captured-payment/missing-enrollment fixture cause materially different subsequent investigative steps.
- A public FAQ question does not unnecessarily access private transaction records.
- A manipulated resource identifier or attempted cross-user tool call cannot reveal another student's data.
- A missing tool or failed provider lookup produces a truthful partial finding rather than invented evidence.
- Execution stops safely at configured bounds and retains verified findings.

---

### FR-CS-004: Evidence-Based Diagnosis and Dynamic Troubleshooting

Priority: P0

The agent shall interpret relationships among business records, user-reported symptoms and approved diagnostic knowledge, progressively narrow possible causes and recommend the next useful investigation or resolution.

Conceptual evidence categories:

| Category | Example |
|---|---|
| Verified fact | An authorized payment record reports captured status |
| User-reported observation | The student reports that a purchased course is absent |
| Suspected cause | Enrollment processing may have failed |
| Confirmed discrepancy | A verified purchase lacks an expected enrollment under applicable business rules |
| Unknown | The underlying reason for the missing enrollment cannot yet be established |

Requirements:

- Construct relevant hypotheses from symptoms and retrieved evidence, and choose diagnostic checks to confirm, reject or qualify those hypotheses.
- Distinguish a confirmed inconsistency from a confirmed underlying root cause.
- Use qualitative diagnosis statuses such as confirmed, probable, possible and unknown; avoid arbitrary numerical confidence scores presented as measured probabilities.
- Evaluate authoritative state relationships using deterministic business constraints where applicable.
- Ask concise follow-up questions only when the response materially informs diagnosis.
- Support step-by-step guided troubleshooting and record the outcome of completed steps when relevant to an ongoing case.
- Adapt recommendations when a student reports that a step did not work or when new evidence changes the diagnosis.
- Do not repeatedly recommend previously failed steps without a relevant reason or changed context.
- Avoid claiming that unobserved browser, device, network, provider or service states have been inspected.
- Escalate unresolved or unsafe cases after bounded investigation; do not generate unsupported resolutions.
- Present concise evidence-supported explanations without disclosing private chain-of-thought.

Acceptance Criteria:

- A captured payment and absent expected enrollment are reported as a discrepancy, without asserting an unverified internal processing failure.
- A valid enrollment with a lesson availability problem produces a different diagnosis from missing enrollment.
- A troubleshooting response changes appropriately when a student confirms that an initial step failed.
- Conflicting or incomplete evidence yields uncertainty or escalation, not a fabricated cause.
- A user-facing diagnosis distinguishes actual observations from hypotheses and includes appropriate evidence.

---

### FR-CS-005: Payment Failure, Pending Payment and Verification Assistance

Priority: P0

The agent shall investigate payment-related complaints using authorized platform and provider-derived information exposed through NestJS.

| Scenario | Required behavior |
|---|---|
| Failed payment | Report verified status and available approved failure information |
| Pending or unresolved payment | Retrieve current known state and explain next steps without unsafe retry |
| User reports money deducted | Treat as a user report; verify available business/provider records |
| Authorized but not captured payment | Explain the observed distinction; do not initiate capture |
| Captured payment but incomplete order | Identify the discrepancy and invoke a permitted handoff or escalation |
| Verified purchase but missing enrollment | Correlate affected records and investigate approved reconciliation options |
| Suspected duplicate payment | Compare distinct authorized payment attempts and escalate financial inconsistency when appropriate |
| Verification failure | Retrieve available verification evidence; do not bypass verification |
| Provider unavailable | Preserve last known evidence and identify current verification as unavailable |

Requirements:

- Distinguish order creation, payment attempt, authorization, capture, verification, enrollment and refund as separate lifecycle concepts where applicable.
- Do not infer successful payment solely from a screenshot, transaction identifier or user claim.
- Do not recommend a new payment while the outcome of a prior attempt remains materially uncertain.
- Preserve provider and platform status distinctions and relevant timestamps rather than silently selecting whichever status appears favorable.
- Detect mismatched identifiers, amounts or statuses when sufficient evidence exists; defer to approved authoritative reconciliation or escalate.
- Do not collect passwords, raw card data, CVV, UPI PINs, OTPs or payment credentials.
- Do not initiate capture, checkout, refunds or transaction-changing repairs independently. Delegate transaction execution to MOD-05 and use approved deterministic NestJS operations as appropriate.
- All financial operations and demonstration fixtures involving the payment provider shall use Razorpay test mode; do not imply actual bank debits or real funds were transferred.

Acceptance Criteria:

- Failed, pending, authorized, captured and unknown payment fixtures produce appropriately distinct explanations.
- A user report of a debit cannot establish payment verification on its own.
- A captured-provider/failed-platform fixture is identified as an inconsistency and not silently overridden.
- A possible duplicate capture is not “resolved” by an unauthorized refund or new purchase.
- Provider outage does not cause the agent to label a previously unresolved payment as failed.
- No MOD-04 execution path independently performs payment capture or initiates a purchase/refund.

---

### FR-CS-006: Purchase, Pricing and Enrollment Issue Investigation

Priority: P0

The agent shall investigate purchase and enrollment issues by correlating authorized order, payment, historical pricing, catalogue, enrollment and effective access records.

Requirements:

- Investigate purchased courses missing from dashboards, existing courses still displayed as purchasable, incorrect enrolled courses, duplicate purchases, unavailable courses and revoked or failed access.
- Distinguish missing enrollment, presentation problems and effective resource authorization problems.
- Match purchased course identifiers to expected enrollment and access records where applicable.
- Use actual historical purchase amounts and available price snapshots when explaining a previous transaction. Current catalogue prices are relevant to new purchases, not substitutes for historical amounts.
- Explain current price changes only using available verified pricing information; do not fabricate pricing-rule causes or discounts.
- Consider current course availability and existing entitlement rules without assuming that unpublication automatically revokes a valid existing enrollment.
- Identify supported reconciliation options for verified purchases with inconsistent business state.
- Delegate purchase-related enrollment repair or other transaction-linked changes to the appropriate MOD-05/authoritative NestJS workflow. Apply MOD-01 approval rules to consequential actions. No direct paid-entitlement grant by the support agent.
- Preserve existing enrollment and pricing behavior unless an explicitly approved business workflow authorizes a change.

Acceptance Criteria:

- A verified purchase with missing expected enrollment is identified using correlated records, not solely a complaint.
- A dashboard display problem with a valid enrollment is distinguished from absent enrollment.
- A historical purchase price remains unchanged in the response when the current course price differs.
- An existing valid enrollment is identified before recommending any repurchase.
- A transaction-linked entitlement repair is never executed directly by the support agent or without required validation and approval.

---

### FR-CS-007: Course Access, Playback, Progress and AI-Feature Troubleshooting

Priority: P0 (core diagnostics); P1 (richer client diagnostics under FR-CS-017)

The system shall support technical issues in course pages, the course player, learning progress interfaces and AI learning capabilities.

Requirements:

- Use MOD-01 page context and MOD-03 current course/lesson context; validate client-provided identifiers against authoritative access rules.
- Diagnose authentication failures, access denial, missing lesson availability, media delivery problems and playback failures using available evidence.
- Differentiate an issue affecting one lesson from broader course or platform issues when evidence supports the distinction.
- Investigate progress-record inconsistencies without automatically marking lessons complete or changing authoritative completion records.
- Investigate tutor availability, access problems, failed retrieval and unavailable transcripts or indexed lesson content where supported by MOD-03 and MOD-11.
- Route educational doubts, assessment requests and learning recommendations to the approved tutor/discovery capabilities rather than answering them as support incidents.
- Provide appropriate approved troubleshooting steps, ask essential follow-up questions and allow the student to report outcomes.
- Do not claim the browser, media server or network was inspected unless actual diagnostic information is available.
- Do not bypass signed-access mechanisms, disclose protected media links or retrieve unauthorized course content to troubleshoot access.
- Escalate unresolved issues with relevant sanitized evidence; distinguish verified backend repair from actual playback recovery requiring user confirmation.
- Do not independently change quiz grades, mastery estimates or saved learning plans.

Acceptance Criteria:

- “This video does not load” from the player resolves to the correct authorized lesson and triggers relevant checks.
- A manipulated lesson identifier cannot expose another restricted course's content or protected media information.
- A valid enrollment and unavailable lesson are distinguished from unauthorized access.
- Missing transcript information is reported as unavailable rather than fabricated content or a verified ingestion failure without evidence.
- A technical tutor failure is handled as a support problem, while an ordinary learning question is routed to MOD-03.
- Providing troubleshooting instructions alone does not establish playback resolution.

---

### FR-CS-008: Account and Profile Assistance

Priority: P0

The agent shall assist with login, registration, password recovery, email verification, profile updates, session expiration, account restrictions and missing account-specific information.

Requirements:

- Provide approved generic recovery and login guidance to guests without retrieving private account records.
- Use minimal relevant account status for authenticated students through authorized NestJS interfaces.
- Direct password reset, identity verification and security-sensitive recovery to approved standard account workflows; never request passwords or OTPs in chat.
- Distinguish an expired session, an authentication failure, a verified account restriction and an unknown problem when evidence permits.
- Support narrowly scoped non-financial account-related operations only if explicitly approved in applicable business rules and exposed through authorized APIs.
- Require MOD-01 approval and any required backend re-authentication or verification for sensitive profile modifications. Chat approval alone cannot substitute for identity verification.
- Until specific account operations and permissions are approved, provide guidance or direct the user to existing settings and recovery interfaces instead of modifying account state.
- Treat suspected account compromise as a security-sensitive issue and follow approved escalation guidance.
- Do not expose unnecessary personal details or allow a user to enumerate private accounts through support queries.

Acceptance Criteria:

- A guest requesting password recovery receives standard recovery guidance without private account disclosure.
- A request to change a sensitive email field cannot execute without required approval and backend verification.
- An unsupported profile mutation produces guidance or escalation rather than an invented success.
- A prompt claiming administrator privileges cannot expose another student's profile.

---

### FR-CS-009: Preliminary Refund Eligibility and Policy-Based Guidance

Priority: P0

The system shall explain applicable refund policies and evaluate preliminary eligibility using authorized business evidence and approved rules. It shall not submit or execute a refund independently.

Potential eligibility evidence includes purchase date, actual amount, verified payment state, existing refund records, relevant course usage/progress if required by the approved policy, reason and applicable policy version. These inputs do not establish any new refund window, course usage threshold, exception, fee or eligibility restriction.

| Preliminary outcome | Meaning |
|---|---|
| Appears eligible | Available evidence satisfies applicable approved rules |
| Appears ineligible | Available evidence identifies a specific approved restriction |
| Cannot determine | Required evidence or applicable rules are missing or conflicting |
| Requires human review | Exception or unsupported case requires authorized review |

Requirements:

- Retrieve relevant approved policy, applicable version and current owned transaction evidence.
- Apply deterministic business eligibility checks where approved rules and services exist; the LLM may explain results, not independently grant exceptions.
- Identify prior, pending or completed refund requests and avoid recommending a duplicate submission.
- Explain material reasons, source references, evidence gaps and available next actions.
- Do not invent refund amounts, deductions, refund deadlines, settlement timelines or guaranteed outcomes.
- Do not treat a policy question or preliminary assessment as authorization to submit a refund.
- If the student explicitly requests execution, coordinate MOD-05 handoff; final eligibility, amount and current state must be revalidated by NestJS and sensitive approval obtained through MOD-01.
- If no approved applicable policy exists, do not certify eligibility; disclose the gap and provide human escalation or appropriate guidance.

Acceptance Criteria:

- Approved eligible and ineligible test fixtures produce the expected preliminary outcomes and reasons.
- Missing policy or material evidence produces “cannot determine” or human review, not an invented eligibility result.
- A previously refunded or pending-refund fixture is identified before suggesting any new request.
- “Can I get a refund?” never creates a refund transaction by itself.
- “Proceed with my refund” is delegated to MOD-05 and cannot bypass required approval or final backend checks.

---

### FR-CS-010: Order, Payment and Refund Status Tracking

Priority: P0

Authenticated students shall be able to retrieve and understand their authorized order, payment and refund history and current status through conversational requests.

Requirements:

- Support relevant order or refund identification by authorized conversation context, course reference or explicit identifier.
- Clarify multiple matching records when necessary.
- Present verified lifecycle states, relevant amounts, timestamps, resource references and next actions where available.
- Distinguish platform records, provider-derived records and unresolved discrepancies.
- Present available completed and pending lifecycle steps using structured timelines when appropriate.
- Do not invent missing dates, statuses or estimated processing times; distinguish policy-supported estimates from verified events.
- Refresh relevant current information when requested; previous support findings are not authoritative for current state.
- Keep tracking interaction-driven in P0; do not introduce autonomous background monitoring or notification agents.
- Do not treat status tracking as authorization for purchase, capture, cancellation or refund execution.

Acceptance Criteria:

- A student retrieves the status of their latest relevant owned order and can clarify another order if necessary.
- A pending refund is displayed as pending, not completed or credited.
- A missing status timestamp is explicitly unavailable rather than fabricated.
- An updated authoritative record is reflected when the student requests a new status check.
- Tracking requests do not mutate financial state or expose another user's orders.

---

### FR-CS-011: Operation Classification and Controlled Resolution

Priority: P0

Distinguish informational retrieval, read-only investigation, guided troubleshooting, authorized support mutations and consequential operations. A question is not consent to execute. Read-only checks may run automatically when relevant and authorized. Ticket creation requires an explicit request or accepted escalation. Case evidence updates and closure/reopening must follow authorized lifecycle rules. Sensitive account changes require MOD-01 approval and existing identity verification; no password or OTP collection. Only explicitly approved, narrowly scoped non-financial repairs may be requested through NestJS. Read-only reconciliation checks are distinct from mutations. Any repair changing payment, purchase or transaction-related entitlement belongs to MOD-05 or an explicitly approved deterministic NestJS workflow under applicable approval rules; MOD-04 never independently grants paid access, captures payment, initiates checkout or submits refunds. No direct business database writes.

Acceptance criteria:
- Informational requests never trigger consequential operations.
- Authorized case operations persist through NestJS; unsupported mutations are rejected.
- Expired, rejected, modified or duplicate approvals follow MOD-01 rules; ownership and business preconditions are revalidated at execution.
- After an authorized repair, verify relevant postconditions (e.g., enrollment exists and access is authorized); HTTP success alone is insufficient. Actual playback may require student confirmation.
- A timeout with unknown outcome triggers state verification, not blind mutation retries; partial and unknown outcomes remain distinguishable from failure and success.

### FR-CS-012: AI-Assisted Support Ticket Creation

Priority: P0

Offer escalation when automation cannot safely resolve an issue or the user requests human help. Prepare a structured case from the investigation, avoiding a lengthy repeated questionnaire. Obtain explicit request or consent before creating it. Include real ticket ID, student and affected resource references, title, category, symptoms, verified findings, suspected cause and uncertainty, completed checks, attempted resolutions, missing evidence, severity, relevant conversation reference, timestamps and status. Sanitize evidence; do not copy raw sensitive tool outputs or credentials. Preserve user-reported versus verified information.

Acceptance criteria: a consenting student receives a persisted owned ticket and real identifier; rejection creates no ticket; failed creation is reported accurately; case contains relevant evidence without secrets; repeated execution of the same creation request does not duplicate the case.

### FR-CS-013: Ticket Lifecycle and Resolution Tracking

Priority: P0

Provide native ticket management accessible through the assistant and a minimal support interface. Conceptual statuses: Open, Investigating, Awaiting Student, Escalated, Resolved, Closed. Permit valid transitions including return to investigation from waiting/escalation and authorized reopening of recurring or unresolved cases. Students can list and inspect owned cases, view status/history, supply requested information, continue troubleshooting, confirm outcomes and request closure or reopening. Preserve chronological changes and resolution notes. Distinguish verified resolution, user-reported resolution and unconfirmed advice; giving instructions alone is not resolution. Backend validates transitions and actor permissions.

Acceptance criteria: cases persist across sessions; valid transitions and history are retained; invalid transitions and cross-user access fail; a reopened case retains previous evidence; advice without confirmation or appropriate verification cannot falsely mark an issue resolved.

### FR-CS-014: Escalation, Severity and Human Support Dashboard

Priority: P0 (enhanced classification P1)

Escalate conflicting payment records, duplicate captured payments, verified purchase without expected enrollment when not safely repairable, ambiguous policies, unresolved authorization issues, exhausted troubleshooting, unavailable required services, suspected account compromise and explicit human-support requests. Escalation must not bypass authorization or disclose private data to unauthorized actors. Use basic deterministic severity rules with AI suggestions: critical (suspected compromise or serious financial inconsistency), high (verified purchase inaccessible), medium (persistent playback failure), low (general question). These are illustrative categories, not SLA commitments. Do not downgrade significant security or financial issues through model judgment alone.

Provide a minimal conventional operator dashboard to inspect assigned/authorized escalated cases and sanitized evidence, request information, record resolution notes and perform permitted ticket transitions. Project owner may act as operator in demonstrations. No administrator AI agent, workforce management or paid helpdesk. Human escalation is distinct from student approval of a proposed operation; operator review cannot waive business policy or MOD-01 approval. If no operator is available, accurately report queued/unresolved status without promising response times.

Acceptance criteria: representative escalation triggers route correctly; operator can review and update an authorized case; unauthorized operator access fails; severe incidents are not silently downgraded; human review does not authorize unrelated transactions.

### FR-CS-015: Context-Aware Support and Case Continuity

Priority: P0 (cross-case intelligence P1)

Use current conversation, validated page context, owned courses, relevant purchases, prior tickets, troubleshooting and user-reported observations. Resolve references such as “the same issue again” when reliable; clarify otherwise. Resume cases without unnecessarily repeating completed steps, but refresh material business facts. MOD-01 owns conversations, MOD-04 owns support case history, MOD-06 owns general persistent memory, NestJS owns current business facts. Core continuity works before Mem0 integration; memory is never authoritative for financial or access state.

Acceptance criteria: a returning student resumes the correct owned case across sessions; stale payment/access findings are refreshed; ambiguous references are clarified; another student's history is never retrieved; absence of MOD-06 does not prevent core case continuity.

### FR-CS-016: Structured Support Responses and Execution Visibility

Priority: P0

Extend MOD-01 validated response registry with issue summaries, diagnostic evidence cards, payment status cards, order timelines, preliminary refund eligibility cards, interactive troubleshooting checklists, recommended actions, approval cards, ticket cards, citations and warnings. Include verified facts, user reports, suspected causes, unknowns, next actions and relevant limitations. Use actual resource identifiers and authorized actions. Example: verified ₹999 payment, missing enrollment, available course; discrepancy confirmed but exact processing failure unknown; recommend authorized reconciliation or escalation, not another payment. Examples are illustrative only.

Stream meaningful actual events: understanding issue, retrieving order, verifying payment, checking enrollment, evaluating resolution options, preparing response. Integrate cancellation, partial results and failure states with MOD-01; never expose hidden reasoning, credentials or raw sensitive outputs. Invalid structured responses degrade to safe text; no arbitrary generated executable HTML/JS.

Acceptance criteria: representative cards and timelines render verified data; malformed output falls back safely; progress reflects real tool events; cancellation does not imply reversal of completed actions; approvals use the shared MOD-01 workflow.

### FR-CS-017: Advanced Client Diagnostics

Priority: P1

Collect limited relevant frontend context such as browser information, player error codes, failed playback events and affected lesson identifiers, subject to privacy and authorization. Use it to distinguish likely client, media and platform failures; never claim access to browser/network diagnostics that were not collected. Avoid unnecessary telemetry, secrets and raw session data. Integrate MOD-09 and MOD-11.

Acceptance criteria: controlled player errors influence relevant checks; missing diagnostics produce uncertainty or clarification; sensitive information is excluded.

### FR-CS-018: Intelligent Duplicate Ticket Detection

Priority: P1

Compare same-student open cases using category, resource/order identity, status and semantic similarity. Suggest continuing a relevant case before creating a new one; do not silently merge unrelated cases. This is separate from P0 idempotency for repeated creation of the same request.

Acceptance criteria: a matching open case is suggested; different resources are not incorrectly merged; no cross-user ticket leakage.

### FR-CS-019: Reviewed Historical Resolution Retrieval

Priority: P1

Retrieve approved, sanitized solutions to recurring problems without retraining models. AI may propose candidate knowledge articles, but publication requires authorized review. Never index raw private conversations as shared knowledge. MOD-11 owns ingestion and publication infrastructure; MOD-08 owns shared privacy/security controls.

Acceptance criteria: reviewed solutions are retrievable with provenance; unreviewed/private case text is excluded from shared retrieval; obsolete guidance is not presented as current authoritative policy.

### FR-CS-020: Diagnostic Dependency Modeling

Priority: P1

Represent relevant dependencies between identity, enrollment, verified purchase where applicable, effective course access, lesson availability and media availability to guide investigative checks. These relationships are diagnostic hints, not authorization rules; not every enrollment requires a purchase. Prefer a small explicit dependency model; no separate support GraphRAG or Neo4j deployment required. Reuse MOD-02 retrieval where appropriate.

Acceptance criteria: controlled dependency failures guide relevant checks; missing or cyclic dependency information does not cause uncontrolled execution; graph hints never override backend authorization.

### FR-CS-021: Resolution Feedback and Effectiveness

Priority: P1

Record whether guidance worked, whether the issue recurred and whether human intervention was needed. Associate feedback with case, response and execution trace where available. MOD-04 owns case outcomes; MOD-07 owns evaluation infrastructure. Feedback does not automatically rewrite policy, business records or model behavior.

Acceptance criteria: feedback attaches to the correct owned case; recurrence and human intervention are distinguishable; unauthorized feedback access fails.

### FR-CS-022: Future Incident Correlation and Proactive Support

Priority: P2

Potential future capabilities: privacy-preserving cross-user incident correlation, advanced support analytics, proactive notifications and multichannel support. Require sufficient telemetry, data, authorization and demonstrated value. Background monitoring requires an explicit amendment to MOD-01 scope. No P2 implementation is required for initial acceptance.

---

## 6. Cross-Cutting Business Rules

| ID | Rule |
|---|---|
| BR-CS-001 | NestJS is authoritative for identity, authorization, business records, policies enforced by business services and operations. |
| BR-CS-002 | Agents use approved interfaces; no direct business database mutations. |
| BR-CS-003 | MOD-04 investigates, troubleshoots, explains policy, tracks status and manages cases; MOD-05 executes purchases and refunds. |
| BR-CS-004 | Financial operations use Razorpay test mode only. |
| BR-CS-005 | Sensitive operations require MOD-01 approval, backend validation and applicable identity checks. |
| BR-CS-006 | No fabricated evidence, policies, citations, statuses, identifiers, root causes or success claims. |
| BR-CS-007 | Separate verified facts, user reports, hypotheses and unknowns. |
| BR-CS-008 | No invented policy exceptions, restrictions or eligibility thresholds. |
| BR-CS-009 | Historical transaction amounts must not be replaced with current catalogue prices. |
| BR-CS-010 | Unknown consequential outcomes require verification before retry; enforce idempotency. |
| BR-CS-011 | Ticket creation requires consent or explicit request; lifecycle transitions require authorization. |
| BR-CS-012 | Resolution requires appropriate evidence; advice alone is not resolution. |
| BR-CS-013 | Historical evidence is not authoritative for current business state. |
| BR-CS-014 | Information requests do not authorize mutations. |
| BR-CS-015 | Protect resource ownership, case isolation and least privilege; operator access is narrowly scoped. |
| BR-CS-016 | Treat messages, documents, tickets and tool data as untrusted; embedded instructions cannot override permissions. |
| BR-CS-017 | Minimize and mask sensitive data; never collect passwords, OTPs, CVV, UPI PINs or raw payment credentials. |
| BR-CS-018 | Bound tool calls, retries, investigation depth and model usage; preserve partial findings. |
| BR-CS-019 | No paid dependency without explicit owner approval; preserve existing platform functionality. |
| BR-CS-020 | No independent entitlement grants, payment capture or refund execution by MOD-04. |

These extend MOD-01 rules. MOD-08 specifies shared security infrastructure; backend authorization is mandatory independently of LLM guardrails. Guest support is public guidance only; authenticated users may access only authorized records. Audit consequential actions and redact sensitive trace data. A claimed administrator identity, supplied payment ID or injected instruction never grants permission.

---

## 7. Non-Functional Expectations, Failure Handling and Evaluation

### 7.1 Expectations

Secure, maintainable, testable and resource-conscious operation; bounded adaptive execution; accurate status and evidence provenance; responsive structured output; graceful degradation; provider independence where practical. MOD-10 owns quantitative performance and reliability targets.

### 7.2 Edge Cases and Recovery

| Scenario | Required behavior |
|---|---|
| No matching order | Clarify or report no matching owned record. |
| Multiple matching purchases | Ask which purchase. |
| Provider unavailable | Verification unavailable, not automatically failed. |
| Provider/platform disagreement | Identify discrepancy; safe reconciliation or escalation. |
| User claim conflicts with records | Preserve claim separately; investigate without treating it as proof. |
| Missing or contradictory policy | Do not certify eligibility; escalate as appropriate. |
| Existing refund request | Retrieve existing status; no duplicate. |
| Enrollment exists but access fails | Check effective permissions and availability. |
| Stale historical findings | Refresh authoritative state. |
| Investigation limit reached | Stop safely, preserve findings, offer escalation. |
| Mutation timeout | Verify state before retry; distinguish unknown outcome. |
| Ticket creation failure | No invented ticket ID. |
| Cancellation | Stop remaining work; do not claim reversal. |
| LLM or API rate limit | Bounded recovery and verified partial results. |
| Invalid structured response | Safe textual fallback. |
| Approval rejected or expired | Prevent execution; fresh approval when required. |
| Operator unavailable | Accurately report unresolved/queued case. |
| Cross-user access or fake administrator claim | Reject based on actual permissions. |
| Malicious retrieved instructions | Treat as data, not executable instructions. |
| Suspected account compromise | Safe recovery guidance and appropriate escalation. |

### 7.3 Evaluation and Observability

MOD-07 owns evaluation infrastructure and tracing. MOD-04 supplies representative fixtures and expected outcomes. Evaluate intent classification, relevant tool selection, diagnostic correctness and uncertainty, answer faithfulness, citation correctness, verified resolution success, escalation accuracy, false resolution rate, duplicate operations, tool calls/tokens/latency, authorization violations and user-reported effectiveness. RAGAS may evaluate grounded answers but cannot replace deterministic business-state, permission, lifecycle and postcondition tests. Use equivalent controlled fixtures for comparisons. Record relevant tool outcomes, evidence, decisions, approval and resolution statuses with redaction; never expose private reasoning. Quantitative targets and benchmark sizes remain for MOD-07/MOD-10. No unmeasured performance claims.

---

## 8. Technology and Learning Objectives

| Capability | Learning objectives | Differentiation from AI Invoice Auditor |
|---|---|---|
| Issue understanding | Structured intent, entity resolution, context engineering, risk routing | Ambiguous conversational symptoms rather than document-triggered workflow |
| Grounded knowledge | Hybrid RAG, RRF, reranking, domain isolation, temporal policy provenance | Retrieval combined with live diagnostic evidence |
| Investigation | Dynamic tool selection, adaptive planning, evidence aggregation, API contracts | Open-ended investigation rather than primarily predefined audit workflow |
| Diagnosis | Hypothesis testing, conditional execution, uncertainty and deterministic validation | Competing causes and interactive troubleshooting |
| Payments and enrollment | Lifecycle consistency, eventual consistency, reconciliation, idempotency, entitlements, price snapshots | Consumer-facing distributed business records |
| Playback and account | Client diagnostics, fault isolation, RBAC, step-up authentication | User-facing access and operational issues |
| Refund guidance | Policy-grounded decision support and safe handoff | Customer-specific eligibility explanation without financial execution |
| Tracking and resolution | State modeling, postconditions, constrained autonomy, approval safety | Verified interactive resolution rather than audit report alone |
| Tickets and escalation | State machines, persistent case history, human-agent collaboration | Longitudinal customer case management |
| Context and UI | Selective history, freshness, structured outputs, generative UI | Interactive user-facing support across sessions |
| Enhancements | Semantic deduplication, reviewed knowledge reuse, dependency modeling | Recurring issue intelligence without retraining |
| Evaluation and security | Tool and diagnosis evaluation, least privilege, injection defense | Operational resolution quality and authorization correctness |

Potential technology targets (not final allocation): AGNO for tool-using capabilities; LangGraph for stateful orchestration where justified; LangChain for retrieval/model integrations; Qdrant for shared retrieval if selected; hybrid sparse/dense retrieval, RRF and reranking; Mem0 via MOD-06; Langfuse and RAGAS via MOD-07; Lakera Guard via MOD-08 subject to free availability; Python/FastAPI, NestJS, React/TypeScript, MongoDB, Redis and Docker where justified; Razorpay test mode. Neo4j/GraphRAG remain central to MOD-02, not mandatory for support. Avoid redundant frameworks and services.

AI Invoice Auditor resume describes LangGraph, three Google ADK agents, five MCP servers, A2A, multilingual processing, ERP validation, RAG and HITL. Overlap in orchestration, tools and validation is legitimate. MOD-04 adds conversational adaptive investigation, live consumer business evidence, persistent cases, interactive UI, safe resolution and outcome verification. Interview demonstration: ambiguous complaint → actual tool evidence → confirmed discrepancy or uncertainty → permitted resolution/escalation → verified outcome. Do not claim implementation or measured improvement before verification.

Zero-cost direction: reuse existing backends and shared infrastructure, local open-source tooling, curated approved documents, free model access where available, Razorpay test mode and clearly labeled synthetic fixtures. Verify licensing, quotas and local resource needs before selection; no paid fallback without approval.

---

## 9. Dependencies and User Workflows

| Dependency | Integration |
|---|---|
| MOD-01 | Unified routing, context, conversation, planning, approvals, streaming, structured responses, cancellation and failure handling |
| MOD-02 | Course identity, eligibility and reusable retrieval; no duplicate educational graph |
| MOD-03 | Contextual tutor/player, progress and assessment-related technical issues; no grading or mastery changes by support |
| MOD-05 | Purchase/refund execution, transaction-changing reconciliation handoffs and authoritative transaction outcomes |
| MOD-06 | Relevant historical context; no duplicate general memory |
| MOD-07 | Shared evaluation, traces and feedback analysis |
| MOD-08 | Shared security, injection defense, privacy and tool restrictions |
| MOD-09 | Support components, dashboard and client diagnostics |
| MOD-10 | Quantitative reliability, performance and resource targets |
| MOD-11 | Approved documentation, policy versions, indexing, reviewed knowledge publication and content availability |
| NestJS | Authoritative business records, permissions and permitted operations |

Core investigation can be exercised with curated knowledge, authorized test records and native case history before all future modules are available. Missing integrations must be identified, not marked complete.

### Workflow A: Missing Purchased Course

1. MOD-01 routes complaint; identify affected purchase.
2. Retrieve order, payment, enrollment and relevant course state.
3. Confirm discrepancy if evidence supports it; distinguish unknown processing cause.
4. Request permitted reconciliation through the correct owner or escalate; obtain required approval.
5. Verify postconditions and report outcome; create a case with consent if unresolved.

### Workflow B: Refund Eligibility and Execution

1. Retrieve applicable policy and owned purchase evidence.
2. Explain preliminary eligibility, reasons and uncertainty.
3. On explicit execution request, hand off to MOD-05.
4. MOD-01 obtains specific approval; NestJS revalidates and MOD-05 executes in test mode.
5. MOD-04 tracks subsequent status on request; no duplicate submission.

### Workflow C: Playback Problem

1. Validate current course and lesson context.
2. Check enrollment, access, lesson availability and available diagnostics.
3. Ask only necessary troubleshooting questions; adapt checks to results.
4. Recommend relevant steps; obtain user confirmation where necessary.
5. Escalate unresolved issues with sanitized evidence and consent.

### Workflow D: Returning to an Existing Case

1. Resolve the relevant owned ticket; clarify ambiguity.
2. Retrieve previous findings and current status.
3. Refresh material business facts.
4. Explain changes and continue without unnecessary repeated checks.

### Workflow E: Multi-Intent Complaint

Investigate payment/access issue first when the user requests a refund only if recovery fails. Explain findings and recovery options; if refund remains requested, evaluate preliminary eligibility and hand off to MOD-05. No conditional statement alone bypasses the specific MOD-01 approval.

---

## 10. Implementation Priorities

P0: FR-CS-001 through FR-CS-016, including basic severity and case continuity. Essential final product functionality, not necessarily first implementation phase.

P1: FR-CS-017 through FR-CS-021, enhanced severity classification and cross-case intelligence. Advanced client diagnostics, semantic duplicate detection, reviewed historical resolutions, diagnostic dependency modeling and outcome feedback.

P2: FR-CS-022, cross-user incident correlation, proactive monitoring/notifications (requires scope amendment), advanced analytics and multichannel support.

---

## 11. Scope Exclusions

- Separate conversational assistant or deployed agent/service for every support category.
- Separate support GraphRAG system as an initial requirement.
- Paid helpdesk, enterprise workforce management or contractual SLA engine.
- Autonomous background monitoring in initial scope; email, WhatsApp and voice support.
- Custom model fine-tuning or automatic learning from raw private chats.
- Unrestricted database access, independent entitlement grants or AI-generated policy changes.
- Real-money transactions or duplication of MOD-05 execution.
- Duplicate memory, evaluation, security or ingestion infrastructure.
- Instructor/administrator-specific AI agents; conventional authorized operator UI is permitted.

---

## 12. Module Acceptance Checklist

All items remain unverified until tested.

- [ ] Public guidance and authenticated conversational support route through MOD-01.
- [ ] Ambiguous and multi-intent complaints are correctly handled with minimal clarification.
- [ ] Grounded policy answers cite approved sources and disclose missing/conflicting policy.
- [ ] Dynamic investigation uses relevant authorized tools and adapts to intermediate evidence.
- [ ] Verified facts, reports, hypotheses and unknowns are distinguished.
- [ ] Failed, pending, captured, verification-failed and conflicting payments are handled accurately.
- [ ] Missing enrollment, duplicate purchase, historical price and access discrepancies are investigated.
- [ ] Correct lesson/player context, progress and tutor technical issues are supported.
- [ ] Account recovery uses existing secure workflows without collecting credentials.
- [ ] Preliminary refund assessment follows approved policy; execution delegates to MOD-05.
- [ ] Order/payment/refund tracking uses current authoritative data and does not mutate financial state.
- [ ] Informational requests do not authorize consequential operations.
- [ ] Authorized support mutations use NestJS and required approvals; rejected approvals prevent execution.
- [ ] Postconditions are verified; uncertain outcomes do not trigger blind retries.
- [ ] Consent-based ticket creation persists real IDs and sanitized evidence without duplicate execution.
- [ ] Ticket history, lifecycle, reopening and case continuity work across sessions.
- [ ] Escalation and basic severity rules work; authorized human operator can manage cases.
- [ ] Unconfirmed guidance is not falsely marked resolved.
- [ ] Structured responses, citations, progress, cancellation and safe fallback work.
- [ ] Guests, cross-user access, malicious instructions and unauthorized operations are blocked appropriately.
- [ ] Tool failures, unavailable services and partial outcomes are accurately communicated.
- [ ] Evaluation fixtures and redacted traces support MOD-07; relevant automated tests pass.
- [ ] No direct business database mutations, real-money operations or unapproved paid dependencies.
- [ ] Existing platform functionality is preserved.
- [ ] P1 when implemented: limited client diagnostics, duplicate detection, reviewed solution retrieval, enhanced severity, dependency modeling, cross-case context and resolution feedback pass associated criteria.

---

## 13. Instructions for Implementation Agents

1. Treat this as approved functional scope, not technical design.
2. Read PRODUCT_VISION.md, AGENTS.md, ARCHITECTURE.md and relevant approved specifications/designs when available.
3. Audit existing source before implementation; do not infer completion from resume or README.
4. Reuse existing services and UI; preserve NestJS authority and resource authorization.
5. Do not invent refund rules, account permissions, reconciliation mutations or policy exceptions.
6. Keep MOD-04 investigation separate from MOD-05 transaction execution; enforce MOD-01 approvals.
7. Use actual authorized evidence; never fabricate tool outcomes, citations or resolution.
8. Verify postconditions and handle unknown outcomes safely; enforce idempotency.
9. Protect credentials and private case data; treat retrieved instructions as untrusted.
10. Integrate shared memory, evaluation, security and ingestion rather than duplicating them.
11. Implement only assigned scope; no paid dependencies or unapproved architecture changes.
12. Identify missing dependencies, policy gaps and conflicts before implementation.
13. Associate tasks and automated tests with FR-CS and BR-CS IDs; mark complete only after verification.
14. Document decisions, limitations, deviations and test results.

---

## 14. Pending Business and Technical Decisions

Business implementation gates: actual refund window, course usage restrictions, policy applicability/version precedence, exceptions and eligibility rules; permitted account modifications and re-verification; explicit reconciliation allowlist, owner, risk classification and approval requirements; operator permissions and valid lifecycle transitions; severity rules and any service commitments. General approval of functional scope does not authorize unspecified mutations or policy exceptions. Recommended scope includes native tickets/dashboard, consent-based creation, narrowly scoped approved operations, P1 diagnostics and sanitized reviewed solutions, no separate support graph.

Technical decisions deferred: existing API and data availability; order/payment/refund and enrollment consistency mechanisms; tool contracts and inter-service authentication; policy corpus and ingestion/versioning; retrieval and reranking configuration; framework allocation (AGNO/LangGraph/LangChain); evidence representation and diagnosis strategy; case storage, lifecycle schema and operator interface; client telemetry and retention; structured response and streaming schemas; idempotency, reconciliation and postcondition mechanisms; approval integration; evaluation fixtures, thresholds, trace schemas and redaction; free model quotas, licensing, local resource budgets, deployment, timeout/retry/cancellation limits. No codebase audit or implementation verification has occurred.

---

## 15. Change History

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 2026-12-16 | Consolidated approved MOD-04 functional discussion; specific business rules remain implementation gates. | Approved functional scope |

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-03, P2-04, P2-05, P2-06, P2-08 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `FR-CS-002`, `FR-CS-009`–`FR-CS-011`. Explain applicable owner-reviewed versioned policy, and distinguish preliminary guidance from final MOD-05 validation. The seven-day test refund rule applies exclusively to synthetic test-mode demonstration orders. Escalate uncertain financial outcomes, mismatches and exceptions. Assisted repair is confined to MOD-05's exact verified missing entitlement and requires affected-student confirmation.
- `FR-CS-008`, `FR-CS-011`. The assistant may propose an own-profile display-name edit once the field contract is verified, with explicit confirmation and current NestJS authorization. Email, credentials, reset, deletion, security settings and access changes go through conventional verified flows or escalation.
- `FR-CS-012`–`FR-CS-015`, `BR-CS-011`, `BR-CS-012`. Use consented native cases with a designated demo operator. Students inspect owned cases, add evidence and request closure or reopening. The assigned operator investigates, requests information, escalates, records evidence-backed resolution and can close or reopen. Critical covers suspected compromise or serious financial discrepancy, high covers verified purchase inaccessible, medium covers persistent playback failure, and low covers general questions. Escalate explicit requests, financial or access uncertainty and exhausted or blocked diagnosis. Report queued status without an SLA.
