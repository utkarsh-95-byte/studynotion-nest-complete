# Requirement change log

## 2026-12-20 — Reconciliation revision 0.1

This entry applies documentary interpretations and approval metadata supported by existing evidence. The original normative requirement text, IDs, source anchors and Phase 1 CSV row history remain intact. Pending amendment IDs below are document references, with requirement IDs continuing to identify the obligations.

### Applied clarifications

| ID | Affected requirements | Change and rationale |
| --- | --- | --- |
| P2-C01 | MOD-06 and MOD-11 scope, including `BR-MP-001`, `FR-KI-015`, `BR-KI-007`, `FR-EO-012`, `FR-AS-013`, `FR-FE-020`, `NFR-012` | Annotated the current effective owner approval in both v0.1 specs and the vision approval rows. Retained original labels and version entries. This records AGENTS §4 and resolves historical cross-references via P2-R01. All 80 published Proposed CSV rows remain faithful to the audit baseline. Privacy, content rights, quantitative, optional and design gates still apply. |
| P2-C02 | `FR-UA-009`, `FR-CS-011`, `FR-TA-005`–`FR-TA-026`, `FR-AS-016`, `BR-AT-011` | Recorded the 14 existing MOD-05 decisions and precedence of specific authority and business policies over generic approval examples. This clarifies the supported reading of the existing text and preserves unresolved expiry, repair and refund terms. See P2-R02/P2-R03. |
| P2-C03 | `FR-UA-001`, `FR-UA-002`, `FR-CD-007`, `FR-CD-011`, `FR-AT-005`, `FR-CS-015`, `FR-TA-036`, `FR-KI-015`, `NFR-004`, `NFR-KI-007` | Recorded domain ownership and the existing distinction between bounded deterministic maintenance and excluded autonomous scheduled agents. Applied interactive targets to interactive flows and job targets to ingestion with shared quota accounting. See P2-R04. |
| P2-C04 | Governance, `BR-NFR-001`, `BR-NFR-007`, `NFR-022` | Recorded draft-first governance, the active Phase 2 scope and the historical roadmap naming conflict in the reconciliation and project status. The current Markdown development records are the canonical successors to the requested `.txt` names. Existing P0 and M/T/A meanings carry forward. See P2-R05. |

### Revision 0.1 proposal history

This table records the initial proposal and its requirement mappings. Revision 1 below records adoption. Exact affected IDs, evidence, options, trade-offs and cross-module impacts are in the linked decisions. Any later disposition should record the decision date and chosen terms, version the affected document metadata or rules, and carry the existing requirement IDs into traceability. Preserve the original Phase 1 evidence wherever a later verification adds information.

