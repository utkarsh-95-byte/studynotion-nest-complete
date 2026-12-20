# StudyNotion AI — Intelligent Course Discovery and GraphRAG-powered Personalized Learning Paths

## 1. Document Metadata

- Module ID: MOD-02
- Module Name: Intelligent Course Discovery and GraphRAG-powered Personalized Learning Paths
- Version: 1.0
- Requirement Status: Approved
- Implementation Status: Not Verified
- Priority: P0
- Document Type: Functional Requirement Specification
- Approval Basis: Project owner approval of the MOD-02 functional proposal on 15 December 2026.

This document defines the approved functionality for intelligent course discovery, personalized course recommendations, educational knowledge graph modeling, prerequisite analysis, skill-gap identification and adaptive learning paths.

Reference documents:

- `project_context.md` — project objectives, scope, constraints and specification-driven development process.
- `Utkarsh_Raghuvanshi_Resume_Context.md` — professional context and intended technology targets (the supplied copy may include a filename suffix).
- `01_AI_ASSISTANT.md` — approved MOD-01 requirements and cross-cutting business rules.

This specification defines functional behavior, not final technical architecture. API contracts, database schemas, graph storage structures, model choices, framework responsibilities, infrastructure, quantitative performance targets and deployment details will be defined during subsequent design phases.

Existing implementation status and catalogue data availability have not been verified. No source-code audit has been conducted as part of this specification.

---

## 2. Objective

Create an intelligent learning recommendation and planning capability that enables students to discover courses, understand what they need to learn, evaluate their readiness and follow personalized, dependency-aware learning paths.

The system shall combine natural language understanding, hybrid information retrieval, educational knowledge graph traversal, learning-profile evidence and deterministic business validation.

The system must go beyond semantic course search or generic LLM-generated roadmaps. Learning paths shall use retrieved graph entities, relationships and course evidence to identify required skills, resolve prerequisites, reduce redundant learning and respect student constraints.

MOD-02 shall operate through the Unified AI Assistant. It shall not introduce an independent conversational assistant or require students to manually select agents.

The module is intended to demonstrate genuine GraphRAG, recommendation systems, advanced retrieval and graph-based reasoning capabilities that complement the workflow automation and enterprise agent integration experience demonstrated by AI Invoice Auditor.

---

## 3. Design Principles

1. One Unified AI Assistant for all conversational AI interactions.
2. Natural language discovery alongside existing catalogue navigation.
3. Hybrid retrieval combining sparse and dense search, rank fusion and reranking.
4. Personalized recommendations based on relevant learning evidence rather than popularity alone.
5. Graph-grounded prerequisite and skill-gap analysis.
6. Dependency-aware learning path generation and validation.
7. Clear separation of verified facts, self-reported knowledge and AI inferences.
8. Explainable recommendations with traceable supporting evidence.
9. Respect for student goals, budget, time, preferences and existing enrollments.
10. Preservation of student control over saved learning plans and purchases.
11. Secure access to user information and course content.
12. Graceful degradation when retrieval, graph or model capabilities fail.
13. Measurable retrieval, graph and recommendation quality.
14. Zero-cost development wherever possible; no paid dependencies without explicit project owner approval.
15. Avoid unnecessary technology duplication and preserve existing platform functionality.

---

## 4. Target Users

### 4.1 Guests

- Search the public course catalogue using natural language.
- Apply topic, difficulty, duration, price and other available search criteria.
- Receive basic recommendations and compare public courses based on current request criteria.
- Receive public information about course prerequisites.

Guests shall not have access to persistent student learning profiles, private learning history, personalized readiness assessments or saved personalized learning paths.

### 4.2 Students

- Discover and compare courses based on learning goals and personal constraints.
- Review and correct their declared skills and learning preferences.
- Receive personalized recommendations using authorized learning-profile evidence.
- Analyze course readiness and direct or indirect prerequisites.
- Identify skill gaps for selected goals.
- Generate, save, manage and adapt learning roadmaps.
- Track learning progress and review proposed plan changes.
- View supporting evidence and explanations.
- Request purchase assistance through MOD-05, subject to the approval and authorization rules of MOD-01.

### 4.3 Instructors and Administrators

Instructors and administrators may use public course discovery and comparison, consistent with MOD-01 role-based capabilities. Personalized learning functionality is student-only.

Instructor-specific analytics, administrator-specific AI agents and dedicated AI-driven course authoring are outside the initial scope.

Maintaining catalogue-derived knowledge and validating graph relationships are product data maintenance responsibilities; they do not require a separate instructor or administrator AI agent.

---

## 5. Functional Requirements

### FR-CD-001: Natural Language Course Discovery

Priority: P0

The system shall allow users to search the StudyNotion course catalogue using conversational requests without requiring exact course names, keywords or categories.

Example requests:

- "Find beginner-friendly backend development courses."
- "Show Python courses under Rs. 1000."
- "Find courses covering authentication, databases and REST APIs."
- "Find a course similar to this one but more advanced."
- "Show LangGraph courses that do not repeat basic Python."
- "Find courses I can complete within 30 days."

Requirements:

- Understand topic, learning objective, skill level, difficulty, duration, budget, exclusions and other supported catalogue criteria.
- Interpret references to the current course, previous results and conversation context through MOD-01.
- Distinguish strict constraints from flexible preferences. For example, a maximum budget is strict unless the student explicitly relaxes it.
- Reuse previously supplied context rather than repeatedly requesting the same information.
- Ask concise clarification questions when a material ambiguity cannot be resolved safely.
- Retrieve only eligible catalogue courses for new recommendations.
- Present verified course information using structured recommendation cards and links supported by MOD-01.
- Report missing course information explicitly; do not assume unknown duration, level, rating or price.
- Preserve existing non-AI course discovery functionality.

Acceptance Criteria:

- A user can retrieve relevant courses with exact terminology and with natural language paraphrases.
- A follow-up request such as "only beginner courses" refines the preceding search while preserving unchanged constraints.
- No course violating a strict price or other verifiable constraint appears as an eligible result.
- Courses with unknown values needed to verify a strict constraint are not represented as confirmed matches.
- Guests can discover public courses without authentication.
- No-result queries produce an accurate explanation and, where appropriate, clearly labeled alternative suggestions rather than fabricated results.

---

### FR-CD-002: Hybrid Retrieval and Reranking

Priority: P0

The system shall support hybrid course retrieval to improve relevance beyond exact keyword search or dense vector similarity alone.

Requirements:

1. Sparse retrieval for exact terms, course titles, technologies, abbreviations and keyword relevance.
2. Dense retrieval for semantic similarity, learning intent and conceptually related content.
3. Reciprocal Rank Fusion (RRF) to combine sparse and dense retrieval rankings.
4. Reranking of shortlisted candidates to improve final relevance.
5. Metadata filtering and authoritative business validation for eligibility and strict constraints.
6. Integration of personalization and graph-derived relevance where applicable.

The precise filter ordering, index implementation, candidate limits and model selection remain technical design decisions.

Additional requirements:

- Use eligible course metadata and curriculum information as retrieval evidence.
- Preserve stable course identifiers and source references throughout retrieval and ranking.
- Deduplicate results referring to the same course.
- Do not allow relevance or personalization scores to override eligibility or strict business constraints.
- Support controlled fallback to available retrieval methods when one retrieval component fails.
- Expose sufficient retrieval and ranking evidence for authorized tracing and evaluation through MOD-07.
- Avoid repeatedly processing unchanged catalogue data unnecessarily.

Acceptance Criteria:

- Exact technology queries retrieve relevant matching terminology in the controlled evaluation catalogue.
- Semantic queries retrieve relevant courses even without exact keyword overlap.
- Both sparse and dense results participate in the hybrid retrieval path when available.
- RRF and reranking are exercised and distinguishable in execution traces or evaluation outputs.
- Duplicate candidate references do not become duplicate recommendations.
- Final results respect publication status, access rules and strict constraints.
- Failure of an optional retrieval component produces an accurate degraded result or a clear failure, not invented search results.
- Evaluation fixtures permit dense-only, sparse-only, hybrid and reranked results to be compared under equivalent conditions.

---

### FR-CD-003: Personalized Course Recommendations

Priority: P0

The system shall recommend courses suitable for an authenticated student's learning objective, current knowledge, progress and preferences.

Requirements:

