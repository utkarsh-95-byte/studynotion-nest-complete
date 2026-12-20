# React assistant and safe structured views

Phase 4C proposal · FR-FE-001–FR-FE-025, FR-UA-001, FR-UA-006–FR-UA-010, FR-AS-017, FR-AS-019. Integrate incrementally with [App.jsx](../../../src/App.jsx) and Redux. Preserve existing pages, instructor navigation, human chat, playback and conventional checkout during [parity testing](../foundation/EXISTING_APPLICATION_MIGRATION_DESIGN.md).

```text
App / AssistantProvider (inside router and Redux)
  GlobalLauncher / Panel
  /assistant / Workspace / HistorySidebar
  ViewCourse / PlayerTutor (sibling of video)
  shared Conversation / Timeline / BlockHost / Citations / AnswerFeedback
                      / Composer / Clarify / Stop / RecoveryBanner
  conventional destinations / Cart / Orders / Cases / MemorySettings
```

Propose `src/features/assistant/` for TSX views, `src/slices/assistantSlice.ts` for normalized thread, active execution, safe messages, cursor, wait, status and subscription generation by owner. [4A stream client](../foundation/STREAMING_PROTOCOL_DESIGN.md) owns the single reader and abort handles outside Redux. Composer owns unsent text and focus. Keep sensitive domain projections in short-lived scoped memory, exclude from Redux persistence, developer logs and analytics. No auth or memory migration into chat. Clear on account change, logout, expiry, deletion or revocation. New navigation changes subsequent context only.

## Closed schema registry

```ts
type ViewMap = {
  courses:{courseIds:Ref[], mode:"ranked"|"compare"}
  graph:{proofRef:Ref, graphRev:number}
  path:{planRef:Ref, version:number, mode:"plan"|"gaps"} |
       {proposalRef:Ref, version:number, mode:"diff"}
  quiz:{quizRef:Ref, version:number, mode:"attempt"} |
       {attemptRef:Ref, version:number, mode:"history"|"feedback"}
  citation:{anchorRef:Ref}
  diagnosis:{findingRefs:Ref[]}
  support:{caseRef:Ref}
  cart:{version:number}
  action:{actionRef:Ref}
  transaction:{orderRef:Ref}
  memory:{mode:"consent"|"manage"}
}
type View = {[K in keyof ViewMap]:{kind:K, props:ViewMap[K]}}[keyof ViewMap]
type Registry = {[K in keyof ViewMap]:{
  parse:(value:unknown)=>ViewMap[K],
  render:(props:ViewMap[K])=>JSX.Element
}}
```

```json
{"messageId":"message_1","blockId":"block_001","schemaRef":"view_v01","value":{"kind":"courses","props":{"courseIds":["course_01"],"mode":"ranked"}}}
```

Use as `block.data` under v1. Static exhaustive registry in `BlockHost.tsx`. Validate at FastAPI, Nest and browser. Exact keys, closed modes, 4A IDs, positive versions, arrays 1–10 unique, frame ≤32 KiB. References must be authorized result members. Resolve proofRef and findingRefs as execution-scoped projections through the inspected relay with 4B lineage checks. Resolve planRef as the saved 4B plan. A proposalRef opens a preview only. Obtain digest and baseVersion from its authorized Nest projection before deciding. Use the 4B direct acceptance route to save. Model may suggest informational kinds and slots. Only trusted application code can bind command-capable refs. Unknown schema, injection or unresolved destination gives inert placeholder. Use escaped text, constrained Markdown tokens, literal code, semantic tables, locally constructed route links and typed handlers. No HTML, dynamic import by name, script, executable markdown, arbitrary URL or handler from data.

| Entry → component | Current data and interaction |
| --- | --- |
| courses → CourseCards or CompareTable | Nest catalogue, owned flag, published price and available instructor, rating, language and duration. Show unknowns. Distinguish rationale and readiness. Resolve exact selected IDs before cart. |
| graph → PrerequisiteView, path → PathSteps | [Authorized evidence](../knowledge/GRAPHRAG_RETRIEVAL_DESIGN.md), label required vs optional, provenance, skill gaps, unknowns and text adjacency. Bound visible nodes, expand permitted neighbors. Refresh progress and prices. Compare versions and require acceptance of material edits. |
| quiz → Assessment, citation → EvidenceLink | [Tutor contract](../knowledge/ADAPTIVE_TUTOR_TECHNICAL_DESIGN.md). Player quick actions explain, summarize, quiz and prerequisites. MCQ, short and descriptive forms distinguish skipped and incorrect. Key each submission once, retain unsent answers in memory on recoverable error. Hide solutions until authorized. Show assistance, corrections, uncertain grades and revision guidance. Reauthorize timestamp/page links on click. |
| diagnosis → Checklist, support → CasePanel | Render [findings and cases](CUSTOMER_SUPPORT_TECHNICAL_DESIGN.md), preview consent, evidence, queue, history, outcome confirmation and close/reopen requests. Separate assigned operator route. |
| cart → CartSummary, action → DecisionCard, transaction → OrderTimeline | Read [Nest terms and action](HUMAN_APPROVAL_AND_RECOVERY_DESIGN.md) and independent [commerce facts](TRANSACTION_AGENT_TECHNICAL_DESIGN.md). Never render model amounts as terms. Show exact approved resources, test mode, line and total, budget, policy, expiry, refund basis and access impact. Disable stale, disconnected or duplicate submissions. Show payment, grant, refund and reconciliation separately. |
| memory → MemorySettings | [Opt-in off initially](../knowledge/MEMORY_AND_PERSONALIZATION_DESIGN.md), explain use, source and independent learning records. Inspect, correct, disable, forget or explicitly confirm clear. Show cleanup separately. |

## Stream and interaction

Create, page, switch, rename and delete threads through [4A REST](../foundation/SERVICE_INTEGRATION_CONTRACTS.md). Hydrate safe history after reload and re-fetch domain status. Apply `accepted → progress/text/block/error → clarification or approval wait → resumed progress → terminal` with optional stages and exactly one of completed, failed or cancelled. Feedback uses owned visible answers. Never expose hidden reasoning.

```text
decode bounded SSE frame and check active session, execution and generation
ignore identical duplicates, reconcile conflicts, sequence gaps or stale cursor
commit validated projection and cursor together, close reader at wait or terminal
after disconnect load authorized snapshot, discard stale protected projections
page history when required, then resume after baseSeq only if active
```

Stop sends the cancel command. Until acknowledged show pending. Disconnect only aborts reading. Distinguish quota, partial, expired rights, stale terms and unavailable AI. Offer manual catalogue, orders and cases without redispatch. On 4A wait fetch current decision state separately. Hide protected buffered text immediately on invalidation.

Keep mobile panel collapsible, preserve scroll intent and video instance, restore trigger focus on close, give dialogs keyboard escape and visible focus. Use labeled forms, error summaries, polite milestone announcements, assertive critical errors, high contrast, reduced motion and text equivalents. Batch paints independently of ordered commits. Page history, lazy-load graph, keep primary controls operable at narrow width and keyboard-only. [C10–C12 tests](AGENTIC_WORKFLOW_TEST_SPECIFICATION.md).
