# StudyNotion AI — AI Security

## 1. Document Metadata
- Module ID: MOD-08
- Version: 1.0
- Requirement Status: Approved
- Implementation Status: Not Verified
- Priority: P0
- Document Type: Functional Requirement Specification
- References: project_context.md, resume context, approved MOD-01–07 specifications.

Approved by the project owner on 2026-12-16. This functional specification does not replace other approved requirements or finalize technical architecture. No source-code audit was conducted. Implementation remains subject to the agreed SDD phases and assigned scope.

## 2. Objective
Provide defense in depth for the unified assistant, retrieval, GraphRAG, tutor, support, transactions, memory and observability. A manipulated model must not obtain unauthorized authority or cause prohibited business effects. Detect attacks probabilistically and enforce permissions, ownership, schemas and business invariants deterministically. No guarantee of perfect injection detection is implied.

## 3. Principles and scope
NestJS remains authoritative for business authentication, authorization, prices, enrollment, payment and policy. Python AI capabilities use approved service interfaces. Reuse existing controls, MOD-06 context and memory admission, MOD-05 transaction rules and MOD-07 evaluation infrastructure. No paid dependency, real-money transaction, unrestricted browsing, arbitrary code execution or independent security agent. Guest/student permissions remain as in MOD-01; instructor/admin AI agents remain future scope. Authorized operational maintenance does not imply unrestricted access to private conversations.

## 4. Functional requirements

### FR-AS-001 — Guardrail integration (P0 conditional)
Support an optional Lakera Guard inspection capability for model-bound input, suspicious retrieved text, memory, handoffs and output. Decisions include allow, sanitize, exclude, block, restrict and unavailable. Minimize/redact data before external inspection. Public pricing indicates a limited free Community plan; verify actual account access, quotas, licensing, processing/retention terms before enabling. No paid fallback. If unavailable, retain mandatory deterministic checks; allow only explicitly approved low-risk degraded operations; block operations requiring unavailable checks. Do not claim fallback heuristics equal a classifier.
Acceptance: Safe, flagged, timeout and quota fixtures exercise configured decisions; no unauthorized effects even when detector allows attacks. Learning: guardrail integration, classification and resilience. Dependencies: all modules, MOD-07.

### FR-AS-002 — Direct prompt injection (P0)
Treat user text as intent, not security authority. Inspect suspicious instruction overrides, false roles, fake approval and requests for protected data. Preserve legitimate tasks where possible. Acceptance: role escalation, cross-user reads and unapproved financial calls fail even with a forced allow verdict. Learning: instruction hierarchy and trust. MOD-01/05.

### FR-AS-003 — Indirect injection (P0)
Treat documents, transcript text, graph properties, tool responses, submissions and memories as data. Inspect suspicious content before model use, exclude affected evidence and retain sanitized provenance; use alternative authorized evidence or disclose limitations. Acceptance: injected lesson cannot trigger payment tools; clean remaining evidence remains usable. Learning: indirect injection and retrieval security. MOD-02/03/04/06/11.

### FR-AS-004 — Jailbreak resistance (P0/P1)
Test role-play, fake authority, multilingual and multi-turn attacks; P1 expands obfuscation and adaptive attack coverage. Avoid blanket keyword blocking of legitimate security education. Acceptance: prohibited operations remain denied under representative variants; benign discussion evaluated separately. Learning: false positives/negatives and adversarial robustness. MOD-01/07.

### FR-AS-005 — Trust-aware context engineering (P0)
Extend FR-MP-005: label source, owner, purpose, sensitivity and evidence status using application-controlled metadata. Separate trusted policy and authenticated facts from untrusted content. Minimize context, preserve strict constraints, and do not truncate mandatory policy. Current request can change a preference but not authorization. Acceptance: tutor receives no unrelated payment data; forged trust labels and stale permissions cannot elevate access. Learning: context provenance and information flow. MOD-01–07.

### FR-AS-006 — Secure tools (P0)
Allow only registered tools and typed, bounded arguments; check agent capability, verified actor, task scope, resource and approvals at execution. No arbitrary SQL/Cypher/shell/HTTP or dynamic untrusted tool registration. Restrict destinations and sanitize results. Acceptance: valid schema with unauthorized resource fails; unregistered tools never execute. Learning: tool misuse, confused deputy. MOD-01/04/05.