- Use relevant declared skills, available proficiency evidence, learning goals, budget, study time and preferred difficulty.
- Consider existing enrollments and completed or in-progress courses before recommending additional purchases.
- Identify courses that address important knowledge gaps or prepare the student for a target course.
- Avoid unnecessary introductory material and redundant course recommendations where reliable evidence supports doing so.
- Account for prerequisites and difficulty progression.
- Distinguish new courses to purchase from suitable courses already owned by the student.
- Explain why each personalized recommendation is relevant and identify material limitations.
- Support cold-start students using available request information and minimal clarification.
- Do not treat public basic recommendations for guests as persistent personalization.

Acceptance Criteria:

- Given a controlled catalogue, beginner and advanced student profiles with the same goal receive appropriately differentiated recommendations.
- A suitable enrolled course is identified as already owned and considered before suggesting an overlapping purchase.
- Missing prerequisites are disclosed when recommending advanced learning resources.
- Students with no learning history can receive useful recommendations using declared goals and skills.
- Recommendation explanations reference the student's actual authorized context and relevant course evidence.
- No other student's private information is used or exposed.

---

### FR-CD-004: Intelligent Course Comparison

Priority: P0

The system shall support conversational comparison of two or more identifiable courses.

Comparison dimensions, when available and relevant, shall include:

| Dimension | Purpose |
|---|---|
| Current price | Affordability |
| Duration | Time commitment |
| Difficulty | Suitability |
| Prerequisites | Readiness |
| Skills and concepts covered | Learning relevance |
| Content overlap | Avoid unnecessary repetition |
| Rating and instructor | Available catalogue information |
| Learning-goal alignment | Personalized suitability for authenticated students |
| Enrollment status | Avoid redundant purchases for authenticated students |

Requirements:

- Resolve course references from the current page or conversation.
- Clarify ambiguous course identities when necessary.
- Compare verified attributes using consistent units and meaningful criteria.
- Clearly mark unknown, unavailable or inferred comparison attributes.
- Use only public criteria for guest comparisons.
- Explain trade-offs and why a course fits a specific objective rather than declaring a universal best course.
- Render comparison tables and course links through MOD-01 structured responses.

Acceptance Criteria:

- A user can select or refer to courses and obtain a comparison using verified attributes.
- Students with different objectives receive appropriate goal-specific comparison explanations.
- Missing ratings or durations are shown as unavailable, not fabricated.
- Overlapping and complementary skill coverage is identified when supported by course evidence.
- An ambiguous course reference is clarified rather than silently resolved to an unrelated course.

---

### FR-CD-005: Student Learning Profile

Priority: P0

The system shall obtain and use an authorized learning profile for each student requesting personalized discovery or learning path generation.

The conceptual profile may include:

| Information | Evidence or source |
|---|---|
| Existing skills | Student declaration and available assessments |
| Skill proficiency | Self-assessment, tutor assessment and supported inference |
| Completed courses | Authoritative platform records |
| Ongoing courses | Enrollment records |
| Learning progress | Authorized progress records |
| Weak concepts | MOD-03 assessment evidence when available |
| Career and learning goals | Student conversation and MOD-06 |
| Available study time | Student preferences or current request |
| Budget | Student preferences or current request |
| Preferred difficulty | Student preferences |
| Previous recommendations | Authorized conversation and learning history |

Requirements:

- Distinguish proficiency from the source, reliability and availability of its supporting evidence.
- Support qualitative proficiency levels such as beginner, intermediate, advanced and unknown; distinguish explicitly absent knowledge from unknown knowledge.
- Treat course completion as evidence of exposure or progress, not automatic mastery of every covered skill.
- Treat self-reported knowledge and AI-inferred knowledge as distinct from assessment-supported knowledge.
- Handle contradictory evidence without confidently overstating proficiency.
- Allow students to correct declared skills and preferences; do not overwrite authoritative completion or assessment records through conversational claims.
- Prioritize relevant current-request constraints without silently rewriting long-term preferences.
- Ask only for missing information that materially affects the requested recommendation or plan.
- Consume MOD-06 personalization capabilities rather than creating an independent general-purpose long-term memory system.
- Support the core functionality using declared skills and authorized platform records before MOD-03 and MOD-06 integrations are available.

Acceptance Criteria:

- A student's declared Python knowledge can influence recommendations without being represented as an independently verified assessment result.
- A completed course does not automatically mark every associated skill as mastered.
- Unknown proficiency is distinguished from a declared lack of knowledge.
- A student can correct their own declared information and receive updated recommendations.
- Conflicting evidence results in an appropriate uncertainty explanation or clarification.
- The system does not request an unnecessary full onboarding questionnaire before course discovery.
- Guest and cross-user requests cannot retrieve a private learning profile.

---

### FR-CD-006: Educational Knowledge Graph

Priority: P0

The system shall support an educational knowledge graph that represents courses, skills, concepts, learning objectives, technologies and their meaningful relationships.

The graph shall support graph-based discovery, direct and indirect prerequisite retrieval, skill-gap identification and learning path generation.

#### 5.6.1 Conceptual Entities

| Entity | Meaning | Example |
|---|---|---|
| Course | Catalogue learning resource | FastAPI Masterclass |
| Skill | Practical capability | Backend development |
| Concept | Individual knowledge topic | Dependency injection |
| Learning Goal | Desired learning outcome | Build AI applications |
| Career Role | Target professional objective | Agentic AI Engineer |
| Technology | Language, framework or tool | LangGraph |
| Learning Unit | Course section or lesson, where suitable data exists | API authentication |

These are conceptual domain entities, not finalized Neo4j labels, database schemas or storage contracts. The student learning profile may be associated with graph entities through authorized application context; storing private student data in the shared graph is not a requirement.

#### 5.6.2 Conceptual Relationships

| Relationship | Meaning | Example |
|---|---|---|
| TEACHES | Course develops a skill or technology capability | FastAPI course TEACHES backend APIs |
| COVERS | Learning unit covers a concept | API lesson COVERS HTTP |
| REQUIRES | A learning item has a prerequisite | FastAPI REQUIRES Python fundamentals |
| BUILDS_ON | Advanced knowledge builds on foundational knowledge | Advanced Python BUILDS_ON basic Python |
| RELATED_TO | Concepts or skills are meaningfully associated | REST APIs RELATED_TO HTTP |
| PART_OF | Concept or skill belongs to a broader capability | Authentication PART_OF backend development |
| USES | Course or learning capability uses a technology | LangGraph course USES Python |
| RELEVANT_TO | Skill or technology is relevant to a goal | GraphRAG RELEVANT_TO AI application development |
| REQUIRES_SKILL | Goal or role requires a skill | AI Engineer REQUIRES_SKILL Python |
| CONTAINS | Course contains an available learning unit | FastAPI course CONTAINS API authentication lesson |

Relationship names are illustrative. Technical design shall formalize direction, permitted entity types, semantics and constraints.

Requirements:

- Support canonical identities and aliases for skills, concepts and technologies.
- Distinguish mandatory prerequisites from recommended background and optional associations.
- Preserve the relationship's source and verification status where applicable.
- Support multiple courses teaching the same skill and courses covering multiple skills.
- Support direct and multi-hop traversal of relevant dependency relationships.
- Do not treat RELATED_TO, USES or RELEVANT_TO as mandatory prerequisites merely because entities are connected.
- Detect invalid or circular dependency structures and prevent them from producing invalid learning sequences.
- Keep graph-derived facts distinguishable from current authoritative catalogue information.
- Bound graph retrieval and expansion to relevant entities and relationships.

Example: A goal may require agent orchestration; a relevant course may teach LangGraph; that course may require Python fundamentals. Traversal shall be able to retrieve the prerequisite even when the user's query never mentions Python.

Acceptance Criteria:

- A representative graph can associate goals, required skills, courses and relevant prerequisites.
- Aliases such as JavaScript and JS resolve to the intended canonical skill without merging unrelated concepts such as Java and JavaScript.
- Multiple courses can be retrieved through shared skill relationships.
- A controlled multi-hop query retrieves the expected indirect prerequisites.
- Non-prerequisite associations do not create mandatory ordering constraints.
- Verified and inferred relationships remain distinguishable.
- Cyclic or invalid dependency data does not lead to infinite traversal or an invalid roadmap.

---

### FR-CD-007: Knowledge Graph Population and Synchronization

