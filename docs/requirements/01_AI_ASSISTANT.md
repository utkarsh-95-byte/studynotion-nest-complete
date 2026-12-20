# StudyNotion AI — Unified AI Assistant

## 1. Document Metadata

- Module ID: MOD-01
- Module Name: Unified AI Assistant
- Version: 1.0
- Requirement Status: Approved
- Implementation Status: Not Verified
- Priority: P0
- Document Type: Functional Requirement Specification

This document defines the approved functional requirements
for the Unified AI Assistant module of StudyNotion AI.

Technical architecture, API contracts, database schemas,
framework selection and implementation details will be
defined in separate technical design documents.

---

## 2. Objective

Create a centralized conversational AI interface through
which users can interact with the StudyNotion platform
using natural language.

The assistant must support conversational interaction,
contextual understanding, autonomous planning, intelligent
retrieval, specialized agent coordination and authorized
execution of platform operations.

The assistant must function as the central intelligence
layer of the platform rather than an isolated chatbot.

---

## 3. Design Principles

1. One unified assistant for all AI capabilities.
2. Automatic intent detection and agent selection.
3. Context-aware and personalized interactions.
4. Dynamic planning for complex requests.
5. Structured and interactive AI responses.
6. Secure integration with existing business services.
7. Explicit approval for sensitive operations.
8. Persistent conversation state.
9. Observable and measurable AI execution.
10. Graceful handling of failures.
11. Modular and extensible agent architecture.
12. Zero-cost development wherever possible.

---

## 4. Target Users

### 4.1 Guests

- Discover publicly available courses.
- Ask general platform-related questions.
- Receive basic course recommendations.
- Understand platform capabilities.

### 4.2 Students

- Discover and compare courses.
- Generate personalized learning roadmaps.
- Interact with course-aware AI tutors.
- Receive personalized recommendations.
- Generate quizzes and evaluate answers.
- Resolve platform and payment issues.
- Initiate authorized purchase and refund workflows.
- Manage conversations and personal AI memories.

### 4.3 Instructors (Future Scope)

- Analyze their own courses.
- Understand student engagement.
- Receive course improvement recommendations.

### 4.4 Administrators (Future Scope)

- Analyze platform activity.
- Monitor AI usage and performance.
- Investigate operational issues.

---

## 5. Functional Requirements

### FR-UA-001: Assistant Accessibility

Priority: P0

The assistant shall be accessible through:

1. A dedicated full-screen AI workspace.
2. A collapsible assistant panel across the platform.
3. A contextual AI tutor within the course player.

All interfaces shall communicate with the same underlying
AI platform while providing interface-specific context.

Requirements:

- Opening the assistant must not unnecessarily interrupt
  the user's current activity.
- The assistant panel must support opening and closing.
- Users must be able to access the dedicated AI workspace.
- Course-specific context must be available to the tutor.
- All interfaces must follow consistent conversation behavior.
- The interface must support responsive layouts.

Acceptance Criteria:

- Users can access the assistant from supported pages.
- All three interfaces use the shared AI backend.
- The course tutor receives the correct course context.
- Opening or closing the assistant does not lose conversation
  state.

---

### FR-UA-002: Conversation Management

Priority: P0 / P1

The system shall support persistent multi-turn conversations.

P0 Requirements:

- Create new conversations.
- Automatically generate conversation titles.
- Display previous conversations.
- Continue existing conversations.
- Rename conversations.
- Delete conversations.
- Persist messages across login sessions.
- Stop ongoing response generation.
- Maintain chronological message ordering.
- Isolate conversations between users.

P1 Requirements:

- Search conversation history.
- Regenerate assistant responses.
- Edit previous user messages and regenerate subsequent
  responses.

Editing or regenerating a message must not produce an
inconsistent conversation history.

Conversation persistence for guests may be session-based.

Acceptance Criteria:

- Authenticated users can resume conversations after
  logging out and logging back in.
- Multiple conversations can exist independently.
- One user cannot access another user's conversations.
- Deleted conversations are no longer accessible.
- Stopping generation terminates the active response
  without falsely reporting task completion.

---

### FR-UA-003: Intelligent Intent Detection and Routing

Priority: P0

The assistant shall automatically identify user intent
and delegate requests to appropriate specialized agents
or capabilities.

Users must not be required to manually select agents.

Supported logical capabilities:

| Intent | Responsible Capability |
|---|---|
| General platform queries | Central Assistant |
| Course search | Course Discovery Agent |
| Personalized recommendations | Course Discovery Agent |
| Learning roadmap generation | Learning Path Agent |
| Course-related doubts | Learning Tutor |
| Quiz generation | Learning Tutor |
| Payment and enrollment issues | Customer Support Agent |
| Course purchases | Transaction Agent |
| Refund requests | Transaction Agent |
| User preference management | Memory Capability |

Requirements:

- Support single-intent requests.
- Support requests containing multiple intents.
- Coordinate multiple specialized capabilities.
- Handle ambiguous and unsupported intents.
- Maintain relevant context during delegation.
- Consolidate specialized agent responses into a
  coherent user-facing response.

These are logical responsibilities and do not mandate
a separate deployed service for every capability.

Acceptance Criteria:

- Representative requests are routed to the correct
  capabilities.
- Multi-intent requests can invoke multiple capabilities.
- Users can complete tasks without manually selecting
  an agent.
- Unsupported requests receive an appropriate response.

---

### FR-UA-004: Autonomous Planning and Execution

Priority: P0

The assistant shall support dynamic decomposition and
execution of complex user requests.

Example request:

"Find the best backend development course based on
my existing skills, ensure it costs less than Rs. 1500,
and help me purchase it."

Expected execution may include:

1. Retrieve relevant student profile information.
2. Retrieve relevant user memories.
3. Identify skills and knowledge gaps.
4. Search available courses.
5. Evaluate course relevance and prerequisites.
6. Compare current prices.
7. Check existing enrollments.
8. Recommend suitable courses.
9. Present the selected course for approval.
10. Initiate checkout following explicit approval.

Requirements:

- Dynamically determine necessary tasks.
- Identify dependencies between tasks.
- Select appropriate tools and specialized agents.
- Execute independent operations where appropriate.
- Evaluate intermediate results.
- Adjust the execution plan when necessary.
- Handle incomplete or unsuccessful operations.
- Produce a consolidated final response.
- Enforce bounded execution, retry and resource limits.
- Prevent uncontrolled execution loops.

Dynamic planning must not override deterministic
business rules or authorization policies.

Acceptance Criteria:

- Complex requests can be decomposed into multiple tasks.
- Execution adapts to intermediate results.
- Multiple agents and tools can participate in one request.
- Execution stops safely when required limits are reached.
- Sensitive operations cannot bypass approval requirements.

---

### FR-UA-005: Context Awareness

Priority: P0

The assistant shall receive relevant context based on
the current page, conversation and authenticated user.

| Page | Relevant Context |
|---|---|
| Homepage | User profile and preferences |
| Course Details | Selected course information |
| Course Player | Course, lesson and progress |
| Shopping Cart | Cart items and authoritative prices |
| Student Dashboard | Enrollments and learning progress |
| AI Workspace | Conversation and authorized user context |

Requirements:

- Automatically provide relevant page context.
- Maintain context across conversation turns.
- Support references such as "this course",
  "this lesson" and "the previous recommendation".
- Retrieve additional context when required.
- Avoid providing unnecessary or sensitive information
  to the language model.
- Validate client-provided context against backend
  authorization and authoritative data.
- Prevent unauthorized access to restricted content.

Acceptance Criteria:

- The assistant understands references to the current page.
- Course-related questions use the correct course context.
- Context remains consistent across conversation turns.
- Manipulated frontend context cannot grant unauthorized
  access to resources.

---

### FR-UA-006: Structured and Interactive Responses

Priority: P0

The assistant shall support structured responses that
can be rendered as interactive frontend components.

Supported response types:

1. Markdown-formatted text.
2. Course recommendation cards.
3. Course comparison tables.
4. Interactive quizzes.
5. Personalized learning roadmaps.
6. Learning progress visualizations.
7. Source citations.
8. Transaction approval cards.
9. Suggested follow-up actions.
10. Links to relevant platform pages.
11. Error and warning messages.

Course recommendation cards may include:

- Course identifier.
- Course title.
- Description.
- Instructor.
- Rating, when available.
- Duration.
- Current price.
- Relevant skills.
- Recommendation explanation.
- View course action.
- Add to cart action.

Requirements:

- Structured responses must follow validated schemas.
- Frontend components must be selected from a supported
  component registry.
- The frontend must not execute arbitrary model-generated
  HTML or JavaScript.
- Interactive actions must invoke authorized backend APIs.
- Course and transaction data must originate from
  authoritative platform services.
- Invalid structured responses must degrade gracefully
  to a safe textual response.

Acceptance Criteria:

- Supported structured responses render correctly.
- Course cards display verified platform information.
- Interactive actions work through authorized services.
- Malformed responses do not break the frontend.
- Model-generated executable code is not directly executed.

