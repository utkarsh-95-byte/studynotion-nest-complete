# Support investigation and human cases

Phase 4C proposal · FR-CS-001–FR-CS-016, BR-CS-001–BR-CS-020, FR-FE-016–FR-FE-017. Build `nest-server/src/support/` separately from the [contact acknowledgement](../../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md). Only the designated demo operator has assigned-case access. One adult runs the local demonstration with synthetic roles.

## Diagnosis

Classify into `Issue=policy|payment|price|enrollment|playback|progress|ai|profile|refund|security|other`. Keep multiple issues as separate nodes. Ask for an ambiguous course or owned order through a scoped picker. Never request credentials, payment secrets or full bank evidence.

| Tier | Allowed investigation and next step |
| --- | --- |
| Informational | General FAQ by locale, product, audience and effective date. Nest retrieves reviewed active Policy records with version, validity, anchor, body and permissions. Deterministic issue lookup first. Cite exact version and relevant section. Missing or conflicting policy means unknown and escalation. Never mix private cases into public course indexes. |
| Owned reads | Use [support.inspect and order.read](SPECIALIST_AND_TOOL_CONTRACTS.md) to match student, original terms, capture, grants, independent access, progress or refund status. Distinguish failed, pending, unknown and partial. Explain price using original lines. Apply purchase policy for preliminary guidance only. |
| Guided checks | For paid but inaccessible, verify exact course, access and entitlement before suggesting playback troubleshooting. With access, check publication and protected media status, ask for redacted player error and verify retry. For progress compare enrolled lesson with authoritative completion. For AI failure check safe capability status, suggest conventional route. Never repeat a failed charge as diagnosis. |
| Assisted | Offer verified own display-name only via [decision](HUMAN_APPROVAL_AND_RECOVERY_DESIGN.md), guarded field allowlist and profile version CAS. Read back the field. Current [first/last name writes](../../../nest-server/src/profile/profile.service.ts#L42-L54) do not establish this contract. Leave disabled until verified. Hand off explicit refund or repair intent to [MOD-05](TRANSACTION_AGENT_TECHNICAL_DESIGN.md) for full revalidation. |
| Human or conventional only | Email, reset, credentials, deletion and security settings use verified conventional processes. Escalate suspected compromise, discrepancies, blocked or exhausted diagnosis, financial or access uncertainty and explicit requests. Operator cannot grant access or waive approval. |

Return `Finding={kind:verified|reported|hypothesis|unknown,code,sourceRef?,version?,asOf?}`. Verified requires checked evidence. Display facts, contradictions, tests already tried, next action and unverified outcome separately. Refresh every continuation. A safe diagnostic can change the next query, within the shared budget. Escalation without consent offers a draft only.

## Case contract

```text
CaseView = {caseRef,version,issue,severity,status,queue,summary,events:[CaseEvent]}
CaseEvent = {seq,at,role,transition,note?,evidenceRefs,basis?}
Case = CaseView header + owner,assignee?,consentRef,resourceRefs,createdAt,updatedAt
Consent = {consentRef,owner,draftRef,version,digest,purpose,at,commandRef}
```

Separate ordered events U(caseRef,seq), case indexes (owner,updatedAt) and (assignee,status,severity), unique consentRef per created case. `queue=queued|assigned`. Critical for suspected compromise or serious financial discrepancy, high for verified inaccessible purchase, medium for persistent playback failure, low for general questions. Route unclassified to triage, retain maximum applicable severity. Show queued without SLA while unavailable.

Nest `/api/v1/support`, 4A Reply, keys and errors. All mutations require direct authenticated action, expected version and audit. Persist CAS update, event, command result and minimal notification work atomically. Paginate at 20, maximum 50.

- `POST /drafts {issue,summary,resourceRefs} → {draftRef,version,preview}`. Sanitize to 1000 characters, verify up to five owned refs. Preview exact disclosed fields. `POST /cases` binds affirmative consent to immutable draft and version. Repeated command or consent returns same owned case. No silent case merges.
- `GET /cases?cursor` and `GET /cases/:c` list and read owned projections. `POST /cases/:c/events {version,op,note?,evidenceRefs}` → CaseView. Student op addEvidence, confirmOutcome, requestClose or requestReopen. Sanitize notes, reauthorize each evidence reference on add and read. Requests alone never change operator status.
- Conventional `/operator/cases` list filtered assignments. Server assigns to the designated operator under explicit configuration. `POST /operator/cases/:c/transitions {version,to,note,evidenceRefs,basis?}` returns CaseView. Check assignment at read and write, with separate internal audit inaccessible to students.

```mermaid
stateDiagram-v2
    [*] --> Open: consent
    Open --> Investigating
    Open --> Escalated
    Investigating --> AwaitingStudent
    AwaitingStudent --> Investigating
    AwaitingStudent --> Escalated
    Investigating --> Escalated
    Escalated --> Investigating
    Investigating --> Resolved: evidence
    Resolved --> Closed
    Resolved --> Investigating: reopen
    Closed --> Investigating: reopen
```

Assigned operator performs status transitions. Record unsolicited escalation need in queued metadata. Resolve with evidence and `basis=studentConfirmed|verified`. Require independent checked domain postcondition for financial and access claims. Never infer resolution from advice, timeout or model summary. Preserve prior history through reopen. Apply exclusion on revoked content even in notes. P1 richer diagnostics, similarity suggestions, reviewed historical solutions and feedback remain separately scoped. [Tests C7–C9](AGENTIC_WORKFLOW_TEST_SPECIFICATION.md).