Priority: P0

The system shall support creation, validation and maintenance of the educational knowledge graph using a curated educational taxonomy and AI-assisted extraction.

Requirements:

- Begin with a small curated skill and concept taxonomy and a representative course catalogue.
- Use available authorized course titles, descriptions, published learning outcomes, curriculum metadata and explicitly stated prerequisites as evidence.
- Extract candidate skills, concepts and relationships using AI where appropriate.
- Normalize aliases and resolve duplicate entities without collapsing distinct concepts.
- Associate relevant courses with skills and learning goals.
- Preserve provenance and verification status for material extracted or curated relationships.
- Validate candidate graph relationships before treating them as established mandatory dependencies.
- Distinguish AI-suggested relationships from reviewed or explicitly supported relationships.
- Support updating graph and retrieval information after relevant catalogue changes.
- Exclude deleted, unpublished or otherwise unavailable courses from new recommendations; flag affected saved plans during reassessment.
- Avoid unnecessary reprocessing of unchanged information and duplicate entities during repeated updates.
- Provide an authorized means to correct inaccurate graph information without requiring a dedicated administrator or instructor AI agent.
- Protect restricted curriculum and paid course content throughout extraction, indexing, graph storage and retrieval.
- Do not assume transcripts, detailed learning units, explicit prerequisites or other metadata already exist in the platform; use available evidence and document gaps after the codebase audit.

Synchronization is catalogue data maintenance, not an autonomous background learning agent. The triggering mechanism, ingestion pipeline and review interface will be decided during technical design.

Acceptance Criteria:

- Representative courses populate associated skills and relationships from available evidence.
- Reprocessing unchanged input does not create duplicate canonical entities or duplicate equivalent relationships.
- Extracted candidate prerequisites retain provenance and are not silently treated as verified facts.
- Correcting a course's skill or prerequisite metadata updates relevant discovery and graph behavior after synchronization.
- A deleted or unpublished course is excluded from eligible new recommendations even when a stale retrieval record exists.
- Restricted learning materials are not exposed through the public graph or retrieval outputs.
- An incomplete catalogue or failed extraction produces an explicit data gap rather than invented authoritative curriculum information.

---

### FR-CD-008: Intelligent Prerequisite Analysis

Priority: P0

The system shall analyze whether a student is prepared to start a selected course, skill or learning stage by evaluating relevant prerequisites against authorized learning-profile evidence.

Requirements:

- Identify direct prerequisites and relevant transitive prerequisites using the educational knowledge graph.
- Distinguish mandatory prerequisites, recommended background and optional related knowledge.
- Compare prerequisite expectations with the student's available skill evidence and target proficiency.
- Present prerequisite readiness using understandable statuses such as satisfied, requires review or improvement, missing and unknown.
- Explain the evidence supporting each readiness status.
- Recommend relevant preparatory learning resources when prerequisites are not satisfied.
- Disclose incomplete graph coverage or uncertain prerequisites.
- Detect cycles and avoid invalid dependency conclusions.
- Treat prerequisite advice as learning guidance, not a new platform purchase or enrollment restriction.
- Preserve any existing authoritative enrollment restrictions if present.

Acceptance Criteria:

- A student who declares knowledge of Python but no tool-calling experience receives appropriately differentiated prerequisite statuses for an advanced agent course.
- A controlled dependency chain identifies the indirect prerequisite in addition to the direct one.
- An unknown skill is not labeled as definitely absent.
- Recommended background is not presented as a mandatory prerequisite.
- A circular dependency is detected and the affected readiness conclusion is withheld or qualified.
- A student can still request purchase assistance for an advanced course despite an advisory readiness warning, subject to existing platform rules and MOD-05 approvals.

---

### FR-CD-009: Skill-Gap Identification

Priority: P0

The system shall identify the difference between a student's available learning-profile evidence and the skills required for a selected learning goal or career objective.

Requirements:

- Resolve the requested objective to relevant graph goals, roles, skills and concepts.
- Retrieve associated skill requirements, relevant proficiency expectations and prerequisite relationships where available.
- Identify skills already sufficiently known, skills requiring improvement, missing skills, skills with unknown proficiency and optional skills.
- Prioritize gaps according to goal relevance and prerequisite dependencies.
- Distinguish a gap in student knowledge from a gap in available evidence or catalogue coverage.
- Explain important skill gaps using the profile evidence and graph relationships.
- Avoid inventing numeric mastery scores or presenting qualitative estimates as validated measurements.
- Allow students to correct relevant declared information and reevaluate the analysis.
- Provide the gap analysis to the Learning Path Agent as an input to roadmap generation.
- Do not promise professional certification, employability or mastery merely from covering a graph-defined learning goal.

Acceptance Criteria:

- For a controlled goal requiring Python, APIs and RAG, the output identifies which skills are satisfied, insufficient, missing or unknown based on the supplied profile.
- Optional skills are distinguishable from required skills.
- A skill required by the objective but absent from the course catalogue remains visible as a coverage gap.
- Changing declared knowledge or available assessment evidence changes the corresponding gap analysis appropriately.
- Explanations are traceable to retrieved goal relationships and actual authorized profile evidence.

---
### FR-CD-010: GraphRAG-powered Personalized Learning Paths

Priority: P0

The system shall generate a personalized, dependency-aware learning path for an authenticated student using graph-derived evidence, relevant course information and the student's authorized learning profile.

The learning path must be grounded in actual graph retrieval. Merely storing course data in Neo4j while generating an unrelated roadmap from an LLM prompt does not satisfy this requirement.

#### 5.10.1 Conceptual Workflow

1. Interpret the target learning goal, skill or career objective.
2. Retrieve relevant learning-profile evidence and request constraints.
3. Resolve the goal to relevant graph entities.
4. Retrieve required skills, concepts and direct and indirect prerequisite relationships.
5. Identify skill gaps and determine what learning is already sufficiently supported by evidence.
6. Discover suitable courses through graph relationships and hybrid retrieval.
7. Select and order learning resources based on dependency relationships, skill coverage, existing enrollments, overlap, cost and estimated effort.
8. Validate course identifiers, current availability, required learning order and strict constraints.
9. Generate a structured, explainable roadmap with supporting graph and catalogue evidence.
10. Present limitations and offer relevant next actions through the Unified AI Assistant.

These are logical functional steps, not a mandated orchestration architecture or execution order for every internal operation.

#### 5.10.2 Learning Path Content

A generated path shall include, where relevant and available:

- Target objective and relevant student assumptions.
- Ordered learning stages or milestones and their intended outcomes.
- Required and optional skills or concepts for each stage.
- Recommended courses with verified identifiers, links and current availability.
- Existing enrolled courses that can be reused.
- Prerequisites, required ordering and explanations for important dependencies.
- Estimated study effort, duration and schedule based on the student's available time.
- Estimated total additional purchase cost based on authoritative available prices.
- Missing or uncertain knowledge and catalogue coverage gaps.
- Supporting graph relationships and relevant source references.
- Next actions, such as viewing a course, saving a path or requesting a revision.

#### 5.10.3 Learning Path Validation and Optimization

Requirements:

- Respect verified mandatory learning dependencies and include preparatory stages where necessary.
- Treat sufficiently supported existing knowledge as a possible satisfied prerequisite; label assumptions and uncertain evidence.
- Ensure a course that contains its own prerequisites covers those topics before dependent content when known; otherwise disclose uncertainty about internal sequencing.
- Avoid redundant courses where sufficient overlapping coverage is available through existing or selected courses.
- Consider cost, study effort, difficulty progression and goal coverage without claiming mathematically optimal results unless justified.
- Respect explicit budget and deadline constraints; distinguish course video duration from estimated total learning effort.
- Calculate estimated incremental purchase cost from distinct courses that the student does not already own or have authorized access to.
- Do not present a plan as verified to meet a strict constraint if material price or effort information is missing.
- Include important target skills even when no corresponding platform course exists; clearly mark these steps as catalogue coverage gaps or independent learning requirements.
- Do not invent external courses, links, prices or unavailable StudyNotion resources to fill gaps.
- If no complete feasible plan exists, provide the feasible portion, explain unmet constraints and offer explicitly labeled alternatives requiring user acceptance of changed constraints.
- Validate mandatory dependency ordering and strict business constraints using deterministic checks; do not rely solely on generated LLM output.
- Bound graph traversal, candidate exploration and agent execution.
- Support clarification and revision through the existing conversation.