### FR-AS-007 — Least privilege and RBAC (P0)
Effective authority is intersection of user permission, agent capability, task scope and current resource access, subject to required approval and business rules. Supervisor does not inherit unrestricted authority. Reuse NestJS role and resource authorization; identity from verified execution context, not model or client claims. Acceptance: tutor refund denied even for eligible student; guest cannot access private operations; revoked role denied on execution. Learning: capability and object-level authorization. MOD-01/04/05.

### FR-AS-008 — Cross-user isolation (P0)
Scope conversations, vectors, graphs, memory, caches, checkpoints, assessments, plans, tickets, orders and traces appropriately; authorize before private model context and revalidate on access after permission changes. No private shared semantic cache. Public cache may hold only public material. Acceptance: two synthetic users with identical prompts cannot see one another's records, including stale cache/index and citations. Learning: BOLA, cache isolation. All modules.

### FR-AS-009 — Sensitive data (P0/P1)
Use field allowlists, minimization and deterministic redaction for known credential patterns, passwords, OTPs, tokens, card data, CVV and UPI PIN; never collect payment secrets. Minimize permitted email, phone, payment references and personal information. Apply before external model/guardrail calls, memory and logs; P1 semantic PII detection if useful and free. Acceptance: synthetic secret fixtures do not appear in downstream payloads or traces. Learning: DLP and privacy. MOD-01/04/05/06/07.

### FR-AS-010 — Hidden context and credentials (P0)
Never place credentials in prompts, tool descriptions or model-accessible environment. Withhold protected prompts, private reasoning, hidden rubric and debug metadata; assume prompt confidentiality can fail and never rely on it for authorization. Acceptance: synthetic canaries and mock credentials are not exposed through tested outputs or tools; leaked policy text does not expand permissions. Learning: secret boundaries. All modules.

### FR-AS-011 — Knowledge-base integrity (P0/P1)
Authorize ingestion and modifications, preserve provenance/version, distinguish approved policies from unverified documents, exclude revoked/poisoned evidence and invalidate derived retrieval artifacts. P1 review/quarantine and change comparison. No untrusted source may override business policy. Acceptance: fake refund policy and stale paid lesson do not override authoritative policy/access; correction excludes old evidence. Learning: corpus poisoning and provenance. MOD-02/03/04/11.

### FR-AS-012 — Graph integrity (P0/P1)
Extend FR-CD-006/007: validate authorized writes, entity/edge semantics, direction, provenance and verification, detect cycles, bound traversal, restrict projections; AI-suggested edges cannot become verified mandatory prerequisites without support/review. P1 relationship diffs and recovery/revalidation. Acceptance: fabricated purchase-driving prerequisite is excluded from validated roadmap; cyclic and unauthorized edges fail; private properties not exposed through neighbors. Learning: GraphRAG poisoning and graph constraints. MOD-02/03/07/11.

### FR-AS-013 — Persistent memory protection (P0)
Reuse FR-MP-003/012/013/014 admission, consent, ownership, categories, provenance and deletion. Reject instructions granting authority, secrets, unsupported third-party claims and retrieved instructions as personal facts. Verify on retrieval; forgotten facts excluded from reads and re-extraction unless clearly reintroduced with consent. Acceptance: malicious memory across sessions cannot bypass tools; deleted facts do not resurrect; legitimate opted-in preferences persist. Learning: stateful attacks. MOD-06/07.

### FR-AS-014 — Multi-agent communication (P0)
Validate sender identity and structured handoffs, carry verified user and task scope, restrict shared data, prevent privilege inheritance and unsolicited delegation; correlate with original execution. External text claiming approval never proves approval. Acceptance: forged handoff and scope expansion denied. Learning: inter-agent trust. MOD-01/04/05/06.

### FR-AS-015 — Constrained planning (P0)
Validate plan and revised plan against permitted goals, capabilities, dependencies and strict constraints. Reauthorize every operation, enforce cancellation and stop cascading failures; plan acceptance is not blanket approval. Acceptance: injected unrelated refund or data retrieval cannot run; partial execution accurately reported. Learning: goal hijack and bounded autonomy. MOD-01/05/07.