| Proposed amendment | Affected requirements | Proposed acceptance change and rationale |
| --- | --- | --- |
| [P2-01](DECISION_REGISTER.md#p2-01--conventional-scope-and-migration-obligations) | `BR-UA-001`, `BR-UA-010`, `BR-TA-021`, `BR-FE-001`, `NFR-009` | Name the conventional behavior/data to preserve and require verified parity or an approved exception before a transition. Protect existing legitimate flows and scope legacy wallet and subscription behavior explicitly. |
| [P2-02](DECISION_REGISTER.md#p2-02--pricing-quote-validity-and-cancellation) | `FR-TA-006`, `FR-TA-007`, `FR-TA-024`, `BR-TA-006`, `BR-TA-008` | Define test-pilot authorization/checkout durations and authoritative price/currency allocations. Test repricing before/after initiation, expiry, cancellation and late events separately. |
| [P2-03](DECISION_REGISTER.md#p2-03--action-permissions-explicit-approval-and-enrollment-repair) | `FR-UA-009`, `FR-CS-011`, `FR-TA-021`, `FR-TA-023`, `BR-TA-014`, `FR-AS-016` | Define actor/action scope and repair consent, prohibit mismatched or uncertain effects, and test wrong-course, stale approval and duplicate repair cases. |
| [P2-04](DECISION_REGISTER.md#p2-04--refund-eligibility-and-amounts) | `FR-CS-009`, `FR-TA-014`–`FR-TA-017`, `BR-TA-011`–`BR-TA-015` | Add a bounded synthetic refund policy with a clock, version, actual paid allocations and operator exception handling. Test eligibility boundaries and prior/pending refunds. |
| [P2-05](DECISION_REGISTER.md#p2-05--account-guidance-writes-and-re-verification) | `FR-CS-008`, `FR-CS-011`, `BR-CS-005`, `FR-AS-007` | Name any permissible own-profile action and require identity-sensitive requests to follow standard verification. Test field and actor denial. |
| [P2-06](DECISION_REGISTER.md#p2-06--support-ownership-escalation-and-resolution) | `FR-CS-002`, `FR-CS-012`–`FR-CS-015`, `BR-CS-011`, `BR-CS-012`, `FR-FE-017` | Define reviewed policy authority, consented/owned case lifecycle, operator role and severity defaults. Test queued escalation and evidenced resolution. |
| [P2-07](DECISION_REGISTER.md#p2-07--content-rights-preview-and-review) | `FR-KI-001`, `FR-KI-011`, `FR-KI-017`, `BR-KI-002`–`BR-KI-006`, `BR-KI-009` | Define rights per purpose, approval for preview/activation and reviewed graph provenance. Test excluded unapproved sources and derivatives. |
| [P2-08](DECISION_REGISTER.md#p2-08--refund-access-media-revocation-and-historical-records) | `FR-TA-017`, `BR-TA-012`, `FR-AT-019`, `FR-KI-002`, `FR-KI-019`, `NFR-021` | Set access timing and separately verify paid media, historic assessment views, independent access, stale reads and cleanup/restore. |
| [P2-09](DECISION_REGISTER.md#p2-09--persistent-memory-consent-and-personalization-evidence) | `FR-MP-002`–`FR-MP-014`, `BR-MP-010`, `FR-FE-020`, `NFR-012` | Define admitted categories, durable intent, disable, forget and source invalidation. Test stale replay, independent confirmation and account cleanup boundaries. |
| [P2-10](DECISION_REGISTER.md#p2-10--learner-evidence-grading-and-roadmap-changes) | `FR-CD-005`, `FR-CD-012`, `FR-AT-005`–`FR-AT-011`, `BR-AT-006`, `BR-AT-010` | Define formative grading evidence, rubric application, versioned reassessment and accepted roadmap updates. Test assisted/independent distinction and uncertainty outcomes. |
| [P2-11](DECISION_REGISTER.md#p2-11--evaluation-counting-and-threshold-acceptance) | `FR-EO-017`, `FR-EO-012`, `FR-AS-022`, `NFR-013`, `NFR-014` | Reconcile suite counting and report distinct measures with reviewed definitions, applicability and held-out evidence. Keep deterministic violations as independent failures. |
| [P2-12](DECISION_REGISTER.md#p2-12--zero-cost-scope-private-ai-processing-and-availability) | `FR-AS-001`, `FR-AS-023`, `NFR-006`, `NFR-008`, `NFR-020`–`NFR-022`, `FR-KI-021` | Define a local-first operating envelope and explicit conditions for free external processing and approved private data. Gate claims on reproducible evidence. |

## 2026-12-20 — Approved requirements revision 1

The owner approved option A for P2-01 through P2-12. Each row in the proposal history was adopted with the final disposition and clarifications in the [decision register](DECISION_REGISTER.md#owner-approvals). The eleven module specifications and the vision now carry dated, normative Phase 2 amendments mapped to existing IDs. The append-only specification sections preserve source line anchors and original version history. The Phase 1 matrix remains the historical implementation-evidence record.

- **P2-11.** A shared inventory preserves independent suite metrics, denominators, thresholds and safety gates. Report unrelated measures separately.
- **P2-12.** Local-first at zero incremental cost leaves future deployment on verified suitable free-tier resources eligible, subject to separate authorization and provider qualification.
- **P2-02.** The 15-minute approval-to-initiation and 30-minute checkout windows remain subject to provider capability verification. Any material change to approved terms returns for review.
- **P2-04.** The 168-hour consumption-independent refund window applies exclusively to synthetic Razorpay test-mode demonstration orders. Production commercial refund policy requires separate approval.
- **P2-09.** Persistent personalization defaults off without disabling ordinary session context or authorized progress tracking. Conversational context, personalization memory and authoritative learning records have separate purposes and lifecycles.