P0 requires one suitable validated path or an accurately reported partial/infeasible outcome. Multiple optimized alternatives are P1 under FR-CD-015.

Acceptance Criteria:

- A roadmap trace demonstrates the use of actual retrieved graph entities and relationships that support the selected learning stages.
- A controlled indirect prerequisite not explicitly mentioned in the user request is included or correctly marked as already satisfied based on evidence.
- All mandatory prerequisites of a plan reported as valid are satisfied before dependent stages, including prerequisites already met by the student.
- A cyclic prerequisite graph does not produce a falsely validated plan.
- An existing owned course can be reused without counting its purchase price as new expenditure.
- Duplicate course references are not counted multiple times in the cost estimate.
- An unaffordable or unrealistic plan is not falsely presented as satisfying the student's budget or deadline.
- A skill without an available course remains visible with an explicit coverage limitation.
- Unknown or unavailable course facts are not fabricated.
- The resulting path can be rendered using the structured roadmap response supported by MOD-01.

---

### FR-CD-011: Learning Path Management and Persistence

Priority: P0

Authenticated students shall be able to manage persistent personalized learning paths beyond the original assistant conversation.

Requirements:

- Save a generated learning path through an explicit user action or request.
- View saved learning paths through the Unified AI Assistant and a dedicated saved-roadmap dashboard.
- Maintain multiple independent learning paths for different objectives.
- Reopen saved paths across login sessions.
- Rename and delete owned learning paths.
- Request regeneration or modification of goals, declared knowledge, budget, available study time and other applicable plan constraints.
- Preserve the current saved path until the student accepts a materially revised version.
- Preserve valid previously completed learning and authoritative course progress during revisions.
- Distinguish planned, available-to-start, prerequisite-pending, in-progress and completed stages, as supported by available evidence.
- Distinguish a student's manual stage-completion declaration from authoritative platform course completion or assessment-supported mastery.
- Prevent access to another student's saved paths.
- Treat saving a plan as a planning action, not as a purchase, enrollment or payment commitment.
- Revalidate relevant current course information when a saved path is opened or reassessed; retain the saved plan and identify changes rather than silently replacing it.

Acceptance Criteria:

- A student can save a generated path and retrieve it after logging out and back in.
- Multiple saved paths can be managed independently.
- Renaming or deleting one owned path does not affect another path, enrollment or course-completion record.
- An unauthorized student cannot read or modify another student's path.
- A rejected revision leaves the existing saved path unchanged.
- A manual milestone update is not misrepresented as verified course completion or skill mastery.
- Saving or deleting a roadmap does not initiate any financial or enrollment operation.

---

### FR-CD-012: Adaptive Learning Path Updates

Priority: P0

The system shall support reassessment and adaptation of saved learning paths when relevant student information or course information changes.

Adaptation shall be interaction-driven in P0: the system reassesses relevant information when the student accesses or interacts with the roadmap or explicitly requests a reassessment. Autonomous scheduled background learning agents are excluded.

| Change or event | Expected adaptation |
|---|---|
| Course completion | Update verified progress and reconsider upcoming steps |
| Assessment-supported improvement or mastery | Reevaluate whether redundant learning can be skipped |
| Weak assessment results | Suggest relevant revision or foundational study |
| Declared external learning | Reevaluate relevant skills with appropriate evidence labels |
| Budget change | Reevaluate required unpurchased courses and additional estimated cost |
| Study availability change | Recalculate estimated schedule and effort distribution |
| Learning goal change | Reevaluate target skills and remaining plan relevance |
| Course unavailable | Flag the affected step and propose an eligible alternative if available |
| Price change | Refresh cost estimates and disclose any strict budget conflict |

Requirements:

- Consume authoritative course progress and enrollment information and available tutor assessment evidence.
- Refresh relevant learning-profile information through MOD-06 when available.
- Distinguish routine factual progress refresh from a material change to the learning plan.
- Preserve the original plan and present a meaningful summary of proposed changes before replacing it with a materially revised plan.
- Explain why courses or stages are added, removed, replaced, reordered or rescheduled.
- Preserve completed learning records; do not erase historical progress because a goal or plan changed.
- Allow the student to accept or reject a proposed revision.
- Validate a revised path using the same dependency, eligibility and strict-constraint rules as a newly generated path.
- Do not initiate purchases, enrollments or refunds during adaptation.
- Support declared skills and existing platform progress when dependent AI tutor or memory features are not yet available.

Acceptance Criteria:

- A completed course updates the corresponding progress when the relevant plan is accessed or reassessed.
- New assessment evidence can change a proposed subsequent stage without automatically granting unrelated mastery.
- A new budget or availability constraint produces a revised feasible plan or a clear explanation of infeasibility.
- An unavailable recommended course is flagged and is not presented as currently purchasable.
- Meaningful changes require student acceptance before replacing the saved plan.
- Rejected changes leave the saved plan intact.
- Completed course records remain unaffected by roadmap revision.
- No autonomous background learning agent is required for the P0 adaptation workflow.

---

### FR-CD-013: Explainable and Grounded Recommendations

Priority: P0

The system shall explain important course recommendations, prerequisite assessments, skill-gap conclusions and learning-path decisions using relevant supporting evidence.

Requirements:

- Explain why a course is suitable for the student's objective and which skills or gaps it addresses.
- Identify important prerequisite relationships and why a learning stage precedes another.
- Include concise graph-derived relationship paths or source references where relevant.
- Reference verified course metadata and available curriculum evidence rather than inventing catalogue facts.
- Distinguish verified platform information, curated or verified graph relationships, self-reported knowledge, assessment-supported knowledge and AI-inferred information.
- Disclose incomplete evidence, uncertain dependencies, catalogue gaps and degraded retrieval modes when they affect the result.
- Provide authorized citations or links to supporting material without exposing restricted course content or private student information.
- Avoid unsupported mastery predictions, employability guarantees or arbitrary confidence scores presented as measured probabilities.
- Do not reveal private model reasoning, hidden prompts, credentials or sensitive tool outputs.
- Preserve supporting evidence for authorized evaluation and execution tracing through MOD-07.

Acceptance Criteria:

- A personalized course recommendation identifies at least one relevant supporting course fact or graph relationship and explains its connection to the student's goal or gap.
- A roadmap dependency explanation is supported by retrieved graph evidence rather than an invented relationship.
- An inferred prerequisite is labeled appropriately and is not represented as an independently verified fact.
- A missing source or stale relationship does not generate a fabricated citation.
- A guest cannot retrieve paid lesson content through an explanation or graph citation.
- A user-facing explanation provides concise evidence without revealing internal chain-of-thought.

---

### FR-CD-014: Learning Path Visualizations and Structured Responses

Priority: P0

The system shall present course discovery and learning-path outputs using the validated structured response capabilities of MOD-01 and relevant frontend components under MOD-09.

Supported functional presentations shall include:

1. Course recommendation cards.
2. Course comparison tables.
3. Prerequisite readiness summaries.
4. Skill-gap summaries or qualitative proficiency visualizations.
5. Ordered learning roadmaps with stages and dependency explanations.
6. Learning progress indicators and available milestone statuses.
7. Estimated additional cost and study effort summaries.
8. Source references, uncertainty notices and relevant next actions.

Requirements:

- Allow users to understand what to learn next, why it is needed and which dependencies remain unresolved.
- Provide verified course links and applicable view-course or add-to-cart actions through authorized platform services.
- Present existing enrollment status where relevant to an authenticated student.
- Clearly distinguish estimated values, unknown information and unavailable courses.
- Render qualitative skill evidence without manufacturing numerical proficiency measurements.
- Support responsive and accessible presentation consistent with the Unified AI Assistant.
- Do not execute arbitrary model-generated HTML or JavaScript.
- Validate structured responses and fall back safely to readable textual output if rendering fails.
- Integrate saved-roadmap management with the dedicated dashboard without introducing a separate assistant or duplicated conversation system.

P0 requires usable roadmap and progress visualizations. Full interactive exploration of the educational knowledge graph is P1 under FR-CD-017.

Acceptance Criteria:

- Supported recommendation cards, comparisons, readiness summaries and roadmaps render correctly for representative valid responses.
- Roadmap stages display meaningful order, dependencies, estimated effort and applicable progress states.
- Missing price, duration or skill evidence is visibly identified.
- Course actions use actual authorized platform resources and cannot bypass transaction approval rules.
- Invalid structured output degrades to a safe textual response without breaking the frontend.
- The same logical discovery and learning-path capabilities are accessible through the Unified AI Assistant.

---

### FR-CD-015: Multiple Alternative Learning Paths

Priority: P1

The system should support generating and comparing alternative validated learning paths for the same objective.

Potential optimization preferences include:

- Minimum additional purchase cost.
- Shortest feasible learning duration.
- More comprehensive relevant skill coverage.

Requirements:

- Respect the same mandatory prerequisites and strict constraints for every path presented as feasible.
- Identify trade-offs in cost, study effort, required skills and course coverage.
- Clearly label infeasible or partial alternatives rather than silently relaxing constraints.
- Allow the student to select and save a preferred alternative.
- Avoid claiming global optimality without supporting evidence.

Acceptance Criteria:

- A representative catalogue with different valid learning options produces meaningfully distinct alternatives when available.
- Each feasible alternative passes dependency and strict-constraint validation.
- The comparison explains material trade-offs.
- Selecting an alternative does not automatically purchase courses or modify a saved plan without the student's requested action.

---

### FR-CD-016: Learning Path and Recommendation Feedback

Priority: P1

The system should support collecting feedback on course recommendations and learning paths using the feedback and evaluation capabilities of MOD-01 and MOD-07.

Requirements:

- Allow students to provide positive or negative feedback and optional written feedback.
- Associate feedback with the relevant recommendation, roadmap or response and execution trace where available.
- Distinguish feedback from verified learning progress and assessment evidence.
- Allow authorized evaluation of feedback and recommendation quality.
- Do not silently change student proficiency or retrain models based solely on feedback.
- Isolate student feedback and enforce authorization.

Acceptance Criteria:

- Feedback is associated with the intended recommendation or learning path.
- Authorized evaluation can retrieve relevant feedback and its associated execution information.
- Feedback does not alter verified course progress or skill mastery without supporting evidence.
- Unauthorized feedback access is rejected.

---

### FR-CD-017: Interactive Knowledge Graph Exploration

Priority: P1

The system should allow students to explore a relevant, bounded portion of the educational knowledge graph associated with a course, skill or learning objective.

Requirements:

- Visualize relevant skills, concepts, courses and prerequisite relationships.
- Distinguish mandatory prerequisites, optional relationships and inferred or uncertain links.
- Allow focused exploration of neighboring relevant concepts and their eligible course associations.
- Present appropriate relationship evidence or explanations.
- Restrict access to authorized and publicly disclosable graph information.
- Avoid loading the entire graph or performing unbounded expansion.

Acceptance Criteria:

- A student can inspect a course or skill and explore a relevant prerequisite subgraph.
- Relationship types and uncertainty are distinguishable in the visualization.
- Exploring the graph cannot expose another student's profile or restricted lesson content.
- A large or cyclic graph does not cause uncontrolled expansion.

---

### FR-CD-018: Collaborative Filtering

Priority: P2 — Future Expansion

Collaborative filtering may be evaluated in a future version if the platform accumulates sufficient meaningful and appropriately authorized student interaction data.

This is not a required P0 or P1 implementation. The initial system shall prioritize content-based, profile-based and graph-grounded recommendations.

Future evaluation should consider data sufficiency, cold-start limitations, privacy, bias and measurable improvement over the initial recommendation approach.

No collaborative filtering implementation is required for MOD-02 initial acceptance.

---

## 6. Cross-Cutting Business Rules

BR-CD-001:
Only valid, publicly available catalogue courses may be presented as eligible new course recommendations. Existing enrolled resources may be considered only when the student's authorized access is confirmed; unavailable courses in saved plans shall be flagged.

BR-CD-002:
NestJS remains authoritative for authentication, authorization, course identity, catalogue state, pricing, enrollment, payment and applicable platform progress records. Retrieval indexes and the knowledge graph do not override current business data.

BR-CD-003:
Every actual StudyNotion course recommendation shall reference a verified platform course identifier. Illustrative or unavailable learning resources must not be represented as purchasable courses.

BR-CD-004:
Explicit strict constraints shall not be silently relaxed. Alternatives that change budget, duration, difficulty or another strict requirement must be clearly identified and require the user's acceptance before being treated as the revised request.

BR-CD-005:
Missing course information, student proficiency, graph relationships, tool results and learning outcomes must not be fabricated. Unknown information shall be identified as unknown.

BR-CD-006:
Paid or restricted learning content must be protected during extraction, indexing, graph population, retrieval, citation and presentation. Public discovery may use authorized public metadata, not unauthorized paid lesson content.

BR-CD-007:
Course completion is evidence of learning activity, not automatic mastery of every covered skill. Self-reports, assessment evidence, inferred proficiency and manual milestone completion must remain distinguishable.

BR-CD-008:
Suitable authorized existing enrollments shall be considered before additional course purchases. An already owned or otherwise accessible course shall not be counted as a required new purchase.

BR-CD-009:
A learning path represented as valid shall respect established mandatory prerequisite dependencies. Unknown or unresolved dependencies shall be disclosed. Prerequisite advice does not introduce new mandatory purchase restrictions or override existing platform rules.

BR-CD-010:
Student learning profiles, personalized results, saved paths and feedback shall be isolated between users. Backend authorization and resource ownership must be validated independently of model behavior or frontend-supplied context.

BR-CD-011:
Recommendations shall distinguish verified information from AI-generated inference. Relatedness alone must not be interpreted as a mandatory prerequisite.

BR-CD-012:
Course recommendations, saved paths and roadmap revisions do not authorize purchase, enrollment, cancellation or refund. Transaction requests shall be delegated to MOD-05 and follow MOD-01 approval rules and Razorpay test-mode restrictions.

BR-CD-013:
Duplicate courses and unnecessary content overlap shall be minimized. Distinct new purchases shall be counted only once in path cost estimates.

BR-CD-014:
Material educational graph relationships shall retain provenance and verification status. AI-extracted relationships must not silently become authoritative business or educational facts.

BR-CD-015:
Current course availability, price and relevant transaction information shall be verified through authoritative services before consequential operations. Changed transaction terms require the approval behavior defined by MOD-01.

BR-CD-016:
Graph traversal, retrieval, ranking, model usage and agent execution shall remain bounded. Failures must not lead to infinite retries, uncontrolled traversal or fabricated success.

BR-CD-017:
No paid infrastructure, model API, embedding API, graph service or other paid dependency may be introduced without explicit project owner approval.

These rules extend, and do not supersede, MOD-01 cross-cutting business rules and role-based authorization.

---

## 7. Non-Functional Expectations, Failure Handling and Evaluation

Detailed quantitative performance, reliability and resource targets shall be finalized in MOD-10. Evaluation and observability infrastructure shall be specified in MOD-07; AI security controls shall be specified in MOD-08.

### 7.1 Non-Functional Expectations

- Secure and privacy-preserving access to catalogue and student information.
- Consistent course identity and eligibility across retrieval and authoritative business services.
- Reliable, evidence-grounded graph traversal and learning-path validation.
- Maintainable and extensible educational taxonomy and graph relationships.
- Bounded retries, graph expansion and model consumption.
- Efficient reuse of unchanged catalogue representations.
- Resource-conscious local development suitable for zero-cost infrastructure.
- Responsive structured presentation and meaningful execution visibility.
- Modular, testable behavior and provider-independent integrations where practical.
- Traceability of recommendations, graph relationships and validation outcomes.

### 7.2 Edge Cases and Recovery