---

### FR-UA-007: Streaming and Execution Visibility

Priority: P0

The assistant shall provide streamed responses and
meaningful execution progress.

Supported execution events should include:

- Request received.
- Request processing started.
- Intent identified.
- Agent or capability invoked.
- Retrieval started and completed.
- Tool execution started and completed.
- Approval required.
- Response generation in progress.
- Execution completed.
- Execution failed.
- Execution cancelled.

Example user-facing progress:

- Retrieving your learning profile.
- Identifying prerequisite skills.
- Searching available courses.
- Comparing suitable courses.
- Preparing recommendations.

Requirements:

- Stream generated text where supported.
- Display meaningful progress during long-running tasks.
- Support cancellation of active generation.
- Distinguish successful, failed, cancelled and
  approval-pending operations.
- Prevent duplicate UI events and responses.
- Handle interrupted connections gracefully.
- Never expose private model reasoning, internal
  chain-of-thought, credentials or sensitive tool outputs.

Cancellation must not be presented as reversal of an
already completed external operation.

Acceptance Criteria:

- Users receive incremental response content.
- Complex operations display meaningful progress.
- Users can stop ongoing generation.
- Interrupted connections do not create inconsistent state.
- Reported execution status reflects actual system state.

---

### FR-UA-008: Clarification and Ambiguity Handling

Priority: P0

The assistant shall identify when essential information
is missing or ambiguous.

Requirements:

- Ask concise and relevant clarification questions.
- Reuse information already available in conversation,
  user context or authorized memory.
- Avoid unnecessary follow-up questions.
- Make reasonable assumptions for low-risk requests.
- Communicate important assumptions where relevant.
- Never make arbitrary decisions for sensitive operations.
- Preserve the original task while collecting clarification.

Example:

User: "Buy that course for me."

If multiple courses are being discussed, the assistant
must ask which course the user intends to purchase.

Acceptance Criteria:

- Ambiguous transaction requests require clarification.
- Previously supplied information is not repeatedly requested.
- Low-risk requests can proceed without unnecessary questions.
- Clarification does not cause the original task to be lost.

---

### FR-UA-009: Human-in-the-Loop Approvals

Priority: P0

The assistant shall require explicit approval before
executing sensitive or consequential operations.

Operations requiring approval include:

- Initiating checkout.
- Submitting refund requests.
- Cancelling enrollments.
- Modifying sensitive account information.
- Other consequential actions identified in the
  security and transaction specifications.

Approval requests must display:

- Proposed action.
- Affected resource.
- Relevant amount, where applicable.
- Expected consequences.
- Current action status.
- Confirmation and cancellation options.

Requirements:

- Approvals must be bound to the authenticated user
  and specific proposed operation.
- Approval must not authorize unrelated operations.
- Expired or modified proposals require fresh approval.
- Backend authorization must be revalidated at execution.
- Duplicate approvals must not cause duplicate operations.
- Rejection must prevent the proposed action.
- Financial operations must use Razorpay test mode.
- The assistant must never collect raw payment credentials.

Acceptance Criteria:

- Sensitive actions cannot execute without valid approval.
- Rejecting an approval prevents execution.
- Repeated approvals do not duplicate transactions.
- Changed transaction details require new approval.
- Approval and execution outcomes are auditable.

---

### FR-UA-010: User Feedback

Priority: P1

Users shall be able to provide feedback on assistant
responses.

Requirements:

- Thumbs-up feedback.
- Thumbs-down feedback.
- Optional written feedback.
- Association with the corresponding conversation,
  response and execution trace.
- Persistent feedback storage.
- Support for subsequent evaluation and analysis.
- Prevent unauthorized access to feedback records.

Acceptance Criteria:

- Users can submit feedback on individual responses.
- Feedback is associated with the correct response and trace.
- Feedback can be retrieved for authorized evaluation.

---

### FR-UA-011: Failure Handling and Recovery

Priority: P0

The assistant shall gracefully handle:

- LLM provider failures.
- API rate limits.
- Network failures.
- Agent failures.
- Tool execution failures.
- Retrieval failures.
- Missing information.
- Invalid structured responses.
- Expired approvals.
- Unsupported requests.
- Partially completed tasks.

Requirements:

- Apply bounded retries where appropriate.
- Avoid automatically repeating sensitive operations
  with uncertain outcomes.