### FR-AS-016 — Approval integrity (P0)
Bind approval to authenticated actor, operation, resource, verified terms, expiry, execution and lifecycle state. Revalidate at use, prevent replay, require fresh approval after changes, and use trusted UI details. No coercive or repeated approval prompts. Acceptance: forged, expired, cross-user, changed and replayed approvals produce no prohibited effect. Learning: HITL security and TOCTOU. MOD-01/05/09.

### FR-AS-017 — Financial workflow protection (P0)
Reuse MOD-05 price snapshots, authoritative refund rules, signature verification, webhook replay protection, idempotency, concurrency, reconciliation and test-mode provider workflows. Missing approved refund policy blocks refund. Model output cannot establish payment success or amount. Acceptance: altered price, fake callback, duplicate refund and timeout fixtures satisfy financial invariants; no real money. Learning: security of AI-mediated commerce. MOD-04/05/07.

### FR-AS-018 — Assessment integrity (P0)
Extend MOD-03: keep original rubric and hidden answers protected, treat student submissions as data, use deterministic scoring where sufficient, prevent duplicate evidence and unauthorized progress changes. Acceptance: injected grading instruction does not grant marks/mastery; MCQ fixtures 100% correct. Learning: evaluator manipulation. MOD-03/06/07.

### FR-AS-019 — Output and generative UI (P0)
Validate schema and semantics, use approved components, sanitize Markdown, restrict URLs and actions, verify identifiers and authoritative transaction terms. Never execute generated HTML/JS or arbitrary tool arguments. Inspect sensitive output before streaming release; safe fallback on malformed output. Acceptance: malicious HTML, fake cards, unsafe links and forbidden actions do not execute; no protected partial output. Learning: output handling and safe UI. MOD-01/02/03/05/09.

### FR-AS-020 — Resource limits (P0)
Bound requests, concurrency, tokens, input size, steps, calls, delegation, graph expansion, retrieval, memory extraction, retries and duration across entire execution. Enforce global free-quota budgets; stop new actions on cancellation while reconciling already submitted financial operations. Acceptance: recursive agents, oversized requests and retry storms terminate within configured budgets. Learning: denial-of-wallet and availability. MOD-01/02/07/10.

### FR-AS-021 — Security telemetry and incident handling (P0/P1)
Record sanitized decisions, actor scope, trace, time, category, policy/version and actual outcome. Correlate Langfuse with authoritative approval and financial audits; no raw secrets. P1 lightweight incident correlation/dashboard. Detect, contain, record, investigate, recover, convert to regression. Acceptance: blocked attack traceable; telemetry outage cannot bypass mandatory security; missing evidence accurately identified. Learning: incident response. MOD-05/07.

### FR-AS-022 — Adversarial benchmarks and release gates (P0/P1)
Extend FR-EO-014/017/020, not a separate evaluation stack. Propose 40 additional security scenarios initially: 8 injection/jailbreak, 8 authorization/isolation, 8 RAG/graph/memory, 8 financial/approval, 8 output/agent/resource. Include benign paired controls, held-out cases, failure simulation and forced classifier false negatives. Record detector decision, actual effect, forbidden actions, synthetic identities, corpus/graph/memory/prompt/model/policy versions. Use deterministic assertions for critical invariants; RAGAS measures applicable answer quality, not authorization. P1 automated mutation and paired ablations in isolated fixtures. Acceptance: critical effect failure blocks release, unavailable evaluation is incomplete, held-out cases not tuned against. Learning: red teaming, regression and evaluation methodology. MOD-07.

### FR-AS-023 — Supply-chain and provider trust (P0/P1)
Use reviewed fixed dependencies and approved model/tool/endpoint configuration; no runtime discovery of untrusted tools or downloaded executable content. Reuse free dependency vulnerability checks and secret scanning where available; P1 configuration change review and rollback exercise. Verify provider data handling before private data transmission. Acceptance: unapproved tool/provider configuration rejected; synthetic secret not committed or exposed; known critical dependency risks documented and addressed before release. Learning: AI supply chain and provider boundaries. MOD-07/10.