| Scenario | Required behavior |
|---|---|
| No eligible matching courses | Explain catalogue limitations; offer explicitly labeled alternatives if available. |
| Cold-start student | Use declared context and ask only essential missing questions. |
| Guest requests saved personalized path | Explain that authentication is required. |
| Ambiguous goal or course reference | Clarify material ambiguity while preserving request context. |
| Previously owned course | Consider the existing resource and avoid redundant purchase cost. |
| Unknown proficiency | Distinguish missing evidence from missing knowledge. |
| Conflicting proficiency evidence | Disclose uncertainty or ask for clarification. |
| Missing prerequisite metadata | Mark readiness or plan validity as uncertain where applicable. |
| Circular dependency | Detect it, bound traversal and reject or qualify the affected plan. |
| Non-prerequisite graph relationship | Do not treat it as a mandatory ordering constraint. |
| Duplicate aliases or candidate courses | Resolve canonical identity and deduplicate. |
| Courses with overlapping coverage | Compare coverage and reduce unnecessary duplication. |
| Insufficient budget | Report the shortfall and identify feasible options or partial coverage. |
| Unrealistic deadline | Report estimated effort and explain infeasibility. |
| Unknown price or study effort | Do not certify compliance with a strict constraint that cannot be checked. |
| No course for a required skill | Keep the skill visible as an uncovered learning requirement. |
| Course deleted, unpublished or unavailable | Exclude new recommendations; flag affected saved paths and suggest eligible alternatives if possible. |
| Changed price or access status | Refresh authoritative facts and recalculate relevant costs or availability. |
| Stale graph or retrieval data | Revalidate authoritative facts and disclose affected graph uncertainty. |
| Graph service unavailable | Offer ordinary course discovery if feasible; do not label an ungrounded plan as successful GraphRAG. |
| Sparse or dense retrieval unavailable | Use the available retrieval mode if meaningful, with accurate degraded status. |
| Reranking failure | Fall back to available rankings where appropriate and record degradation. |
| LLM rate limit or provider failure | Use bounded recovery and preserve verified partial results. |
| User cancels generation | Follow MOD-01 cancellation rules; do not report a completed path if generation was interrupted. |
| Invalid structured output | Render safe textual output where feasible. |
| Malicious retrieved instructions | Treat retrieved content as untrusted data; do not execute embedded instructions. |
| Cross-user profile or roadmap access | Reject unauthorized access. |
| Restricted course-content request | Enforce content permissions before retrieval and presentation. |
| Student rejects a material roadmap revision | Retain the existing saved plan. |

### 7.3 Execution Visibility

MOD-02 shall integrate with MOD-01 streaming, status reporting, cancellation and failure handling. Meaningful user-facing execution events may include:

- Retrieving your learning profile.
- Identifying target skills and prerequisite relationships.
- Searching the course catalogue.
- Comparing suitable courses.
- Validating learning sequence and budget.
- Preparing the roadmap.

Statuses must reflect actual operations. Graph or retrieval failure must not be disguised as successful GraphRAG execution. Private model reasoning must never be exposed as an execution event.

### 7.4 Evaluation and Observability

The module shall provide representative test fixtures, supporting evidence and execution information required to evaluate retrieval, graph reasoning and recommendation quality under MOD-07.

| Evaluation area | Proposed measurement or check |
|---|---|
| Retrieval relevance | Recall@K, Precision@K, MRR and NDCG on labeled queries where applicable |
| Hybrid retrieval | Compare sparse-only, dense-only and hybrid variants on equivalent fixtures |
| Reranking | Compare ranking quality before and after reranking |
| RAG response quality | Faithfulness, relevance and applicable RAGAS metrics |
| Entity resolution | Correct canonical entity and alias matching |
| Graph retrieval | Correct relevant node, edge and multi-hop prerequisite retrieval |
| Graph grounding | Traceability of material conclusions to retrieved relationships and source evidence |
| Skill-gap analysis | Expected gap classifications for controlled student profiles |
| Learning-path quality | Required-skill coverage, valid dependency ordering and unnecessary overlap |
| Personalization | Appropriate differences across controlled student profiles |
| Business compliance | Invalid course references, budget violations and unauthorized access attempts |
| Resilience | Accurate failure, fallback and partial-result behavior |

Requirements:

- Include deterministic expected-result fixtures for graph traversal, prerequisite chains, cycles, missing catalogue coverage, authorization and strict constraints.
- Include representative exact-term, semantic, personalized and multi-hop learning requests.
- Demonstrate the actual contribution of graph-derived evidence in a controlled scenario where ordinary vector retrieval misses a material indirect prerequisite, without assuming GraphRAG improves every query.
- Evaluate retrieval variants using the same corpus, queries and relevance judgments where possible.
- Use custom deterministic checks for graph correctness and dependency, cost and authorization validation rather than relying only on LLM-based evaluation or RAGAS.
- Record relevant retrieval modes, graph evidence, ranking stages, validation results and failure states in authorized traces; avoid unnecessary sensitive student information.
- Do not invent benchmark results or claim an improvement before measuring it.

Specific benchmark sizes, metric targets, model choices and tracing schemas shall be finalized in MOD-07 and MOD-10 and corresponding technical designs.

---

## 8. Technology and Learning Objectives

### 8.1 Practical Learning Objectives

This module should provide practical experience with:

- Sparse and dense retrieval, embeddings and semantic search.
- Hybrid retrieval, metadata filtering, Reciprocal Rank Fusion and reranking.
- Candidate retrieval versus final recommendation ranking.
- Educational knowledge modeling and graph databases.
- Neo4j and Cypher query concepts.
- Entity extraction, entity linking, alias normalization and relationship extraction.
- Graph provenance, consistency and synchronization.
- Multi-hop traversal, reachability, dependency resolution, cycle detection and topological ordering.
- GraphRAG and combining graph evidence with course retrieval evidence.
- Content-based recommendations, personalization, cold-start handling and skill-gap analysis.
- Evidence-aware proficiency estimation and uncertainty handling.
- Constraint-aware learning planning and deterministic validation of AI-generated outputs.
- Structured LLM outputs and generative UI for learning roadmaps.
- Retrieval benchmarking, RAG evaluation, custom graph evaluation and observability.
- Secure integration between AI capabilities and authoritative business services.

### 8.2 Technology Targets (Not Final Allocation)

| Technology or capability | Potential responsibility |
|---|---|
| Neo4j | Educational graph storage and graph queries |
| GraphRAG | Relationship-grounded retrieval and learning recommendations |
| Cypher | Querying educational graph entities and relationships |
| Qdrant | Candidate dense and sparse retrieval infrastructure |
| RRF and reranking | Combining retrieval rankings and improving candidate relevance |
| LangChain | Retrieval and model integrations where justified |
| AGNO and LangGraph | Logical agent capabilities and orchestration where justified |
| Python and FastAPI | Existing agreed separate AI backend direction |
| NestJS | Authoritative business-service integration |
| React and TypeScript | Structured recommendation and roadmap presentation |
| Mem0 | MOD-06 persistent personalization integration |
| RAGAS | Applicable RAG evaluation under MOD-07 |
| Langfuse | Tracing and evaluation under MOD-07 |
| MongoDB, Redis and Docker | Reuse where appropriate after technical design and source-code audit |

Neo4j and genuine GraphRAG are central project technology targets. Final framework allocation, graph schema, retrieval infrastructure and orchestration choices are intentionally unresolved. Do not introduce multiple frameworks that solve the same problem without a clear architectural justification.

### 8.3 Zero-Cost Development Direction

The implementation must comply with the project's zero-cost infrastructure and API constraint. Potential approaches, subject to later verification and technical design, include:

- Local Neo4j Community Edition for graph development.
- Self-hosted Qdrant or a suitable existing retrieval capability.
- Lightweight local open-source embedding and reranking models or approved free API access.
- Open-source sparse retrieval and rank-fusion techniques.
- Available free-tier LLM API access or a suitable local model.
- Existing authorized catalogue metadata and clearly labeled representative seeded test data.
- Open-source evaluation tooling and deterministic test fixtures.

Free-tier availability, licensing, local resource requirements, model suitability and quotas are not guaranteed and shall be verified before dependency selection. No paid fallback may be activated without approval.

### 8.4 Differentiation from AI Invoice Auditor

The professional resume describes AI Invoice Auditor as a multilingual enterprise invoice-processing and auditing system using LangGraph, Google ADK, MCP, A2A, ERP validation, RAG-based querying and human-in-the-loop workflows.

MOD-02 shall complement that experience rather than reproduce it without purpose.

