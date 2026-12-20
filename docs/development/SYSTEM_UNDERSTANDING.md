# StudyNotion AI System Understanding

Current snapshot after Phase 2 engineering finalization on 2026-12-20.

## Verified

The following findings come from Phase 1A–1C source inspection.

### Frontend

[`src/index.js`](../../src/index.js) mounts React, Redux and BrowserRouter. [`src/App.jsx`](../../src/App.jsx)
defines public and account-type-dependent dashboard and learning routes.
The Axios REST client uses REACT_APP_BASE_URL and defaults to Express on
port 4000. The admin view uses a separate same-origin GraphQL fetch.

### Backend selection

Root [`package.json`](../../package.json) runs Express via dev and NestJS via
dev2. [`server/index.js`](../../server/index.js) mounts Express routers and middleware. Nest uses
AppModule and injected feature services, defaults to port 5000, and exposes
overlapping REST paths plus Apollo GraphQL. Both connect to MongoDB via
Mongoose using independent configuration. No forwarding chain was found in
the examined bootstraps.

### Identity

AuthController, AuthService and Passport strategies implement
OTP-backed signup, bcrypt login, password changes, reset and JWT identity.
The SPA stores the login token in Redux and local storage. The Nest role
guard reads token role metadata. Expiration and resource authorization
gaps are documented in the Phase 1A report.

### Authoring

The instructor wizard creates a draft, adds sections and
subsections and uses course edit to publish. CourseService, SectionService
and SubsectionService write Mongoose documents and references. Cloudinary
produces media URLs and durations stored on lessons.

### Learning

ProfileService reads the current user's enrollments and calculated
progress. ViewCourse loads populated lessons and progress. VideoDetails
plays the URL and calls the completion API. RatingandreviewService checks
enrollment before adding a review and computes aggregates.

### Commerce

cartSlice stores the browser cart. studentFeaturesAPI opens the
Razorpay checkout for orders created by Nest CourseService or Express
payments.js. Both verify checkout signatures before separate enrollment,
progress and user writes. The traced paths lack authoritative local order
terms, fulfillment postconditions and durable repeat protection. Nest's
subscription flow separately updates the user expiry. Full cart reset is
a frontend follow-up after verification success.

### Account and support

SettingsAPI calls protected profile and password
handlers. ProfileService updates or deletes linked records. Express
ContactUs acknowledges the sender through Nodemailer. No persisted support
case or refund operation was found in the inspected application.

### Integrations

Nest Socket.IO stores and broadcasts course chat messages.
The captured source has no AI service, retrieval/ingestion pipeline,
model execution stream or active business job queue. The standalone
Compose Redis service is declared and the core Nest cache module is
disabled in the inspected AppModule.

### Consolidated audit evidence

Phase 1C consolidated evidence at main/07bb5187ecc51d7ce6cd1457918cd92d49ab2f4c.
The audited application paths match the 1A/1B revision. Application behavior
understanding is unchanged. The source-level gap analysis now maps all 429
requirement records, including separate conventional components, missing AI
paths, unresolved policies and quantitative criteria.

### Requirements baseline

Phase 2 checked the Phase 1 engineering gate, the clean intake revision and
all eleven module specifications against the existing 429-row audit baseline.
Application paths match the audited baseline. MOD-06 and MOD-11 have effective
scope approval under AGENTS.md §4. The draft labels remain historical evidence.
No new application behavior was verified. See the
[reconciliation](../requirements/reconciliation/REQUIREMENTS_RECONCILIATION.md).

## Planned

- The project designates NestJS as the intended business authority. A
  Python/FastAPI AI backend and React/TypeScript frontend are planned.
  The inspected frontend source paths use JavaScript/JSX.
- Graph retrieval, tutor/assessment, support cases, scoped transaction tools,
  semantic memory, evaluation/telemetry and source ingestion require work
  described in [IMPLEMENTATION_GAP_REGISTER.md](../audit/IMPLEMENTATION_GAP_REGISTER.md). MOD-06 and MOD-11
  record effective scope approval and retain draft provenance and applicable
  policy gates.
- Phase 2 revision 1 records approved scopes for compatibility, checkout and repair, synthetic test refunds, support and account actions, course rights and revocation, persistent personalization and learning evidence. Ordinary session context and authorized progress remain available independently of personalization. Evaluation suites retain independent metrics and gates. Local-first demonstration preserves a path to qualified free-tier deployment. Phase 3 authorization remains pending. [Decision register](../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals).

## Unverified

- Deployed backend selection, runtime startup, database/index state, live
  delivery/access behavior and provider configuration remain unverified.
  Express syntax checks passed in Phase 1A. Phase 1B's local Nest and React
  test commands stopped before executing cases because dependencies were
  absent. Provider mode, capture, refunds, concurrency and availability
  were not exercised.
- Phase 1C repeated the 38 Express syntax checks successfully. No
  behavioral case or runtime integration reached E3/E4. The host facts
  and WSL configuration support feasibility planning only. Provider
  entitlement, model performance, application footprint, local data quality
  and latency baselines remain unverified.
- Phase 2 rechecked Node 18 and the absence of local Jest and React Scripts
  launchers. Controlled runtime, provider terms and capacity, commercial refund and real-record retention policies, and owner learning confirmation remain open.

## Files to study

- Start with [`package.json`](../../package.json) and [`src/services/apis.js`](../../src/services/apis.js), then compare [`server/index.js`](../../server/index.js)
  with [`nest-server/src/main.ts`](../../nest-server/src/main.ts) and app.module.ts. Follow the core flows in
  [01_CORE_APPLICATION_AUDIT.md](../audit/01_CORE_APPLICATION_AUDIT.md) and the purchase/support walkthrough
  in [02_BUSINESS_AND_ENGINEERING_AUDIT.md](../audit/02_BUSINESS_AND_ENGINEERING_AUDIT.md). Use the learning
  checklist in [CODEBASE_AUDIT.md](../audit/CODEBASE_AUDIT.md) to study authority, identity
  and resource scope, commerce postconditions and evidence levels.
- Follow [the Phase 2 learning checklist](../requirements/reconciliation/REQUIREMENTS_RECONCILIATION.md#learning-checklist)
  from `FR-TA-006`, `FR-KI-019`, `FR-MP-012` and `FR-EO-017` to the matrix,
  applicable owner decisions and acceptance evidence.