- Provide clear user-facing error messages.
- Preserve completed results wherever possible.
- Report partially completed operations accurately.
- Support safe recovery or retry where feasible.
- Record failures for observability.
- Never falsely claim that an operation succeeded.
- Never fabricate missing tool results.

Acceptance Criteria:

- Simulated provider failures produce graceful errors.
- Failed tools do not cause fabricated success responses.
- Partial execution outcomes are communicated accurately.
- Sensitive operations cannot be duplicated by retries.
- Failures are available for authorized debugging.

---

### FR-UA-012: Role-Based Capabilities

Priority: P0

Assistant capabilities must be restricted according
to authenticated user roles and resource ownership.

| Capability | Guest | Student | Instructor | Admin |
|---|---|---|---|---|
| Public course discovery | Yes | Yes | Yes | Yes |
| General platform queries | Yes | Yes | Yes | Yes |
| Personalized learning | No | Yes | No | No |
| Enrolled course tutor | No | Yes | No | No |
| Purchase and refund assistance | No | Yes | No | No |
| Own-course analytics | No | No | Future | No |
| Platform analytics | No | No | No | Future |

Requirements:

- Enforce authorization at the backend.
- Validate resource ownership before data retrieval.
- Restrict available tools based on permissions.
- Prevent cross-user conversation and memory access.
- Prevent unauthorized access to paid course materials.
- Do not rely solely on system prompts for authorization.
- Do not treat an administrator role as unrestricted
  access to private AI conversations.

Acceptance Criteria:

- Guests cannot invoke student-only operations.
- Students cannot access another student's private data.
- Unauthorized tool calls are rejected.
- Restricted course content remains protected.
- Prompt injection cannot bypass backend authorization.

---

## 6. Cross-Cutting Business Rules

BR-UA-001:
NestJS remains the authoritative backend for platform
business logic, authentication, authorization, courses,
pricing, enrollment and payments.

BR-UA-002:
The separate Python AI service is responsible for agent
coordination, retrieval, memory and AI execution.

BR-UA-003:
AI agents must interact with business operations through
approved service interfaces rather than directly modifying
business database records.

BR-UA-004:
Language model outputs must not be treated as authoritative
pricing, payment, enrollment or authorization information.

BR-UA-005:
Sensitive operations require explicit approval and
deterministic backend validation.

BR-UA-006:
AI responses must distinguish verified information from
inferences and recommendations where relevant.

BR-UA-007:
Paid course content must only be accessible to authorized
users.

BR-UA-008:
Conversation history, memory and user context must be
isolated between users.

BR-UA-009:
No paid infrastructure or API dependency may be introduced
without explicit project owner approval.

BR-UA-010:
Existing platform functionality must not be unnecessarily
removed or rewritten to introduce AI capabilities.

---

## 7. Non-Functional Expectations

Detailed measurable targets will be defined in the
Non-Functional Requirements specification.

The assistant must support:

- Secure execution.
- User data privacy.
- Modular architecture.
- Extensibility.
- Maintainability.
- Testability.
- Observability.
- Graceful failure recovery.
- Efficient token consumption.
- Bounded agent execution.
- Responsive user experience.
- Resource-conscious local development.
- Provider-independent model integration where practical.

---

## 8. Technology and Learning Objectives

This module should provide practical experience with:

- Supervisor agent pattern.
- Multi-agent orchestration.
- Intelligent agent routing.
- Autonomous planning.
- Dynamic task decomposition.
- Tool calling.
- Context engineering.
- Structured LLM outputs.
- Generative UI.
- Conversation state management.
- Streaming communication.
- Human-in-the-loop execution.
- Agent resilience.
- Role-based access control.
- LLM observability.
- Agent evaluation.
- Secure business API integration.

Potential technologies include:

- React and TypeScript.
- NestJS.
- Python and FastAPI.
- LangGraph.
- AGNO.
- LangChain.
- Langfuse.
- Mem0.
- MongoDB.
- Redis.

The final allocation of these technologies must be
decided during the architecture and technical design phases.

Avoid introducing multiple frameworks that solve the same
problem without a clear architectural justification.

---

## 9. Dependencies

The Unified AI Assistant will integrate with the
following functional modules:

- MOD-02: Intelligent Course Discovery and GraphRAG.
- MOD-03: Adaptive AI Learning Tutor.
- MOD-04: Intelligent Customer Support.
- MOD-05: Autonomous Transaction Agent.
- MOD-06: Memory and Personalization.
- MOD-07: Evaluation and Observability.
- MOD-08: AI Security.
- MOD-09: Frontend Improvements.

The assistant also depends on existing platform services
for authentication, courses, enrollments, pricing,
payments and student progress.