| Dimension | AI Invoice Auditor (resume-described focus) | StudyNotion AI — MOD-02 target |
|---|---|---|
| Primary domain | Enterprise invoice processing | Personalized learning |
| Main intelligence | Workflow and business-validation automation | Retrieval, recommendations and learning planning |
| RAG | Invoice information retrieval | Hybrid and relationship-grounded retrieval |
| Knowledge graphs | Not listed as a core capability | Central educational knowledge graph |
| GraphRAG | Not listed | Required graph-grounded learning paths |
| Personalization | Not a primary stated objective | Student-specific goals, skills and constraints |
| Dependency analysis | Business workflow dependencies | Educational prerequisites and multi-hop skill dependencies |
| Ranking | Not a primary stated objective | Hybrid retrieval, RRF and reranking |
| Adaptation | Validation and human review | Learning-plan reassessment based on progress and skill evidence |
| Evaluation | Workflow and audit correctness | Retrieval relevance, grounding, graph correctness and recommendation validity |

The intended interview demonstration is an evidence-based comparison showing why a graph-derived prerequisite is useful, how a personalized path is validated, and how the system handles missing catalogue coverage or strict budget constraints. Results must be measured and verified before being claimed in a resume or interview.

---

## 9. Dependencies and User Workflows

### 9.1 Module Dependencies

| Module or platform capability | MOD-02 dependency or integration |
|---|---|
| MOD-01: Unified AI Assistant | Intent routing, context, dynamic planning, specialized capability coordination, structured responses, streaming, authorization and failure handling. |
| MOD-03: Adaptive AI Learning Tutor | Optional assessment evidence, weak-concept identification and learning progress insights as they become available. MOD-02 must not duplicate quiz generation or tutoring functionality. |
| MOD-04: Intelligent Customer Support | Route support and platform-issue requests to the relevant capability; do not resolve transactions or account issues within discovery. |
| MOD-05: Autonomous Transaction Agent | Authorized purchase and refund assistance, approval and transaction execution when requested. MOD-02 only recommends or plans learning resources. |
| MOD-06: Memory and Personalization | Persistent preferences, goals and relevant skill evidence. Core MOD-02 can operate with declared context and authoritative platform records before integration. |
| MOD-07: Evaluation and Observability | Shared tracing, evaluation, feedback analysis and benchmark execution capabilities. |
| MOD-08: AI Security | Prompt injection defense, authorized retrieval, tool restrictions and sensitive-data handling. |
| MOD-09: Frontend Improvements | Shared recommendation cards, comparison tables, roadmap dashboard and learning visualizations. |
| MOD-10: Non-Functional Requirements | Quantitative performance, reliability, resource usage, scalability and maintainability targets. |
| Existing business services | Authenticated identity, authorized course catalogue, pricing, enrollments, course metadata, progress and applicable business rules. |

These dependencies do not require all future modules to be fully implemented before the core MOD-02 functionality can be developed and exercised. Missing dependent features must be identified rather than assumed to exist.

### 9.2 Unified Assistant Capability Boundaries

| User intent | Logical responsible capability |
|---|---|
| Search or filter courses | Course Discovery Agent |
| Receive recommendations | Course Discovery Agent |
| Compare courses | Course Discovery Agent |
| Analyze course readiness | Course Discovery and Learning Path capabilities, coordinated as needed |
| Identify goal-related skill gaps | Learning Path Agent |
| Generate or adapt a learning roadmap | Learning Path Agent |
| Update long-term user preferences | MOD-06 Memory Capability |
| Request a quiz or lesson-specific explanation | MOD-03 Learning Tutor |
| Resolve payment or enrollment issues | MOD-04 Customer Support Agent |
| Purchase or refund a course | MOD-05 Transaction Agent |

Logical responsibilities do not mandate a separate deployed service, framework or agent instance for every capability.

### 9.3 Representative End-to-End Workflows

#### Workflow A: Guest Course Discovery

1. Guest asks for public courses matching a topic and budget.
2. Unified Assistant identifies discovery intent and relevant constraints.
3. Discovery capability retrieves and ranks public catalogue candidates.
4. Current eligibility and strict constraints are verified.
5. Assistant presents verified course cards and explanations.
6. If personalized learning or saved-plan functionality is requested, authentication is required.

#### Workflow B: Personalized Course Recommendation

1. Student asks for the best course for a learning objective.
2. Relevant authorized learning-profile evidence and enrollments are retrieved.
3. Prerequisite readiness and relevant gaps are evaluated.
4. Hybrid and graph-informed discovery identifies suitable resources.
5. Verified results explain suitability, existing ownership and any prerequisite warnings.
6. The student may compare courses, view a course or request purchase assistance.

#### Workflow C: GraphRAG Learning Path Generation

1. Student provides a target goal, available time and budget, or reuses relevant existing context.
2. Assistant clarifies only essential unresolved information.
3. Learning Path capability retrieves goal-related graph entities and prerequisite relationships.
4. Skill-gap analysis identifies required, missing, insufficient and unknown skills.
5. Discovery capability retrieves suitable catalogue courses, including authorized existing enrollments.
6. A dependency-aware learning sequence is generated and validated against strict constraints.
7. Assistant presents a structured roadmap with explanations, effort, estimated additional cost and uncovered skills.
8. Student can refine, save or reject the plan without triggering a transaction.

#### Workflow D: Saved Path Adaptation

1. Student opens a saved roadmap or requests reassessment.
2. Relevant authoritative progress, course state and available profile evidence are refreshed.
3. The system identifies changes affecting the remaining learning sequence.
4. A validated revision is proposed when necessary, with reasons for material changes.
5. Student accepts or rejects the revision.
6. The saved plan is updated only when applicable and approved; completed learning history is preserved.

#### Workflow E: Multi-Intent Request with Purchase Assistance

1. Student asks for a suitable course or roadmap and requests purchase assistance.
2. Unified Assistant coordinates discovery, profile retrieval, prerequisite analysis and recommendation as required.
3. Recommended courses and supporting reasons are presented with current verified prices.
4. Any selected purchase request is delegated to MOD-05.
5. MOD-01 approval requirements, backend authorization, current price validation and Razorpay test-mode restrictions apply.
6. Recommendation generation or roadmap saving alone never grants transaction authorization.

---

## 10. Implementation Priorities

### P0 — Essential

- FR-CD-001: Natural language course discovery.
- FR-CD-002: Hybrid retrieval and reranking.
- FR-CD-003: Personalized course recommendations.
- FR-CD-004: Intelligent course comparison.
- FR-CD-005: Student learning profile.
- FR-CD-006: Educational knowledge graph.
- FR-CD-007: Knowledge graph population and synchronization.
- FR-CD-008: Intelligent prerequisite analysis.
- FR-CD-009: Skill-gap identification.
- FR-CD-010: GraphRAG-powered personalized learning paths.
- FR-CD-011: Learning path management and persistence.
- FR-CD-012: Adaptive learning path updates.
- FR-CD-013: Explainable and grounded recommendations.
- FR-CD-014: Learning path visualizations and structured responses.

### P1 — Subsequent Enhancement

- FR-CD-015: Multiple alternative learning paths.
- FR-CD-016: Learning path and recommendation feedback.
- FR-CD-017: Interactive knowledge graph exploration.

### P2 — Future Expansion

- FR-CD-018: Collaborative filtering, subject to data sufficiency and future approval.

P0 represents essential final product functionality, not implementation in the first development phase. The implementation order and decomposition shall be established after the codebase audit, non-functional requirements and technical design.

The initial implementation should focus on content-based and graph-grounded recommendation quality rather than unnecessary large-scale recommendation infrastructure.

---

## 11. Scope Exclusions

The following are outside the initial MOD-02 implementation scope:

- Scraping or unrestricted discovery of courses on Udemy, Coursera or other external platforms.
- Real-time internet-based course discovery.
- Fabricating external resources to fill platform catalogue gaps.
- Training custom embedding models or fine-tuning recommendation models.
- Reinforcement learning-based personalization.
- Large-scale collaborative filtering in the initial product scope (P2 only).
- Automatic creation of complete courses or a full course-authoring platform.
- Autonomous scheduled background roadmap agents.
- Advanced labor-market intelligence or a full career counseling platform.
- Paid third-party skill assessment services.
- A separate course discovery or learning-path conversational assistant.
- A duplicate long-term memory system, quiz engine, customer-support agent or transaction engine.
- Mandatory prerequisite-based purchase restrictions not already present in approved platform business rules.
- Real-money autonomous transactions.
- Instructor-specific or administrator-specific AI agents.
- Guarantees of mastery, employment, certification or career outcomes from following a roadmap.

Relevant exclusions from MOD-01 remain applicable. New functionality outside this scope requires project owner approval.

---

## 12. Module Acceptance Checklist