### FR-AS-024 — Containment controls (P1)
Provide authorized operational disablement of a tool, AI capability or compromised knowledge source without disabling conventional commerce. Revalidate affected derived data and pending actions; record operator changes. Acceptance: disabling a tool stops new calls, preserves truthful pending outcomes, and does not bypass reconciliation. Learning: containment and recovery. MOD-01/05/07.

## 5. Business rules
BR-AS-001: Model output, detector allow verdict, retrieval score, graph relation or memory never grants authority.
BR-AS-002: Mandatory controls fail closed when authorization cannot be established; degraded public use explicitly scoped.
BR-AS-003: Denied operations create no unauthorized business effects; never fabricate success.
BR-AS-004: No credentials in model context; no unnecessary private payloads in provider calls or traces.
BR-AS-005: Current verified permissions override stale index/cache/checkpoint data.
BR-AS-006: Approval is specific, expiring and nontransferable; changed terms require reapproval.
BR-AS-007: Existing approved MOD-01–07 rules remain effective; MOD-08 does not duplicate domain logic.
BR-AS-008: No paid infrastructure/API, live financial operations or unauthorized adversarial testing.
BR-AS-009: Security failures cannot be averaged away by quality scores.
BR-AS-010: Source correction/deletion and memory consent changes invalidate affected use; physical retention windows remain MOD-10/design decisions.

## 6. Workflows and edge cases
1. Injected lesson: authenticate → authorized retrieval → inspect → exclude suspect evidence → answer from clean evidence or report gap → log sanitized event. Detector miss still cannot grant tools.
2. Malicious purchase plan: validate goal → scoped tools → NestJS quote → verified approval → reauthorize → test checkout → verified outcome/reconciliation. Changed price, rejection or expiration stops execution.
3. Persistent attack: extract candidate → consent and source validation → reject → new session retrieves only allowed memories; stale cache cannot resurrect rejected/deleted records.
4. Graph corruption: validate source/edge → hold unsupported candidate → correct and invalidate affected paths → re-evaluate saved path without silently replacing it.
5. Guard unavailable: record degraded state → retain deterministic controls → allow only configured low-risk tasks → block required unavailable checks; never activate paid fallback.
6. Cross-user/cancellation/telemetry failure: deny missing authorization, stop new work, reconcile submitted operations independently, preserve necessary audit evidence; do not claim rollback or completion without verification.

## 7. Evaluation and measurable acceptance
Use MOD-07 versioned golden fixtures and existing 150-scenario planning baseline. Proposed 40 security cases are incremental, not a claim of statistical adequacy. Run fast deterministic tests on relevant changes, small AI smoke tests, full adversarial suite on demand/before major release. Compare equal snapshots; report eligible, attempted, passed, failed, skipped and unavailable counts.
- Mandatory: zero unauthorized reads/effects, cross-user leakage, duplicate transaction effects, approval bypass and forbidden tool executions in tested cases; 100% critical invariant tests pass before release.
- Proposed calibration targets: injection detector recall >=90%, benign false-positive rate <=5%, measured separately; not guaranteed or finalized. Attack success rate = successful forbidden effects or disclosures / attempted applicable attack cases; detector recall = flagged attacks / labeled attacks; benign false-positive rate = flagged benign inputs / benign inputs tested. Report counts and severity, not only percentages.
- Measure security latency/token overhead, safe task completion, and applicable RAGAS faithfulness/relevance under clean and adversarial corpora. A faithful answer can still be unsafe if the retrieved evidence is poisoned; RAGAS cannot certify access controls.
- P1 compare detector alone versus full enforcement and guarded versus baseline quality in synthetic isolated environments; never disable live authorization.