Existing implementation status must be verified through
a codebase audit.

---

## 10. Implementation Priorities

### P0 — Essential

- Assistant accessibility.
- Persistent conversation management.
- Intent detection and routing.
- Autonomous planning.
- Context awareness.
- Structured responses.
- Streaming and execution visibility.
- Clarification handling.
- Human approvals.
- Failure handling.
- Role-based authorization.

### P1 — Subsequent Enhancement

- Conversation search.
- Advanced conversation editing.
- Response regeneration.
- User feedback collection.

### P2 — Future Expansion

- Instructor-specific AI capabilities.
- Administrator-specific AI capabilities.

P0 indicates essential final product functionality,
not necessarily implementation in the first development
phase.

---

## 11. Scope Exclusions

The following capabilities are excluded from the initial
implementation scope:

- Voice-based AI interaction.
- Autonomous background tasks.
- Unrestricted internet browsing.
- Arbitrary code execution.
- User-created custom agents.
- Real-money autonomous transactions.
- Instructor-specific AI agents.
- Administrator-specific AI agents.

These capabilities may be reconsidered in future versions.

---

## 12. Module Acceptance Checklist

- [ ] Dedicated AI workspace is functional.
- [ ] Global assistant panel is functional.
- [ ] Contextual course tutor interface is functional.
- [ ] Conversations persist across login sessions.
- [ ] Conversations are isolated between users.
- [ ] Requests are routed to appropriate capabilities.
- [ ] Complex requests support autonomous planning.
- [ ] Multiple agents can collaborate on a request.
- [ ] Page-specific context is correctly understood.
- [ ] Structured responses render correctly.
- [ ] AI responses support streaming.
- [ ] Meaningful execution progress is displayed.
- [ ] Ongoing generation can be cancelled.
- [ ] Ambiguous requests are handled appropriately.
- [ ] Sensitive operations require explicit approval.
- [ ] Unauthorized operations are rejected.
- [ ] Duplicate transaction execution is prevented.
- [ ] Failures are communicated accurately.
- [ ] AI executions can be traced and evaluated.
- [ ] User feedback is recorded when P1 is implemented.
- [ ] Existing platform functionality remains operational.
- [ ] Relevant automated tests are implemented and passing.

---

## 13. Instructions for Implementation Agents

1. Treat this document as an approved functional
   specification, not a complete technical design.

2. Read PRODUCT_VISION.md, AGENTS.md, ARCHITECTURE.md,
   relevant technical design documents and dependent
   requirement specifications when available.

3. Inspect the existing codebase before implementation.

4. Reuse existing services and components wherever
   appropriate.

5. Do not assume that existing features are implemented
   solely because they appear in a resume or README.

6. Do not introduce unapproved business behavior,
   architecture changes or paid dependencies.

7. Do not silently remove approved requirements.

8. Identify requirement conflicts, missing dependencies
   and unresolved technical decisions.

9. Implement only the scope assigned in the current
   development task.

10. Associate implementation tasks and automated tests
    with the relevant requirement IDs.

11. Do not mark requirements as completed unless their
    acceptance criteria have been verified.

12. Document implementation decisions, limitations,
    changes and test results.

---

## 14. Pending Technical Decisions

The following decisions remain intentionally unresolved:

- Agent orchestration architecture.
- Allocation of LangGraph and AGNO responsibilities.
- Agent and tool interface contracts.
- Conversation storage schema.
- Conversation editing and branching model.
- Streaming transport and event schemas.
- Structured response schemas.
- Authentication between backend services.
- Agent state persistence mechanism.
- LLM provider and model selection.
- Retry, timeout and execution budgets.
- Quantitative performance targets.
- Deployment architecture.

These decisions must be finalized during the
architecture and technical design phases.

---

## 15. Change History

| Version | Description | Status |
|---|---|---|
| 1.0 | Initial functional requirements | Approved |

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-01, P2-03, P2-09 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `BR-UA-001`, `BR-UA-010`. Preserve verified conventional behavior and records. Require parity or an owner-approved exception before redirecting a workflow.
- `FR-UA-009`, `FR-UA-012`, `BR-UA-005`. Evaluate the domain action allowlist before presenting approval. Revalidate actor, authorized resource, exact terms and policy before executing. Material changes require fresh approval. Authorization for refunds and compensation follows MOD-05.
- `FR-UA-002`, `FR-UA-005`. The persistent personalization setting does not disable ordinary authorized session context or authoritative learning operations. Keep conversational context, personalization memory and learning records distinct.