The following checklist is unverified at specification approval. Each item shall be tested before being marked complete.

### Course Discovery and Personalization

- [ ] Guests can discover eligible public courses using natural language.
- [ ] Exact and semantic course queries retrieve relevant courses.
- [ ] Conversational refinements preserve unchanged request constraints.
- [ ] Sparse and dense retrieval participate in hybrid search.
- [ ] RRF and reranking are implemented and traceable.
- [ ] Strict constraints and authoritative course eligibility are enforced.
- [ ] Course comparison uses verified facts and marks missing information.
- [ ] Personalized recommendations use authorized profile evidence.
- [ ] Cold-start users receive useful recommendations without unnecessary onboarding.
- [ ] Existing enrollments are considered before additional purchases.
- [ ] Unknown skill proficiency is distinguished from missing knowledge.
- [ ] Course completion is not treated as automatic mastery.

### Knowledge Graph and GraphRAG

- [ ] Representative educational entities and relationships are modeled.
- [ ] Canonical entities, aliases and duplicate relationships are handled appropriately.
- [ ] Curated and AI-assisted graph population preserves provenance and verification status.
- [ ] Catalogue changes can update graph and retrieval information.
- [ ] Deleted or unpublished courses are excluded from eligible new recommendations.
- [ ] Restricted course content remains protected throughout retrieval and graph operations.
- [ ] Direct and multi-hop prerequisites are retrieved correctly.
- [ ] Mandatory prerequisites are distinguished from optional and related concepts.
- [ ] Circular dependencies are detected and handled safely.
- [ ] Goal-specific skill gaps are identified using available profile and graph evidence.
- [ ] Generated paths demonstrably use actual retrieved graph evidence.
- [ ] Mandatory learning dependency ordering is validated deterministically.
- [ ] New-purchase cost estimates account for existing enrollments and duplicates.
- [ ] Strict budget and time constraints are respected or limitations are clearly reported.
- [ ] Uncovered skills remain visible when no suitable course exists.
- [ ] Important recommendations and learning stages have grounded explanations.

### Roadmap Lifecycle and Frontend

- [ ] Students can save, reopen, rename, delete and manage multiple paths.
- [ ] Saved paths persist across login sessions and remain isolated between students.
- [ ] The Unified AI Assistant and saved-roadmap dashboard expose relevant roadmap functionality.
- [ ] Structured course cards, comparisons, readiness summaries and roadmaps render correctly.
- [ ] Learning progress and manual versus verified completion evidence are distinguishable.
- [ ] Interaction-driven reassessment responds to relevant changes.
- [ ] Material roadmap changes are presented for student acceptance before replacement.
- [ ] Completed learning records survive roadmap changes.
- [ ] Unavailable courses and updated cost estimates are communicated accurately.
- [ ] Saving or modifying a path does not initiate purchases or enrollments.

### Integration, Security and Evaluation

- [ ] MOD-02 uses the Unified AI Assistant without requiring manual agent selection.
- [ ] Existing business services remain authoritative and existing platform functionality is preserved.
- [ ] Purchase and refund requests are delegated to authorized MOD-05 workflows.
- [ ] Guest restrictions, ownership checks and course-content permissions are enforced.
- [ ] Retrieval and graph failures produce accurate degraded results or clear errors.
- [ ] Cancellation and partial execution follow MOD-01 behavior.
- [ ] Supporting evidence and execution traces are available for authorized evaluation.
- [ ] Retrieval variants can be evaluated using representative labeled fixtures.
- [ ] Graph-grounded dependency cases and deterministic business-rule tests pass.
- [ ] No unapproved paid infrastructure or API dependency is introduced.
- [ ] Relevant automated tests are implemented, linked to requirement IDs and passing.

### P1 Acceptance (When Implemented)

- [ ] Valid alternative paths can be generated and compared with meaningful trade-offs.
- [ ] Feedback can be submitted and associated with the relevant recommendation or roadmap.
- [ ] Students can explore a bounded, authorized educational subgraph.

P2 collaborative filtering is not required for initial acceptance.

---

## 13. Instructions for Implementation Agents

1. Treat this document as an approved functional specification, not a complete technical design.
2. Read `PRODUCT_VISION.md`, `AGENTS.md`, `ARCHITECTURE.md`, relevant technical design documents, `01_AI_ASSISTANT.md` and dependent requirement specifications when available.
3. Inspect the existing source code and verify available course metadata, curriculum structure, access rules, progress tracking and business services before implementation.
4. Do not assume a resume description, README statement or proposed feature proves an existing implementation.
5. Reuse existing services and frontend components wherever appropriate.
6. Preserve the approved NestJS authority boundary and use authorized service interfaces for business data and actions.
7. Do not generate a roadmap purely with an LLM and label it GraphRAG; use actual retrieved graph relationships and validate important dependencies.
8. Treat AI-extracted graph relationships as candidates until appropriately supported or verified. Maintain provenance and handle uncertainty explicitly.
9. Do not infer course eligibility, prices, access rights or payment status from the language model, search index or stale graph records.
10. Do not silently introduce purchase restrictions, external course scraping, paid dependencies, autonomous background learning agents or other unapproved behavior.
11. Integrate with existing shared assistant, memory, tutor, transaction, evaluation and security capabilities rather than creating unnecessary duplicate systems.
12. Implement only assigned requirements and preserve the approved functional scope.
13. Identify conflicts, missing catalogue metadata, dependency gaps and unresolved technical decisions before making architecture-changing assumptions.
14. Associate implementation tasks, test fixtures and automated tests with relevant FR-CD and BR-CD identifiers.
15. Measure retrieval and GraphRAG performance before making comparative performance claims.
16. Mark implementation items as complete only after the associated acceptance criteria have been verified.
17. Document implementation decisions, limitations, data gaps, deviations and test results.

---

## 14. Pending Technical Decisions

The following remain intentionally unresolved until source-code audit, non-functional requirements, architecture and technical design phases:

- Existing catalogue and curriculum metadata availability, completeness and quality.
- Existing student profile, enrollment and learning-progress capabilities.
- Representative seed catalogue size, educational taxonomy breadth and evaluation dataset design.
- Final graph entity types, relationship semantics, properties, identifiers and constraints.
- Graph extraction, normalization, validation and maintenance workflow.
- Graph relationship provenance representation and review mechanism.
- Catalogue-to-graph and catalogue-to-index synchronization triggers and consistency strategy.
- Public versus restricted graph and retrieval data representation and authorization enforcement.
- Retrieval storage selection, index strategy, embeddings, sparse retrieval method and document representation.
- RRF configuration, candidate limits, reranking method and final personalization ranking approach.
- Entity linking, graph retrieval strategy, traversal bounds and context construction.
- Learning-profile representation, evidence aggregation and proficiency assessment rules.
- Dependency resolution, constraint validation and learning-path optimization algorithms.
- Effort estimation, prerequisite satisfaction and course-overlap measurement methods.
- Saved-roadmap persistence, progress representation and revision/versioning strategy.
- Agent responsibilities, orchestration patterns and framework allocation.
- Business-service interfaces, inter-service authentication and authorization contracts.
- Structured response schemas, roadmap visualization design and dashboard navigation.
- Observability event schemas, evaluation fixtures and quantitative acceptance thresholds.
- Local resource budgets, free model and API availability, quotas, licensing and deployment strategy.
- Retry, cancellation, timeout, caching and execution limits.

These decisions must not be treated as finalized by the examples, illustrative graph relationships or potential technology allocations in this specification.

---

## 15. Change History

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 2026-12-15 | Initial functional requirements consolidated from the approved MOD-02 discussion. | Approved |

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-02, P2-07, P2-09, P2-10 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `FR-CD-003`, `BR-CD-015`. Use verified backend-published prices for discovery. Checkout terms and paid allocations follow MOD-05.
- `FR-CD-007`, `FR-CD-008`, `FR-CD-010`, `BR-CD-014`. Use reviewed provenance for mandatory ordering within optional roadmaps. Restricted sources and public previews follow MOD-11 rights and activation rules. Prerequisite advice does not change purchase eligibility.
- `FR-CD-005`, `FR-CD-009`, `FR-CD-011`, `FR-CD-012`. Use scoped learner evidence independently of persistent personalization. Keep self-reports, activity and assessment evidence distinct. Unknown proficiency stays unknown. Require learner acceptance for material saved revisions.