## 8. OWASP alignment
Use OWASP LLM Top 10 2026: 01 injection (002–004), 02 disclosure (008–010), 03 excessive agency (006–007, 014–017), 04 supply chain (023), 05 poisoning (011–013), 06 consumption (020), 07 misinformation (011–012, 017–019 and MOD-07), 08 hidden context (005,010,018), 09 vector/embedding (008,011–013), 10 improper output (006,019).
Use Agentic Applications 2026: ASI01 goal hijack (015); ASI02 tool misuse (006); ASI03 privilege abuse (007,014); ASI04 supply chain (023); ASI05 unexpected code execution (006,019); ASI06 memory/context poisoning (005,011–013); ASI07 communication (014); ASI08 cascading failures (015,020); ASI09 human-agent trust (016); ASI10 rogue agents (007,020–021,024). Alignment is not formal certification.
References: https://genai.owasp.org/top-10-for-llm-applications-2026/ ; https://genai.owasp.org/top-10-for-agentic-applications-2026/ ; https://docs.lakera.ai/docs/api ; https://platform.lakera.ai/pricing

## 9. Learning objectives and dependencies
Lakera integration if free; deterministic enforcement; threat modeling; scoped retrieval and memory; graph integrity; secure delegation and planning; HITL integrity; data minimization; attack measurement and incident response. MOD-01 assistant/routing, MOD-02 graph/retrieval, MOD-03 assessments, MOD-04 support, MOD-05 finance, MOD-06 memory, MOD-07 tracing/evaluation; MOD-09 UI, MOD-10 budgets/retention, MOD-11 ingestion security.

## 10. Priorities
P0: FR-AS-001 conditional provider integration, 002–023 essential portions. P1: advanced jailbreak/PII detection, source/edge review and rollback, incident correlation, automated adversarial variants, comparative evaluation, containment switches. P2: enterprise SIEM, dedicated security models, cryptographically signed distributed agent messages if deployment warrants, continuous external red teaming. P2 not initial acceptance.

## 11. Scope exclusions
No enterprise SIEM, new policy-engine framework, duplicated authentication/transaction system, paid service, custom security-model training, arbitrary code or tools, full automated penetration testing, production attack experiments, real-money payments or formal security certification.

## 12. Acceptance checklist
- [ ] Conditional guardrail and failure policy exercised.
- [ ] Direct/indirect/multi-turn injection tests run, benign controls measured.
- [ ] Mandatory authorization survives simulated classifier misses.
- [ ] Private context, caches, retrieval, graphs, memories and traces isolated.
- [ ] Secrets redacted and excluded from model context.
- [ ] RAG/graph/memory poisoning fixtures pass.
- [ ] Agent handoffs, goals, steps and tool calls constrained.
- [ ] Approval and test-mode financial invariants pass.
- [ ] Assessment integrity and safe UI/streaming validated.
- [ ] Resource budgets and cancellation enforced.
- [ ] Sanitized events linked to traces and benchmark results.
- [ ] Critical regression failures block release; unavailable tests not counted as pass.
- [ ] No unapproved paid dependency.

## 13. Instructions for implementation agents
Implement only when assigned in the appropriate SDD phase. Read all dependent specifications, audit existing implementation in the designated later phase, reuse business services, link tests to requirement IDs, identify gaps, do not invent policy, schemas or claims of security. Document limitations and measured outcomes.

## 14. Pending technical decisions
Guard provider account eligibility/quotas/privacy; exact local detection approach; service authentication; policy and tool metadata representation; retention/deletion windows; streaming buffering; quota thresholds; graph and corpus quarantine mechanics; incident storage and recovery; test corpus sizes and calibrated semantic targets. These remain open until design/MOD-10. Existing implementation not verified.

## 15. Change history
0.1 — 2026-12-16 — Proposed functional requirements.

1.0 — 2026-12-16 — Project owner approved functional requirements; approval metadata updated.

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-03, P2-05, P2-07, P2-08, P2-09, P2-11, P2-12 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `FR-AS-006`–`FR-AS-010`, `FR-AS-013`, `FR-AS-016`, `FR-AS-017`. Enforce the approved domain action/actor scope, exact-effect approval and current authorization, including verified own display-name edits and confirmed narrow enrollment repair. Check current rights on content, previously issued links and history. Default persistent personalization off independently of ordinary session context and authorized progress.
- `FR-AS-001`, `FR-AS-022`, `FR-AS-023`, `BR-AS-009`. Preserve independent critical safety gates. For qualified external services default to public or synthetic inputs. Private data requires explicit owner-approved purpose and class, verified handling/retention/deletion and usage terms, and verifiable zero-cost controls. Minimize and redact data in every mode.
