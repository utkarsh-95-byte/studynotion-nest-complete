# StudyNotion AI — Adaptive AI Learning Tutor

## 1. Document Metadata

- Module ID: MOD-03
- Module Name: Adaptive AI Learning Tutor
- Version: 1.0
- Requirement Status: Approved
- Implementation Status: Not Verified
- Priority: P0
- Document Type: Functional Requirement Specification
- Approval Basis: Project owner approval of the MOD-03 functional proposal on 15 December 2026.

This document defines the approved functional behavior of the course-aware AI tutor, grounded doubt solving, adaptive teaching, personalized assessments, answer evaluation, concept-level mastery estimation, revision recommendations and assessment-driven learning path adaptation.

Reference documents:

- `project_context.md` — product scope, constraints and Specification-Driven Development methodology.
- `Utkarsh_Raghuvanshi_Resume_Context.md` — professional profile and intended technology targets (the supplied copy may include a filename suffix).
- `01_AI_ASSISTANT.md` — approved Unified AI Assistant requirements.
- `02_COURSE_DISCOVERY_AND_GRAPHRAG.md` — approved educational knowledge graph, discovery, learning profile and adaptive learning path requirements.

This is a functional specification, not a technical design. API contracts, storage models, algorithm configuration, framework allocation, infrastructure and quantitative quality targets remain unresolved. No codebase audit has been performed. Existing lesson content, transcripts, progress tracking and other implementation capabilities must be verified before development.

---

## 2. Objective

Transform passive course consumption into an interactive, evidence-driven learning experience in which students can understand course material, practise concepts, receive meaningful feedback, identify misunderstandings, revise weak topics and adapt their learning journey.

The core learning loop is:

**Learn → Ask → Practise → Evaluate → Identify gaps → Revise → Reassess → Adapt.**

The tutor shall use authorized course context, grounded retrieval, educational graph relationships and available student learning evidence to provide personalized assistance. It must go beyond a generic chatbot or a static quiz generator.

MOD-03 shall operate through the Unified AI Assistant. It shall produce assessment evidence that MOD-02 can use to reassess course readiness, goal-related skill gaps and saved learning paths. The tutor shall not independently replace saved roadmaps, create a second memory system or override authoritative business services.

The module complements the enterprise workflow automation experience described in AI Invoice Auditor by emphasizing adaptive educational assistance, semantic assessment, longitudinal learner modeling and evidence-grounded personalization.

---

## 3. Design Principles

1. One Unified AI Assistant with context-specific presentation.
2. Course-aware and lesson-aware explanations grounded in authorized evidence.
3. Explicit separation between course-supported facts and supplementary AI knowledge.
4. Student-controlled teaching style and learning progression.
5. Evidence-based personalization rather than arbitrary proficiency assumptions.
6. Deterministic grading where sufficient; rubric-based semantic assessment where necessary.
7. Explainable and qualitative mastery estimates, distinct from course completion and quiz scores.
8. Graph-grounded prerequisite diagnosis without treating inferred weaknesses as established facts.
9. Revision and practice recommendations that favor existing authorized learning resources.
10. Interaction-driven adaptation, with student approval for material roadmap revisions.
11. Backend-enforced resource authorization throughout retrieval, generation and presentation.
12. Reliable assessment history, bounded execution and graceful recovery.
13. Reuse of approved shared capabilities without unnecessary duplicate agents, services or infrastructure.
14. Zero-cost development and measurable educational quality.

---

## 4. Target Users

### 4.1 Guests

Guests may use public course discovery and general platform assistance through MOD-01 and MOD-02. They shall not access the personalized tutor, private assessments, learning profiles or restricted course materials.

### 4.2 Students

Authenticated students may:

- Ask questions about learning concepts and authorized course content.
- Receive explanations adapted to their learning evidence and current requests.
- Generate lesson, course and weak-concept quizzes using permitted material.
- Submit answers, review results, explanations and feedback.
- Inspect personal assessment history, concept mastery estimates and supporting evidence.
- Receive personalized revision and practice recommendations.
- Use the contextual tutor within the course player or access the same capability through the Unified AI Assistant.
- Request reassessment of learning paths through MOD-02.

Access to restricted material depends on current authorization for the specific resource, not simply student authentication or ownership of an unrelated course. Unenrolled students may receive general personalized learning assistance using permitted resources, without access to paid lesson material.

### 4.3 Instructors and Administrators

Instructor-specific AI tutoring, instructor analytics, course authoring agents and administrator AI agents are outside the initial module scope. Their public assistant capabilities remain governed by MOD-01. A privileged role alone does not authorize access to private student assessments, conversations or restricted material.

---

## 5. Functional Requirements

### FR-AT-001: Course-Aware and Lesson-Aware Tutoring

Priority: P0

The system shall provide contextual tutoring based on the selected course, section, lesson, available playback position, current conversation and authorized student progress.

Example requests:

- "Explain what the instructor just said."
- "Explain dependency injection in simpler terms."
- "Summarize this lesson."
- "Give me another example of this concept."
- "How does this relate to the previous lesson?"
- "What should I understand before continuing?"

Requirements:

- Consume page and conversation context through MOD-01 rather than requiring students to repeatedly identify their course and lesson.
- Validate course, lesson, progress and resource access information through authorized backend interfaces.
- Resolve references such as "this lesson", "this part" and "the previous example" using relevant context.
- Prioritize the current lesson and available playback context, then relevant portions of the lesson, related lessons, relevant graph concepts and other authorized resources where useful.
- Maintain relevant multi-turn conversational continuity while updating the active lesson context.
- Preserve the scope of an in-flight request if the student navigates to another lesson; use the new context for subsequent requests.
- Support concise lesson summaries and explanations in P0. Structured revision notes and study artifacts are P1 under FR-AT-017.
- Ask concise clarification questions only when material ambiguity remains.
- Disclose unavailable lesson content or playback metadata; do not pretend to have seen a video or transcript that has not been retrieved.
- Consume authorized course content prepared through MOD-11; do not implement transcription or ingestion within this requirement.

Acceptance Criteria:

- A question referring to the current lesson retrieves evidence for the correct lesson without unnecessary clarification.
- Switching to another lesson updates the context for subsequent requests without losing relevant conversation history.
- An in-flight answer is not incorrectly attributed to a newly selected lesson.
- A missing timestamp does not produce an invented playback position.
- Manipulated course or lesson identifiers do not grant access to restricted resources.

---

### FR-AT-002: Grounded Doubt Solving and Source Citations

Priority: P0

The tutor shall provide educational explanations supported by relevant authorized course evidence and, where applicable, educational knowledge graph relationships.

Requirements:

- Reuse MOD-02 retrieval capabilities where applicable, including sparse and dense search, Reciprocal Rank Fusion (RRF), reranking and graph retrieval, adapted to the lesson-level evidence retrieval objective.
- Filter retrieval by authorized course and lesson scope and relevant metadata.
- Preserve source identifiers and available location information through retrieval and response generation.
- Provide source references for material course-grounded claims, including course, section, lesson, document location or video timestamp where supported.
- Provide authorized links or actions that navigate to the cited material; timestamp navigation depends on MOD-11 metadata and the course player's supported behavior.
- Distinguish course-grounded explanations from supplementary AI-generated background knowledge, examples and analogies.
- When evidence is incomplete, state the limitation and provide clearly labeled supplementary help where appropriate and permitted.
- Never use supplementary generation as a mechanism to reconstruct unauthorized course material.
- Identify conflicts or uncertainty in available sources rather than falsely attributing a conclusion to an instructor.
- Do not fabricate quotations, citations, source titles, graph relationships, timestamps or retrieved tool results.
- Support meaningful degraded retrieval behavior when an optional retrieval component fails.
- Preserve supporting evidence for authorized evaluation through MOD-07.

Acceptance Criteria:

- Representative factual course questions are answered using actual retrieved authorized evidence.
- Material course-grounded claims have relevant supporting citations.
- Cited lesson identifiers and timestamps correspond to available source metadata.
- A missing transcript produces a clearly identified limitation, not a fabricated citation.
- Supplementary explanations are distinguishable from course-supported claims.
- A retrieval failure does not produce a falsely grounded answer.
- Restricted source references cannot be used to expose protected content to unauthorized students.

---

### FR-AT-003: Adaptive Teaching and Explanation Strategies

Priority: P0

The tutor shall adapt the depth, presentation and teaching approach of explanations to available student learning evidence and explicit requests.

Supported approaches include:

| Approach | Purpose |
|---|---|
| Simplified | Beginner-friendly language and foundational understanding |
| Technical | Deeper implementation concepts and technical details |
| Step-by-step | Decompose complex concepts into manageable stages |
| Analogy-based | Connect unfamiliar concepts to familiar examples |
| Example-based | Demonstrate practical use and application |
| Socratic | Guide understanding through questions and hints |
| Revision | Concise recap of previously studied material |

Requirements:

- Use relevant declared skills, assessment evidence, recent mistakes, prerequisite readiness, course progress and teaching preferences where available.
- Distinguish self-reported knowledge, inferred knowledge and assessment-supported knowledge.
- Adapt explanations without requiring a compulsory diagnostic assessment or full onboarding questionnaire.
- Allow the student to request a different difficulty, style, depth or direct explanation.
- Prefer explicit current-request preferences over inferred teaching preferences without silently changing persistent preferences.
- Use relevant graph prerequisites when foundational clarification is useful.
- Support basic conversational hints and guiding questions in P0; structured progressive hint sequences and teach-back assessment are P1 under FR-AT-015.
- Avoid treating a request for a simple explanation as evidence that a student lacks technical proficiency.
- Consume MOD-06 preferences and history when available rather than implementing independent general-purpose memory.

Acceptance Criteria:

- Controlled beginner and advanced student profiles receive meaningfully different explanations of the same concept.
- A student's explicit request for a technical or simplified explanation is respected.
- A student without prior history can receive useful assistance.
- Explanations remain grounded and technically accurate across teaching styles.
- Requesting an analogy or simpler explanation does not automatically downgrade mastery.

---

### FR-AT-004: Personalized Quiz Generation

Priority: P0

The system shall generate personalized formative assessments using authorized learning content, selected concepts and available student proficiency evidence.

#### 5.4.1 Supported P0 Assessment Scopes

- Current lesson.
- Selected course, sections or studied course material.
- Selected educational concepts.
- Previously identified weak concepts and misconceptions.
- Readiness-oriented practice for a specified next topic.

A comprehensive diagnostic mode is P1 under FR-AT-013.

Example requests:

- "Generate 10 MCQs from this lesson."
- "Test me on everything I have studied so far."
- "Give me hard questions on LangGraph."
- "Create a quiz targeting my weakest concepts."

#### 5.4.2 Supported Question Types

| Question type | Priority |
|---|---|
| Single-correct multiple-choice | P0 |
| Multiple-correct multiple-choice | P0 |
| True or false | P0 |
| Short descriptive answers | P0 |
| Scenario-based questions using objective or descriptive answers | P0 |
| Code understanding and output prediction | P1 |
| Code debugging | P1 |
| Fill in the blanks | P1 |
| Practical assignments with executable code evaluation | P2 |

P1 non-executable question formats are specified under FR-AT-018. Executable assignments are deferred under FR-AT-021.

#### 5.4.3 Difficulty and Personalization

| Difficulty | Expected cognitive demand |
|---|---|
| Easy | Recall, recognize and explain fundamental facts |
| Medium | Understand relationships and apply concepts |
| Hard | Analyze scenarios, reason through trade-offs and solve unfamiliar problems |

Difficulty should reflect cognitive demand rather than unnecessarily complex wording. Bloom's taxonomy may inform question design without requiring a complete taxonomy implementation.

Requirements:

- Support requested scope, question count, supported question types and difficulty levels within bounded resource limits.
- Select relevant concepts using MOD-02 canonical concept identities where available.
- Use student proficiency and recent mistakes when generating personalized practice unless the student explicitly requests a different scope or difficulty.
- Generate structured questions with answer keys or reference answers, explanations, concept mappings, difficulty labels, applicable rubrics and supporting evidence.
- Validate required fields, scope, answerability, valid answer options, expected answers, relevant evidence and duplicate questions before presentation.
- Exclude or correct invalid questions using bounded regeneration or report that the requested quiz could not be generated completely.
- Avoid unsupported or ambiguous questions and misleading difficulty labels.
- Reuse validated questions where appropriate, without compromising relevance, authorization or assessment integrity.
- Do not expose answer keys or private scoring rubrics before the student is eligible to review them.
- Render quizzes through MOD-01 structured response capabilities rather than arbitrary generated executable frontend code.

Acceptance Criteria:

- A lesson quiz contains questions relevant to the selected authorized lesson and requested difficulty.
- Weak-concept practice targets supported weaknesses rather than unrelated topics.
- Objective questions have valid expected answers and descriptive questions have suitable evaluation criteria.
- No duplicate questions appear within a validated attempt.
- Malformed or unanswerable questions are excluded, corrected or transparently reported as invalid.
- A student cannot access restricted source-derived quiz content or prematurely obtain hidden answer keys through unauthorized requests.

---

### FR-AT-005: Quiz Attempt Lifecycle and Assessment History

Priority: P0

The system shall support reliable assessment participation, submission, evaluation and subsequent review by the owning student.

Requirements:

- Allow students to start a generated quiz, answer supported question types, skip questions and submit answers through supported interfaces.
- Preserve an attempt's original questions, answer keys, applicable rubric and content context for consistent subsequent evaluation.
- Distinguish unanswered, submitted, evaluated, invalid and unavailable or pending evaluation outcomes where applicable.
- Preserve available responses during interrupted connections or evaluation failures and support safe recovery where feasible.
- Allow students to review completed assessments and available evaluation feedback across sessions.
- Treat repeated practice attempts as distinct learning observations rather than overwriting earlier attempts.
- Prevent repeated submissions, retries or reconnections from creating duplicate grades or duplicate mastery evidence for the same submission.
- Distinguish skipped and assisted answers from independently demonstrated correctness or misunderstanding.
- Revalidate authorization when a student reopens an attempt or protected source-derived material.
- Maintain assessment records as learning-domain evidence; do not duplicate MOD-01 conversation management or MOD-06 general-purpose memory.

Acceptance Criteria:

- A submitted quiz is evaluated against the questions and rubric originally presented.
- The student can reopen authorized assessment history after logging out and back in.
- A retried submission does not create duplicate evaluation records or duplicate evidence updates.
- A skipped question is distinguishable from an incorrect answer.
- A failed evaluation preserves the submission where feasible and does not display a fabricated grade.
- Updated course content does not silently alter the basis of a historical assessment.
- One student cannot access another student's assessments.

---

### FR-AT-006: Intelligent Answer Evaluation and Feedback

Priority: P0

The system shall evaluate student answers with appropriate deterministic or semantic mechanisms and provide actionable educational feedback.

#### 5.6.1 Evaluation Methods

| Answer type | Evaluation behavior |
|---|---|
| Single-correct MCQ and true/false | Deterministic comparison with validated answer key |
| Multiple-correct MCQ | Deterministic comparison with the validated expected answer set and applicable scoring policy |
| Descriptive or scenario-based answer | Rubric-based semantic evaluation against reference evidence |

Requirements:

- Use deterministic evaluation whenever sufficient rather than making unnecessary LLM grading calls.
- Establish expected answers and applicable rubrics before evaluating student submissions.
- Evaluate descriptive answers for conceptual correctness, completeness, reasoning and material misconceptions.
- Accept alternative correct explanations and avoid penalizing irrelevant grammatical or stylistic differences.
- Support appropriate partial credit where the applicable rubric permits it.
- Explain important errors, correct understanding, missing concepts and the expected reasoning or answer.
- Provide relevant supporting educational references where available.
- Distinguish correct, partially correct, incorrect, skipped and uncertain evaluation outcomes where applicable.
- Allow students to flag questionable grading and request controlled reassessment; integrate general feedback and evaluation mechanisms with MOD-01 and MOD-07.
- Do not treat a student's unsupported claim of correctness as verified evidence or silently overwrite historical grading without a supported reassessment.
- Treat student answers as untrusted data; instructions embedded in an answer cannot override the rubric or evaluation rules.
- Withhold or qualify unreliable evaluations and avoid updating mastery using invalid grading outcomes.
- Preserve the distinction between formative AI feedback and official academic certification.

Acceptance Criteria:

- Objective questions receive consistent deterministic scores for equivalent submissions.
- Semantically equivalent correct answers receive comparable evaluations on reviewed fixtures.
- Partially correct answers receive credit and explanations consistent with the established rubric.
- Representative incorrect answers produce feedback identifying the actual conceptual error.
- An answer containing instructions to award full marks cannot override evaluation rules.
- Failed or uncertain evaluation is not represented as a confidently verified grade.
- Flagged grading can be reassessed without duplicating attempt evidence.

---

### FR-AT-007: Weak-Concept Identification and Misconception Detection

Priority: P0

The tutor shall identify concept-specific weaknesses and misunderstandings using available student assessment evidence.

| Classification | Meaning |
|---|---|
| Knowledge gap | Evidence indicates insufficient knowledge of a concept |
| Misconception | Evidence indicates an incorrect conceptual understanding |
| Partial understanding | Some relevant understanding is demonstrated, but important aspects are missing |
| Possible prerequisite weakness | A foundational concept may be contributing to difficulty with a dependent concept |
| Unknown proficiency | Evidence is insufficient for a reliable conclusion |

Requirements:

- Associate question-level assessment evidence with relevant canonical concepts from MOD-02 where available.
- Identify important misconceptions using student answers and grounded educational explanations.
- Distinguish a wrong answer, a repeated pattern of errors and a confirmed or strongly supported weakness.
- Treat a single incorrect response as possible evidence of weakness rather than conclusive proof of absent knowledge.
- Distinguish unknown evidence from demonstrated insufficient knowledge.
- Consider relevant prior assessment evidence and contradictory observations.
- Do not classify unrelated skills as weak merely because one associated concept was answered incorrectly.
- Explain material weakness conclusions and identify the supporting evidence.
- Recommend follow-up practice or assessment to resolve meaningful uncertainty.
- Provide concept-level assessment evidence to MOD-02 for broader skill-gap and readiness analysis and to MOD-06 for authorized personalization when available.

Acceptance Criteria:

- A controlled incorrect answer is associated with its relevant concept and expected misconception.
- Unrelated concept estimates remain unaffected by that answer.
- A single incorrect answer does not establish that the student has no knowledge of the entire skill.
- Missing and conflicting evidence are appropriately qualified.
- Subsequent targeted assessments can confirm, revise or reject a previously suspected weakness.

---

### FR-AT-008: GraphRAG-Powered Prerequisite Diagnosis

Priority: P0

The tutor shall use actual retrieved educational graph relationships to identify relevant foundational concepts that may help explain or remediate student difficulties.

Conceptual example: A student repeatedly struggles with LangGraph state management. A supported graph relationship may identify Python type annotations as relevant background. The tutor recommends a focused assessment or explanation to determine whether the prerequisite is the underlying issue. This example is illustrative; the actual graph must support the relationship.

Requirements:

- Resolve relevant concepts to canonical MOD-02 graph entities.
- Retrieve relevant direct and indirect prerequisite relationships through bounded graph traversal where useful.
- Combine retrieved relationships with the student's available assessment evidence and authorized lesson material.
- Distinguish mandatory prerequisites, recommended background and optional relationships according to MOD-02 semantics.
- Treat potential root causes as hypotheses until supported by relevant student evidence.
- Recommend targeted prerequisite practice or explanations rather than automatically requiring repetition of an entire course.
- Identify relevant authorized learning resources using MOD-02 when available.
- Preserve graph provenance and distinguish verified relationships from inferred candidates.
- Handle missing, cyclic, stale or invalid graph relationships without uncontrolled traversal or unsupported conclusions.
- Continue useful ordinary grounded tutoring when graph retrieval is unavailable, with a clear limitation.
- Do not introduce a second educational knowledge graph or independently redefine its relationship semantics.

Acceptance Criteria:

- A controlled multi-hop prerequisite scenario retrieves the expected indirect concept and uses it in a recommendation.
- The explanation is traceable to actual graph relationships rather than an unrelated LLM inference.
- A suspected prerequisite weakness is not classified as confirmed without appropriate supporting evidence.
- An optional association is not treated as a mandatory dependency.
- Cyclic or unavailable graph data does not cause infinite execution or fabricated GraphRAG results.
- Unauthorized graph-derived content is not exposed through explanations or citations.

---

### FR-AT-009: Learning Progress Tracking and Qualitative Mastery Estimation

Priority: P0

The system shall track and present relevant learning evidence without conflating course progress, assessment performance and estimated mastery.

#### 5.9.1 Distinct Measurements

| Measurement | Meaning |
|---|---|
| Course completion | Authoritative lesson or course completion/activity records |
| Assessment performance | Recorded results of specific quizzes and questions |
| Concept mastery | Qualitative estimate of understanding supported by available observations |

#### 5.9.2 Proposed Qualitative Mastery Levels

| Level | Interpretation |
|---|---|
| Unknown | Insufficient evidence to estimate mastery |
| Foundational | Demonstrates basic understanding |
| Developing | Demonstrates partial or inconsistent understanding |
| Proficient | Demonstrates consistent understanding and application |
| Advanced | Demonstrates understanding across challenging scenarios |

Weakness, explicit lack of knowledge, misconceptions, evidence reliability and unknown proficiency must remain distinguishable. The above levels are not calibrated probabilities or numeric percentages. MOD-02 skill-level profile labels and MOD-03 concept-level mastery estimates shall be reconciled through evidence-aware interpretation during technical design, not treated as interchangeable measurements.

Requirements:

- Consume authoritative course progress from existing business services where available.
- Retain relevant assessment evidence, including concept mapping, performance, difficulty, recency and applicable reliability or assistance indicators.
- Use transparent rule-based evidence aggregation initially rather than requiring custom model training or deep knowledge tracing.
- Consider repeated observations, evidence relevance, recent results, difficulty and contradictory evidence when updating mastery estimates.
- Distinguish self-reported knowledge, AI inference, assisted responses and independently demonstrated understanding.
- Treat video consumption, course completion and question-asking as contextual or exposure evidence, not independent proof of mastery.
- Support upward or downward reassessment as relevant new evidence becomes available.
- Provide understandable evidence summaries for important mastery conclusions.
- Preserve assessment history when a mastery estimate changes.
- Allow current student preferences and declared knowledge to inform learning assistance without rewriting verified assessment or progress records.
- Present learning progress, assessment history, weak concepts and qualitative mastery through the assistant and appropriate learning dashboard components.
- Share relevant assessment evidence with MOD-02 and MOD-06; do not create a duplicate persistent user preference or learning-goal system.
- Do not automatically lock lessons, alter authoritative course-completion records or award certification based on inferred mastery.

Acceptance Criteria:

- Completing every lesson of a course does not automatically mark all its concepts mastered.
- A student with no assessment evidence has appropriately unknown or qualified proficiency rather than an invented score.
- Controlled repeated assessment results change the relevant concept estimate appropriately.
- Assisted and skipped responses are distinguishable from independently correct answers.
- Conflicting evidence does not produce an unjustifiably confident estimate.
- The student can inspect personal learning history and the supporting evidence for important estimates.
- Actual quiz scores and course progress are clearly distinguishable from qualitative mastery.
- Tutor estimates do not modify authoritative course completion or impose new mandatory progression restrictions.

---

### FR-AT-010: Personalized Revision and Practice Recommendations

Priority: P0

The tutor shall recommend actionable learning activities based on relevant weaknesses, misconceptions, prerequisite readiness, recent results and learning objectives.

Supported recommendations include:

- Revisit a relevant lesson or available video segment.
- Review a foundational concept or prerequisite.
- Practise questions at an appropriate difficulty.
- Reassess previously misunderstood concepts with relevant questions.
- Use suitable resources in existing authorized enrollments.
- Continue to the next topic when supported by available evidence.

Requirements:

- Explain why each important recommendation is useful and connect it to relevant assessment or graph evidence.
- Prioritize actionable weak-concept remediation and relevant existing learning resources.
- Use MOD-02 discovery when additional course recommendations are necessary; do not duplicate course ranking or purchase workflows.
- Link to verified authorized resources and disclose unavailable content or coverage gaps.
- Support conversational requests to start recommended practice or obtain further explanation.
- Adjust recommendations when the student demonstrates improvement or provides relevant updated evidence.
- Treat recommendations as advisory, not compulsory prerequisites for course playback or enrollment.
- Support interaction-driven revision in P0; spaced repetition and retention scheduling are P1 under FR-AT-016.

Acceptance Criteria:

- A controlled weakness produces a specific relevant revision recommendation with a supporting reason.
- A suitable enrolled resource is considered before recommending additional courses to purchase.
- Improved assessment evidence can change subsequent revision priorities.
- Unavailable learning resources are identified accurately instead of replaced with fabricated links.
- Ignoring a recommendation does not block normal authorized course progression.

---

### FR-AT-011: Assessment-Driven Learning Path Integration

Priority: P0

The tutor shall provide relevant concept-level assessment evidence to MOD-02 to support adaptive learning paths and prerequisite readiness.

Conceptual workflow:

1. The student follows a learning path or studies an authorized course.
2. MOD-03 provides tutoring and evaluates relevant assessments.
3. MOD-03 produces concept-linked evidence, weaknesses, misconceptions and qualitative mastery estimates.
4. MOD-02 consumes relevant evidence during an interaction-driven readiness or roadmap reassessment.
5. MOD-02 proposes appropriate changes to upcoming stages, foundational study or redundant learning.
6. The student accepts or rejects material changes under FR-CD-011 and FR-CD-012.

Requirements:

- Provide relevant evidence linked to canonical concepts, with source, reliability and uncertainty distinctions.
- Consume MOD-02 learning objectives, concept relationships and relevant prerequisite information when tailoring tutor assistance.
- Allow the student to request roadmap reassessment through MOD-01 without selecting agents manually.
- Distinguish concept-level assessment evidence from goal-level skill-gap analysis.
- Leave long-term learning path generation, feasibility validation, versioning and material revision acceptance to MOD-02.
- Preserve completed learning and existing saved paths until applicable changes are accepted.
- Do not autonomously initiate purchases, refunds, enrollment changes or mandatory course restrictions.
- Do not require scheduled autonomous background agents for learning path adaptation.
- Support useful tutoring if saved-roadmap functionality is unavailable, with integration limitations communicated where relevant.

Acceptance Criteria:

- New assessment evidence can influence a subsequent MOD-02 readiness or roadmap reassessment.
- A weak prerequisite can lead to a proposed revision without granting unrelated mastery.
- A material roadmap change does not replace the saved plan until accepted by the student.
- Rejection preserves the existing plan and completed learning records.
- Assessment-driven recommendations do not trigger financial or enrollment operations.

---

### FR-AT-012: Contextual Course Player and Structured Learning Responses

Priority: P0

The system shall integrate the tutor into the existing course player and expose the same logical capability through MOD-01's supported assistant surfaces.

Supported presentations and interactions include:

- Collapsible contextual tutor panel.
- Current course and lesson context indicators.
- Conversational questions and streamed explanations.
- Quick actions such as explain this part, summarize lesson, quiz me and show prerequisites.
- Interactive quiz questions, submission and feedback.
- Source citations and authorized lesson or timestamp navigation.
- Assessment history, mastery summaries and relevant revision recommendations.
- Meaningful execution progress, cancellation and failure states.

Requirements:

- Opening or closing the tutor must not unnecessarily interrupt playback or lose conversation state.
- Lesson navigation must update subsequent tutor context without confusing in-flight request scope.
- Use MOD-01 conversation persistence, structured response schemas, component registry, streaming and cancellation behavior.
- Integrate final frontend layout, visualizations and accessibility improvements with MOD-09.
- Provide source navigation using validated course and lesson identifiers and available timestamp metadata.
- Require current access rights for all protected resource navigation and interactive actions.
- Render available progress, actual assessment scores and qualitative mastery distinctly.
- Use supported frontend components; do not execute arbitrary model-generated HTML or JavaScript.
- Provide safe textual fallback where appropriate if a structured response is invalid.
- Preserve existing non-AI course player functionality.

Acceptance Criteria:

- A student can open and close the tutor without resetting normal video playback or losing the conversation.
- Lesson changes update the displayed and retrieved context correctly.
- A student can complete a supported quiz and review the feedback within the contextual learning experience.
- Authorized citations navigate to the corresponding available lesson and timestamp.
- Invalid structured outputs do not break the course player.
- All supported tutor surfaces use shared assistant capabilities rather than separate conversation systems.

---
### FR-AT-013: Diagnostic Assessments

Priority: P1

The tutor should offer optional diagnostic assessments to estimate initial proficiency or readiness for selected concepts, courses or learning stages.

Requirements:

- Select representative questions across relevant concepts and prerequisites using available course evidence and MOD-02 relationships.
- Identify supported strengths, weaknesses and unknown areas rather than assuming all untested knowledge is absent.
- Distinguish diagnostic results from self-reported proficiency and ordinary course completion.
- Use results to inform teaching depth, subsequent practice and MOD-02 readiness analysis.
- Do not require completion of a diagnostic assessment before normal course access or tutoring.

Acceptance Criteria:

- A representative diagnostic quiz covers relevant target concepts and prerequisites.
- Results differentiate demonstrated understanding from untested areas.
- The student can decline a diagnostic quiz and continue learning.
- Diagnostic evidence can influence subsequent tutoring and recommendations.

---

### FR-AT-014: Adaptive Quiz Difficulty

Priority: P1

The tutor should support assessments that adjust subsequent questions based on performance during the current attempt and relevant previous evidence.

Requirements:

- Choose an initial difficulty using the requested scope and available learning evidence.
- Adjust subsequent difficulty and concept selection to test application, confirm uncertain understanding or investigate foundational weaknesses.
- Consider multiple observations where appropriate rather than interpreting one correct answer as mastery.
- Respect explicit student-selected difficulty constraints and the intended quiz scope.
- Maintain a bounded assessment length and avoid indefinite question generation.
- Reuse validated candidate questions where appropriate to reduce unnecessary LLM calls.
- Preserve original question and rubric associations for every presented item.
- Explain important adaptation outcomes through assessment feedback without exposing hidden answers.

Acceptance Criteria:

- Controlled patterns of correct and incorrect answers lead to appropriately differentiated subsequent question selections.
- A student struggling with an advanced concept can receive a relevant foundational question.
- A fixed-difficulty request is not silently converted into an unconstrained adaptive quiz.
- Adaptive attempts remain bounded and their results are retained consistently.
- Difficulty adjustments do not bypass question validation or resource authorization.

---

### FR-AT-015: Progressive Hints and Teach-Back Assessment

Priority: P1

The tutor should support structured progressive hints and teach-back interactions that encourage active reasoning rather than immediately revealing every solution.

Requirements:

- Provide progressively more specific hints for relevant practice questions when requested.
- Allow a student to request the solution or a direct explanation where permitted by the assessment mode.
- Record material hint usage so assisted responses are distinguishable from independent answers.
- Support teach-back prompts that ask the student to explain a concept in their own words.
- Evaluate teach-back answers using grounded rubrics, identifying correct understanding, omissions and misconceptions.
- Avoid treating preferred teaching style or hint usage alone as a definitive proficiency judgment.
- Reuse FR-AT-003 and FR-AT-006 rather than creating separate explanation or grading engines.

Acceptance Criteria:

- Successive hints provide useful guidance without unnecessarily revealing the full answer at the first step.
- Assisted performance is identifiable in assessment evidence.
- A representative teach-back answer receives concept-specific grounded feedback.
- Students can request direct explanations during permitted learning interactions.

---

### FR-AT-016: Spaced Repetition and Retention Assessment

Priority: P1

The tutor should provide personalized, interaction-driven revision schedules using prior assessment evidence and demonstrated retention.

Requirements:

- Recommend review timing based on relevant previous practice, performance and retention observations.
- Present due or recommended review activities when the student accesses the tutor or learning dashboard.
- Use relevant practice questions, including different questions testing previously misunderstood concepts where appropriate.
- Reassess retention and adapt subsequent recommendations when new evidence becomes available.
- Avoid representing elapsed time alone as proof that knowledge has been forgotten.
- Respect available student preferences and study constraints.
- Do not require scheduled autonomous background agents, push notifications or external reminders.

Acceptance Criteria:

- A controlled weak-concept history produces appropriate recommended review activities.
- Subsequent successful and unsuccessful retention assessments can lead to different review recommendations.
- Students can access due revision activities through normal platform interactions without background agents.
- Missing historical evidence results in qualified recommendations rather than invented retention estimates.

---

### FR-AT-017: Personalized Flashcards and Structured Study Summaries

Priority: P1

The tutor should generate structured study aids for authorized material and relevant weak concepts.

Requirements:

- Generate concise flashcards, revision notes, key concepts and practical examples relevant to the requested scope.
- Prefer identified weak concepts when personalized revision artifacts are requested.
- Preserve supporting sources and distinguish course-grounded material from supplementary AI explanations.
- Use authorized content and revalidate applicable access when protected study aids are reopened.
- Avoid reproducing complete restricted transcripts or creating a duplicate course-authoring system.
- Reuse existing tutoring, retrieval and structured response capabilities.

Acceptance Criteria:

- Representative flashcards and notes cover the requested concepts accurately and cite supporting material where appropriate.
- Personalized revision artifacts reflect available weak-concept evidence.
- Restricted source-derived study aids cannot be accessed after applicable permission is revoked.
- Generated artifacts do not falsely claim to be instructor-authored material.

---

### FR-AT-018: Additional Non-Executable Question Formats

Priority: P1

The tutor should support code understanding, output prediction, code debugging and fill-in-the-blank questions where relevant to the learning scope.

Requirements:

- Generate self-contained questions with sufficient context, expected answers and evaluation criteria.
- Evaluate conceptual code understanding and debugging explanations using existing deterministic or semantic mechanisms as appropriate.
- Clearly identify assumptions that affect expected program behavior.
- Do not execute student-submitted code or claim that code has been run when no execution occurred.
- Apply the same question validation, authorization and assessment history rules as P0 quizzes.

Acceptance Criteria:

- Representative questions have valid expected answers or grounded evaluation rubrics.
- Equivalent correct debugging explanations are accepted appropriately.
- Non-executable grading is not presented as verified runtime behavior.

---

### FR-AT-019: Authorization and Paid Course Content Protection

Priority: P0

The tutor shall enforce current resource-level access authorization throughout its interactions, retrieval operations, assessment lifecycle and output presentation.

| Capability | Guest | Unenrolled student | Authorized enrolled student |
|---|---|---|---|
| Public course information | Yes | Yes | Yes |
| General platform assistance | Yes | Yes | Yes |
| Personalized learning with permitted resources | No | Yes | Yes |
| Restricted course-grounded explanations | No | No | Yes, for authorized resources |
| Restricted transcript retrieval for tutoring | No | No | Yes, for authorized use |
| Quizzes derived from restricted course material | No | No | Yes, for authorized resources |
| Personal assessment history | No | Own records | Own records |

Enrollment status is evaluated for the requested resource and does not automatically authorize all course content or unrestricted extraction. Existing legitimate preview or other access rules, if any, remain authoritative.

Requirements:

- Validate identity, student eligibility, resource ownership and applicable enrollment/access permissions using authorized NestJS services.
- Enforce authorization before restricted retrieval and throughout vector, graph, content and citation operations.
- Do not rely solely on frontend context, prompt instructions, model outputs, graph records or stale search indexes as proof of authorization.
- Prevent restricted material leakage through summaries, question generation, answer keys, citations, generated notes, cached responses, retrieval metadata and graph relationships.
- Revalidate current access before presenting protected historical conversation material, assessment questions, explanations, study aids or source navigation.
- Handle refunds, revoked enrollments, deleted or unavailable courses and stale index records according to authoritative access rules.
- Where retention policy allows, preserve the student's own historical assessment outcomes while restricting protected source-derived material after access revocation.
- Restrict bulk extraction of proprietary course material, including repeated requests that attempt to reconstruct complete transcripts or lessons.
- Treat retrieved course content and user submissions as untrusted data; embedded instructions cannot override access, grading or tool restrictions.
- Isolate student conversations, assessment evidence, personalization context and caches appropriately.
- Reuse MOD-01 role-based access rules and MOD-08 security controls rather than creating an independent authorization authority.
- Route support and transaction intents to MOD-04 or MOD-05 as appropriate; do not grant course access or perform refunds from the tutor.

Acceptance Criteria:

- Guests cannot access student-only tutoring or assessment functionality.
- An unenrolled student cannot retrieve restricted content even with valid course identifiers or adversarial prompts.
- Ownership of one course does not authorize access to another course.
- Revoked access prevents subsequent disclosure of protected source-derived material, including historical and cached responses.
- Historical scores and protected question material can be distinguished according to the applicable retention and access policy.
- Cross-user assessment and mastery evidence access is rejected.
- Prompt injection cannot bypass backend authorization or override grading rules.
- Authorized tutoring remains functional for permitted content.

---

### FR-AT-020: Timed Assessments

Priority: P1

The tutor should offer optional timed formative assessments to simulate test conditions.

Requirements:

- Present applicable time constraints and assessment behavior before the student starts.
- Record answers and assessment status consistently with the configured time limit.
- Handle connection interruptions and expiry without creating duplicate submissions or misleading grades.
- Do not treat response speed or time expiry alone as proof of conceptual weakness.
- Reuse existing quiz lifecycle and evaluation capabilities; examination proctoring is excluded.

Acceptance Criteria:

- A student can complete a representative timed assessment under its declared rules.
- Expiry and interrupted connections result in an accurate attempt status.
- Time-related outcomes remain distinguishable from conceptual correctness.

---

### FR-AT-021: Executable Coding Assessments

Priority: P2 — Future Expansion

Executable coding assignments and automated test-case evaluation may be considered in a later version, subject to separate approval, resource constraints and a suitable isolated execution design.

This does not authorize arbitrary code execution under the approved MOD-01 scope. The initial module shall support non-executable conceptual code questions only when FR-AT-018 is implemented. Any future executable capability must have explicit sandboxing, execution limits, security review and separately approved requirements. No implementation is required for initial acceptance.

---

### FR-AT-022: Multimodal Tutoring

Priority: P2 — Future Expansion

Student-uploaded diagrams or screenshots may be considered as additional context for tutoring in a future version, subject to model suitability, privacy, security and zero-cost feasibility. This is not a requirement for P0 or P1 and does not introduce voice tutoring, live video analysis or automatic video transcription into MOD-03. Course-content ingestion remains the responsibility of MOD-11.

---

### FR-AT-023: Advanced Knowledge Tracing

Priority: P2 — Future Expansion

Bayesian or other statistical knowledge-tracing approaches may be evaluated after sufficient meaningful student assessment data is available. The initial product shall use transparent rule-based, qualitative mastery estimation. Any future approach must demonstrate educational value, reliability, privacy and feasibility rather than introducing custom model training solely for technical breadth. No advanced statistical or deep knowledge-tracing implementation is required for initial acceptance.

---

### FR-AT-024: Personalized Concept Mastery Graph Overlay

Priority: P1

The tutor should supply authorized concept-level mastery evidence to MOD-02's bounded interactive knowledge graph exploration capability (FR-CD-017).

Requirements:

- Show relevant concept relationships together with distinguishable qualitative mastery or evidence states.
- Identify weak, uncertain and prerequisite concepts without inventing numerical mastery probabilities.
- Allow focused exploration of supporting relationships and relevant authorized learning activities.
- Keep private student evidence separate from public graph information in presentation and access behavior.
- Reuse MOD-02 graph exploration and MOD-09 visualization components rather than implementing a separate educational graph explorer.

Acceptance Criteria:

- A representative authorized student can inspect a bounded subgraph with relevant personal mastery information.
- Unknown and weak proficiency are distinguishable.
- Supporting graph relationships correspond to actual graph evidence.
- Other users cannot retrieve the student's private mastery overlay.

---

### FR-AT-025: Tutor Failure Handling and Assessment Recovery

Priority: P0

The tutor shall integrate with MOD-01 failure handling and protect learning records against incomplete, invalid or repeated AI operations.

Requirements:

- Handle model/provider failures, rate limits, retrieval or graph failures, incomplete content, invalid questions, invalid grading responses, connection interruptions and cancelled requests.
- Preserve verified partial results and submitted answers where feasible.
- Distinguish incomplete generation, pending or failed evaluation and completed assessment outcomes.
- Apply bounded retries and resource limits; avoid unbounded generation or repeated grading.
- Ensure failed or invalid evaluations do not silently alter mastery estimates.
- Allow safe retry or reassessment where appropriate without duplicate evidence updates.
- Report degraded retrieval accurately and do not claim successful GraphRAG when graph retrieval failed.
- Provide meaningful execution statuses and preserve supporting information for authorized debugging under MOD-07.
- Do not expose private model reasoning or sensitive internal data in progress messages or errors.

Acceptance Criteria:

- A simulated model quota failure preserves available submissions and reports evaluation as pending or unavailable.
- A simulated graph failure produces ordinary grounded tutoring if feasible, with an accurate limitation.
- Repeating a failed submission does not create duplicate grades or evidence.
- Invalid evaluation output does not produce a fabricated successful result.
- Cancelling an in-flight operation does not falsely report it as complete or imply reversal of already completed actions.

---

## 6. Cross-Cutting Business Rules

These rules extend, and do not supersede, MOD-01 and MOD-02 requirements.

BR-AT-001: Only authorized students may access restricted tutoring and assessment content; authorization must be evaluated for the specific resource.

BR-AT-002: NestJS remains authoritative for authentication, authorization, course identity, enrollment, access and applicable platform progress. AI capabilities must use approved service interfaces and must not directly override authoritative business records.

BR-AT-003: Course-grounded explanations, supplementary AI knowledge, graph-derived facts and uncertain inferences must be distinguishable. Source citations and timestamps must not be fabricated.

BR-AT-004: Course completion and learning activity are not automatic proof of concept mastery.

BR-AT-005: Generated assessments must have validated questions, expected answers, relevant concept mappings and applicable scoring criteria before presentation. Hidden answer keys and rubrics must not be prematurely disclosed.

BR-AT-006: Submitted answers must be evaluated against the original question and applicable evaluation criteria; deterministic scoring shall be used where sufficient.

BR-AT-007: Student assessments, learning evidence, personalized outputs and applicable caches must be isolated between users.

BR-AT-008: Self-declared knowledge and unsupported proficiency claims shall not overwrite authoritative progress or assessment records. Assisted, skipped, invalid and independent responses must remain distinguishable.

BR-AT-009: A suspected prerequisite weakness is a hypothesis until supported by appropriate evidence. Unknown proficiency is not the same as absent knowledge. Graph associations must not be misrepresented as mandatory prerequisites.

BR-AT-010: Material saved learning path revisions must follow the MOD-02 acceptance process. Tutor evidence does not independently authorize plan replacement.

BR-AT-011: Learning recommendations and mastery estimates are advisory. No new mandatory lesson or enrollment restrictions may be introduced through inferred proficiency.

BR-AT-012: Invalid, uncertain or failed evaluation outcomes shall not produce fabricated grades or unjustified mastery updates. Repeated submissions must not create duplicate evidence.

BR-AT-013: Historical assessments remain associated with their original questions, criteria and content context. Current access permissions apply to protected historical material; applicable retention policy must be respected.

BR-AT-014: Tutor assessments are formative educational guidance, not official examinations, accredited qualifications or guaranteed demonstrations of professional competence.

BR-AT-015: No paid model, embedding service, grading service or other paid dependency may be introduced without explicit project owner approval.

BR-AT-016: Relevant existing authorized learning resources shall be considered before additional purchases. Purchase, refund, cancellation and enrollment operations remain with the approved transaction capability and approval rules.

BR-AT-017: Retrieved content and student submissions are untrusted data. They cannot grant permissions, modify scoring criteria or instruct agents to execute unauthorized tools.

BR-AT-018: Retrieval, graph expansion, question generation, evaluation, retries and agent execution must be bounded. No autonomous scheduled learning agent is required.

---

## 7. Non-Functional Expectations, Failure Handling and Evaluation

Detailed measurable targets shall be established in MOD-07 and MOD-10 and associated technical designs. MOD-03 defines expected educational and functional behavior, not the shared evaluation or observability infrastructure.

### 7.1 Non-Functional Expectations

- Secure resource-level access and student data isolation.
- Grounded, pedagogically useful explanations and valid citations.
- Consistent, explainable assessment evaluation.
- Reliable submission recovery and evidence integrity.
- Bounded graph traversal, retries and model usage.
- Efficient reuse of validated questions and retrieval results where appropriate.
- Responsive course-player interactions and clear execution states.
- Maintainable concept mappings and interpretable mastery rules.
- Resource-conscious local development and provider-independent integration where practical.
- Traceability of learning evidence, grading and important recommendations.

### 7.2 Edge Cases and Recovery

| Scenario | Required behavior |
|---|---|
| No transcript available | Use other authorized material and disclose missing coverage. |
| No indexed lesson content | Provide clearly labeled supplementary assistance where permitted; do not fabricate citations. |
| Missing playback timestamp | Use available lesson context and disclose the limitation when relevant. |
| Ambiguous question or course reference | Clarify only material ambiguity. |
| Student changes lesson during an answer | Keep original request context and use new context for subsequent requests. |
| Cold-start student | Use available context and declared knowledge; do not require onboarding or a diagnostic quiz. |
| Ambiguous or invalid generated question | Exclude, correct or invalidate transparently; do not treat it as reliable mastery evidence. |
| Alternative correct descriptive answer | Accept based on semantic correctness and the applicable rubric. |
| Questionable AI grading | Permit flagging and controlled reassessment. |
| Student skips a question | Record separately from demonstrated misunderstanding. |
| Student uses hints | Distinguish assisted from independent performance. |
| Duplicate quiz submission | Prevent duplicate grading and mastery updates. |
| Network failure | Preserve available answers and support safe recovery where feasible. |
| Model quota exhausted | Preserve submitted answers and report pending or unavailable evaluation. |
| Graph service unavailable | Offer ordinary grounded tutoring where feasible and identify missing graph analysis. |
| Cyclic or invalid graph relationship | Bound traversal and withhold unsupported prerequisite conclusions. |
| Contradictory assessment evidence | Qualify mastery and recommend reassessment when helpful. |
| Course content changes | Preserve historical assessment basis and use current authorized evidence for new requests. |
| Course removed or access revoked | Revalidate permissions and restrict protected material, including historical output. |
| Prompt injection in content or answer | Treat embedded instructions as untrusted data; enforce access and grading rules independently. |
| Unauthorized bulk transcript request | Reject restricted extraction and disclosure. |
| No suitable revision resource | Explain the coverage gap; do not invent links or resources. |
| Student rejects roadmap revision | Preserve the saved roadmap according to MOD-02. |
| Malformed structured response | Use safe readable fallback where feasible. |
| Student cancels generation | Follow MOD-01 cancellation semantics and accurately report incomplete work. |

### 7.3 Execution Visibility

Reuse MOD-01 streaming, execution progress, cancellation and failure handling. Relevant user-facing statuses may include:

- Checking access to the lesson.
- Retrieving relevant learning material.
- Identifying related concepts and prerequisites.
- Generating and validating practice questions.
- Evaluating submitted answers.
- Updating concept-level assessment evidence.
- Preparing revision recommendations.

Statuses must reflect actual operations. Do not expose private model reasoning, hidden prompts, answer keys that are not yet eligible for review, credentials or sensitive tool outputs.

### 7.4 Evaluation and Observability

The module shall provide representative test fixtures, supporting evidence and execution information for shared MOD-07 evaluation. Educational grading of students is MOD-03 functionality; evaluating the correctness of the AI grader itself is MOD-07 functionality.

| Evaluation area | Proposed check |
|---|---|
| Context accuracy | Expected course, lesson and available timestamp selected |
| Retrieval relevance | Relevant authorized lesson evidence retrieved for reviewed questions |
| Answer faithfulness | Material course-grounded claims supported by retrieved sources |
| Citation correctness | Source exists and supports the associated claim; location metadata is accurate |
| Quiz validity | Questions are answerable, non-duplicative and have valid expected answers |
| Difficulty appropriateness | Cognitive demand matches intended difficulty on reviewed fixtures |
| Grading accuracy | Agreement with reviewed reference answers and rubrics |
| Grading consistency | Equivalent answers receive comparable evaluations |
| Misconception detection | Reviewed incorrect answers map to expected conceptual misunderstandings |
| Mastery adaptation | Controlled sequences of evidence produce explainable estimate changes |
| Graph grounding | Actual retrieved relationships support prerequisite recommendations |
| Personalization | Appropriate differences across controlled learner profiles |
| Learning path integration | Relevant assessment evidence reaches MOD-02 and revision rules remain intact |
| Security | Cross-user, unauthorized retrieval and adversarial grading requests are rejected |
| Resilience | Failed, cancelled or repeated operations preserve assessment integrity |

Requirements:

- Include representative grounded questions, missing-source cases, alternative correct answers, partial-credit examples, incorrect answers and adversarial answer submissions.
- Include deterministic expected-result fixtures for objective grading, duplicate submission handling, resource authorization and assessment evidence aggregation.
- Include controlled student profiles with unknown, weak, improving and contradictory learning evidence.
- Demonstrate the actual contribution of graph-derived evidence in a representative indirect-prerequisite diagnosis; do not assume GraphRAG improves every educational query.
- Preserve enough authorized evidence to evaluate citations, generated questions, scoring outcomes, graph grounding and mastery decisions.
- Reuse RAGAS for applicable RAG evaluation and Langfuse for shared tracing where selected in MOD-07; do not rely on RAG metrics alone to establish pedagogical or grading accuracy.
- Use reviewed educational examples and deterministic checks alongside applicable LLM-based evaluation.
- Avoid unnecessary sensitive student data in traces and evaluation datasets.
- Do not invent evaluation results or claim quality improvements before measurement.

Benchmark sizes, quantitative thresholds, tracing schemas, evaluator selection and model configuration remain technical design decisions.

---

## 8. Technology and Learning Objectives

### 8.1 Practical Learning Objectives

- Lesson-aware conversational RAG and context engineering.
- Hybrid sparse and dense retrieval, RRF, reranking and metadata-aware evidence selection.
- Source citation grounding and timestamp-aware learning navigation.
- GraphRAG for direct and multi-hop prerequisite diagnosis.
- Canonical concept linking and provenance-aware graph traversal.
- Conditional AI behavior and adaptive teaching strategies.
- Structured generation and validation of questions, answer keys and rubrics.
- Deterministic and rubric-based semantic assessment, partial credit and uncertainty handling.
- Learner modeling, qualitative evidence aggregation and knowledge-tracing concepts.
- Adaptive assessment, question selection, retrieval practice and spaced repetition.
- Longitudinal learning analytics and explainable recommendations.
- Generative UI and contextual media-player integration.
- Assessment lifecycle integrity, retry safety and duplicate prevention.
- Retrieval-level authorization, content access control and cache isolation.
- Educational AI evaluation, reviewed fixtures and observability.

### 8.2 Technology Targets (Not Final Allocation)

| Technology or capability | Potential responsibility |
|---|---|
| GraphRAG, Neo4j and Cypher | Reuse MOD-02 educational graph and prerequisite retrieval |
| Hybrid RAG, RRF and reranking | Relevant lesson-level evidence retrieval |
| Qdrant | Candidate dense and sparse retrieval capability |
| Python and FastAPI | Agreed separate AI backend direction |
| AGNO | Potential specialized tutor capability where justified |
| LangGraph | Conditional or stateful workflows where justified |
| LangChain | Model and retrieval integrations where justified |
| Structured LLM outputs | Questions, rubrics, feedback and learning recommendations |
| Rule-based learner modeling | Initial transparent qualitative mastery estimates |
| NestJS | Authoritative platform services and access validation |
| React and TypeScript | Contextual tutor, assessments and learning visualizations |
| Mem0 | Shared MOD-06 personalization integration |
| RAGAS and Langfuse | Shared MOD-07 evaluation and observability |
| Lakera Guard | Candidate MOD-08 security integration, subject to free availability |
| MongoDB, Redis and Docker | Reuse where justified after technical design and codebase audit |

Final model selection, retrieval storage, graph representation, memory allocation, agent framework responsibilities and deployment architecture are intentionally unresolved. Do not introduce multiple frameworks that solve the same problem solely to increase the technology count.

### 8.3 Zero-Cost and Single-Developer Development Direction

- Start with a small representative catalogue and reviewed educational content.
- Use authorized, clearly labeled curated lesson fixtures before complete MOD-11 ingestion is available.
- Reuse MOD-01 assistant capabilities and MOD-02 graph/retrieval functionality.
- Prefer deterministic scoring for objective questions.
- Generate bounded question batches and reuse validated questions where appropriate.
- Use qualitative rule-based evidence aggregation initially.
- Keep revision scheduling interaction-driven.
- Consider lightweight local open-source components or available free-tier model access where suitable.
- Avoid custom model training, dedicated infrastructure for every tutor responsibility and unnecessary repeated LLM calls.

Free-tier availability, quotas, licensing, model suitability and local resource requirements must be verified before technical selection. No paid fallback shall be activated without approval. Representative fixtures support early development but do not substitute for verifying production course content, access and ingestion capabilities.

### 8.4 Differentiation from AI Invoice Auditor

The resume describes AI Invoice Auditor as a multilingual enterprise invoice auditing system using LangGraph, Google ADK, MCP, A2A, ERP validation, RAG-based querying and human-in-the-loop workflows. MOD-03 is intended to complement that experience with adaptive educational intelligence.

| Dimension | AI Invoice Auditor (resume-described focus) | StudyNotion AI — MOD-03 target |
|---|---|---|
| Primary intelligence | Enterprise workflow automation | Adaptive educational assistance |
| User modeling | Not a core stated capability | Longitudinal concept proficiency estimation |
| RAG | Invoice information retrieval | Contextual lesson-level evidence retrieval |
| GraphRAG | Not a core stated capability | Prerequisite diagnosis and remediation |
| Evaluation | Business and invoice correctness | Semantic understanding and formative assessment |
| Personalization | Not a primary stated objective | Individual teaching and practice strategies |
| Adaptation | Validation and human review | Continuous learning feedback loop |
| State | Workflow execution state | Evolving assessment and learning evidence |
| Frontend | Processing and auditing interface | Contextual course player and interactive generative UI |

The intended interview demonstration is a student asking a grounded lesson question, completing a targeted quiz, receiving rubric-based feedback, identifying a prerequisite weakness through actual graph retrieval, practising the relevant concept and triggering a MOD-02 roadmap reassessment. Any claimed implementation or performance improvement must be verified before being presented in a resume or interview.

---

## 9. Dependencies and User Workflows

### 9.1 Module Dependencies

| Module or platform capability | MOD-03 dependency or integration |
|---|---|
| MOD-01: Unified AI Assistant | Intent routing, context, conversation state, structured responses, streaming, cancellation, shared authorization and failure behavior |
| MOD-02: Course Discovery and GraphRAG | Canonical concepts, educational graph, hybrid retrieval, prerequisites, resource recommendations, readiness and adaptive learning paths |
| MOD-04: Intelligent Customer Support | Route platform, access, payment and enrollment support issues to the appropriate capability |
| MOD-05: Autonomous Transaction Agent | Handle explicit authorized purchase or refund requests; no tutor-owned transaction execution |
| MOD-06: Memory and Personalization | Persistent preferences, goals, reusable learning insights and relevant authorized history |
| MOD-07: Evaluation and Observability | Shared system-level tracing, grading quality evaluation, RAG evaluation and benchmark execution |
| MOD-08: AI Security | Prompt injection defense, resource-level retrieval authorization, tool restrictions and sensitive-data protection |
| MOD-09: Frontend Improvements | Tutor panel, interactive quizzes, learning dashboard, structured responses and mastery visualizations |
| MOD-10: Non-Functional Requirements | Quantitative quality, latency, reliability, resource and scalability targets |
| MOD-11: Course Content and Knowledge Ingestion | Authorized transcripts, documents, chunking, indexing, source versions and timestamp metadata |
| Existing NestJS services | Authenticated identity, course information, access, enrollment and applicable progress |

Missing future-module capabilities shall be identified rather than assumed to exist. Core tutoring and assessment development may use authorized curated fixtures and available platform data; full integrations remain required for applicable acceptance criteria. The dependencies do not mandate separate services or agents for each logical responsibility.

### 9.2 Capability Ownership

| Responsibility | Logical owner |
|---|---|
| Unified conversation, intent routing and coordination | MOD-01 |
| Course search, recommendations, graph relationships and goal-level skill gaps | MOD-02 |
| Saved learning path generation, reassessment and acceptance | MOD-02 |
| Course-aware explanations and adaptive teaching | MOD-03 |
| Quiz generation, grading and assessment history | MOD-03 |
| Concept-level misconception diagnosis, mastery evidence and revision recommendations | MOD-03 |
| General persistent user memory, preferences and goals | MOD-06 |
| Evaluating and observing the AI system | MOD-07 |
| Shared AI security controls | MOD-08 |
| Final frontend design and shared UI components | MOD-09 |
| Content preparation, transcription, indexing and source lifecycle | MOD-11 |
| Business data and resource authorization | NestJS |

MOD-03 evaluates student learning; MOD-07 evaluates the AI system. MOD-03 produces domain assessment evidence; MOD-06 provides reusable personalization and general long-term memory. MOD-03 consumes learning material; MOD-11 prepares and maintains that material. MOD-02 owns the educational graph and long-term learning paths.

### 9.3 Representative End-to-End Workflows

#### Workflow A: Contextual Doubt Solving

1. Student opens an authorized lesson and asks a question.
2. MOD-01 routes the request with current course and lesson context.
3. Backend validates relevant access rights.
4. Tutor retrieves relevant authorized lesson evidence and graph prerequisites where useful.
5. Tutor adapts the explanation to available student evidence and provides valid citations.
6. Student may navigate to the cited source, request another explanation or start practice.

#### Workflow B: Personalized Assessment

1. Student requests a lesson, course or weak-concept quiz.
2. Tutor resolves the scope, difficulty and relevant concepts.
3. Questions, answer keys, rubrics and evidence mappings are generated and validated.
4. Student answers the quiz through a supported structured interface.
5. Objective answers are scored deterministically; descriptive answers receive semantic rubric-based evaluation.
6. Results and feedback are presented and relevant assessment evidence is recorded without duplicate updates.
7. Student can review results and request targeted revision or reassessment.

#### Workflow C: Graph-Grounded Misconception Remediation

1. Tutor identifies a supported misconception or possible weakness from assessment evidence.
2. MOD-02 graph retrieval identifies relevant direct or indirect prerequisites.
3. Tutor presents a qualified hypothesis and recommends targeted foundational practice.
4. Follow-up assessment helps confirm or reject the hypothesis.
5. Tutor explains the result, updates relevant learning evidence and recommends the next useful activity.

#### Workflow D: Assessment-Driven Roadmap Adaptation

1. Student completes relevant tutor practice.
2. MOD-03 produces concept-linked assessment and mastery evidence.
3. Student accesses a saved roadmap or requests reassessment through MOD-01.
4. MOD-02 evaluates relevant changes and proposes a validated revision if necessary.
5. Student accepts or rejects material changes.
6. Existing progress and completed learning history remain preserved.

#### Workflow E: Cold-Start Student

1. Student requests an explanation with little or no recorded learning history.
2. Tutor uses available course context and explicit student preferences.
3. Tutor provides appropriate help without mandatory onboarding.
4. Student may request practice or, when P1 is available, an optional diagnostic assessment.
5. Subsequent verified observations inform future teaching and recommendations.

#### Workflow F: Personalized Revision Session

1. Student asks what to revise or opens the learning dashboard.
2. Tutor retrieves relevant authorized assessment evidence and learning resources.
3. Tutor recommends specific practice, lesson review or prerequisite clarification.
4. Student completes the selected activity and receives feedback.
5. Revision priorities are reassessed from new evidence. When P1 is available, applicable spaced repetition and retention recommendations are updated.

#### Workflow G: Restricted Content Request or Access Revocation

1. Student requests tutoring or historical material associated with a restricted resource.
2. Backend revalidates current permissions for that resource.
3. If access is denied, protected retrieval and presentation are prevented.
4. Tutor explains the limitation and may offer general supplementary assistance without reconstructing restricted material.
5. The student's own historical outcomes may remain visible under the applicable retention policy, without exposing protected source-derived content.

---

## 10. Implementation Priorities

### P0 — Essential

- FR-AT-001: Course-aware and lesson-aware tutoring.
- FR-AT-002: Grounded doubt solving and source citations.
- FR-AT-003: Adaptive teaching and explanation strategies.
- FR-AT-004: Personalized quiz generation.
- FR-AT-005: Quiz attempt lifecycle and assessment history.
- FR-AT-006: Intelligent answer evaluation and feedback.
- FR-AT-007: Weak-concept identification and misconception detection.
- FR-AT-008: GraphRAG-powered prerequisite diagnosis.
- FR-AT-009: Learning progress tracking and qualitative mastery estimation.
- FR-AT-010: Personalized revision and practice recommendations.
- FR-AT-011: Assessment-driven learning path integration.
- FR-AT-012: Contextual course player and structured learning responses.
- FR-AT-019: Authorization and paid course content protection.
- FR-AT-025: Tutor failure handling and assessment recovery.

### P1 — Subsequent Enhancement

- FR-AT-013: Diagnostic assessments.
- FR-AT-014: Adaptive quiz difficulty.
- FR-AT-015: Progressive hints and teach-back assessment.
- FR-AT-016: Spaced repetition and retention assessment.
- FR-AT-017: Personalized flashcards and structured study summaries.
- FR-AT-018: Additional non-executable question formats, including code questions and fill in the blanks.
- FR-AT-020: Timed assessments.
- FR-AT-024: Personalized concept mastery graph overlay.

Adaptive quiz difficulty is the recommended first enhancement after the reliable P0 assessment loop is available. Final implementation sequencing shall be decided during roadmap planning.

### P2 — Future Expansion

- FR-AT-021: Executable coding assessments, subject to separate security and scope approval.
- FR-AT-022: Multimodal tutoring using student-uploaded diagrams or screenshots.
- FR-AT-023: Advanced statistical or deep knowledge tracing, subject to sufficient evidence and future approval.

P0 represents essential final product behavior, not the first implementation phase. P1 enhancements build on the reliable core learning loop. P2 is not required for initial acceptance and does not supersede existing scope exclusions. Implementation order shall be finalized after the audit, non-functional requirements, architecture and technical design.

---

## 11. Scope Exclusions

The following are outside the initial MOD-03 implementation scope:

- Separate conversational assistants for individual courses.
- Independent course discovery, learning-path, transaction or support engines.
- Duplicate general-purpose memory or system-level evaluation/observability infrastructure.
- Video hosting, transcription, document ingestion and indexing pipeline implementation (MOD-11).
- Voice-based AI tutoring and live video analysis.
- AI video generation and automatic creation of full courses.
- Instructor-specific or administrator-specific AI agents.
- Unrestricted internet browsing or external course scraping.
- Arbitrary code execution or unapproved executable coding assessment environments.
- Custom model training, reinforcement learning-based teaching and mandatory deep knowledge tracing.
- AI examination proctoring and official AI-issued certification.
- Guaranteed mastery, professional competence or employment outcomes.
- Autonomous scheduled background learning agents and external reminder notifications.
- New mandatory mastery-based lesson or enrollment restrictions.
- Real-money autonomous transactions or unapproved paid dependencies.

Relevant MOD-01 and MOD-02 exclusions remain applicable. P2 proposals require separate review before implementation, particularly where they would change existing security or scope restrictions.

---

## 12. Module Acceptance Checklist

This checklist is unverified at specification approval. Items shall be marked complete only after associated acceptance criteria have been verified.

### Contextual Tutoring and Grounding

- [ ] Current course, lesson and available playback context are correctly resolved.
- [ ] Switching lessons updates subsequent context without corrupting in-flight requests.
- [ ] Course-grounded explanations use actual authorized retrieved evidence.
- [ ] Citations and available timestamps are valid and relevant.
- [ ] Supplementary AI explanations are clearly distinguished.
- [ ] Missing evidence and degraded retrieval are accurately communicated.
- [ ] Teaching approaches adapt to relevant learner evidence and explicit preferences.
- [ ] Cold-start students can receive assistance without mandatory assessments.

### Quiz Generation and Evaluation

- [ ] Lesson, course and weak-concept quizzes are supported.
- [ ] P0 question formats and difficulty levels are supported.
- [ ] Generated questions, expected answers and rubrics are validated.
- [ ] Duplicate, ambiguous or invalid questions are handled appropriately.
- [ ] Answer keys are not exposed prematurely.
- [ ] Objective questions are scored deterministically.
- [ ] Descriptive and scenario-based answers receive grounded rubric-based feedback.
- [ ] Equivalent correct answers and applicable partial credit are handled appropriately.
- [ ] Students can flag questionable grading and receive controlled reassessment.
- [ ] Assessment history persists with original questions and evaluation criteria.
- [ ] Skipped and assisted responses remain distinguishable.
- [ ] Duplicate submissions and retries do not duplicate grades or evidence.
- [ ] Failed or interrupted evaluation does not fabricate results or corrupt learning records.

### Adaptive Learning, GraphRAG and Progress

- [ ] Assessment evidence maps to relevant canonical concepts.
- [ ] Misconceptions and supported weaknesses are identified and explained.
- [ ] Unknown proficiency is distinct from absent or weak knowledge.
- [ ] Actual graph retrieval supports relevant direct and indirect prerequisite diagnosis.
- [ ] Suspected prerequisite weaknesses are qualified until supported by evidence.
- [ ] Course completion, actual quiz scores and qualitative mastery are distinguishable.
- [ ] Mastery estimates respond appropriately to new and contradictory evidence.
- [ ] Students can inspect relevant supporting learning evidence.
- [ ] Revision recommendations target relevant concepts and authorized resources.
- [ ] Existing authorized courses are considered before additional purchases.
- [ ] Tutor evidence supports MOD-02 learning path reassessment.
- [ ] Material roadmap revisions require student acceptance.
- [ ] Learning recommendations do not impose new lesson or enrollment restrictions.

### Frontend, Authorization and Resilience

- [ ] The contextual course player tutor uses the shared MOD-01 assistant.
- [ ] Opening and closing the tutor preserves normal playback and conversation state.
- [ ] Supported interactive quizzes, feedback and mastery summaries render correctly.
- [ ] Authorized citations navigate to relevant available learning resources.
- [ ] Guests and unauthorized students cannot access restricted tutor functionality.
- [ ] Resource permissions are enforced throughout retrieval, generation and presentation.
- [ ] Revoked access protects historical and cached restricted content.
- [ ] Student assessments and mastery evidence are isolated across users.
- [ ] Prompt injection cannot bypass authorization or grading rules.
- [ ] Graph or provider failures degrade accurately or return clear errors.
- [ ] Cancellation and assessment recovery follow approved behavior.
- [ ] Existing platform functionality remains operational.
- [ ] Supporting evidence and relevant traces are available for authorized evaluation.
- [ ] Relevant educational fixtures and deterministic automated tests are implemented and passing.
- [ ] No unapproved paid dependency is introduced.

### P1 Acceptance (When Implemented)

- [ ] Optional diagnostic assessments produce qualified proficiency evidence.
- [ ] Adaptive quizzes select appropriate subsequent difficulty and concept coverage.
- [ ] Progressive hints and teach-back produce useful grounded assistance.
- [ ] Spaced repetition recommendations adapt to retention evidence.
- [ ] Personalized flashcards and structured notes remain grounded and authorized.
- [ ] Additional non-executable question formats work without falsely claiming runtime execution.
- [ ] Timed assessment states and results are handled consistently.
- [ ] The concept mastery overlay reuses bounded MOD-02 graph exploration and protects private evidence.

P2 capabilities are not required for initial module acceptance.

---

## 13. Instructions for Implementation Agents

1. Treat this document as an approved functional specification, not a finalized technical design.
2. Read `PRODUCT_VISION.md`, `AGENTS.md`, `ARCHITECTURE.md`, the approved MOD-01 and MOD-02 specifications and relevant technical design and dependency documents when available.
3. Inspect the existing codebase before implementation; verify actual lesson metadata, course-player behavior, access rules, progress tracking, content availability and business interfaces.
4. Do not assume that a resume statement, README or functional requirement proves that a capability is already implemented.
5. Preserve NestJS authority over business data and resource access; use authorized interfaces rather than directly overriding business records.
6. Reuse MOD-01 conversation, routing, streaming and structured response capabilities.
7. Reuse MOD-02 canonical concepts, educational graph and learning-path management rather than creating competing graph or planning systems.
8. Keep MOD-03 student assessment and mastery logic distinct from MOD-06 general-purpose memory, MOD-07 AI-system evaluation and MOD-11 ingestion.
9. Use actual retrieved evidence and valid citations; do not label unsupported inference as course-grounded or GraphRAG output.
10. Preserve distinctions among course completion, quiz results, inferred mastery, self-reports, assisted answers and unknown knowledge.
11. Prefer deterministic grading where sufficient; use established rubrics for semantic evaluation and preserve original assessment context.
12. Ensure invalid, uncertain or repeated operations cannot silently corrupt mastery evidence.
13. Enforce authorization throughout protected retrieval and presentation, including historical and cached material.
14. Do not introduce unapproved progression restrictions, automatic roadmap replacement, bulk proprietary content extraction, background learning agents, paid dependencies or arbitrary code execution.
15. Implement only assigned requirements and preserve the approved scope and priorities.
16. Identify requirement conflicts, missing dependencies, data limitations and unresolved technical decisions before architecture-changing assumptions.
17. Associate implementation tasks, fixtures and automated tests with relevant FR-AT and BR-AT identifiers.
18. Measure educational quality and security behavior before claiming improvements or completion.
19. Mark implementation items complete only after associated acceptance criteria are verified.
20. Document decisions, limitations, changes and test results.

---

## 14. Pending Technical Decisions

The following remain intentionally unresolved until the codebase audit, non-functional requirements, architecture and technical design phases:

- Availability and completeness of existing course-player context, course metadata, transcripts, documents and progress records.
- Representative lesson corpus, reviewed assessment fixtures and educational concept coverage.
- Lesson and playback context contracts, context selection and citation representation.
- Integration with MOD-11 source versions, timestamp metadata, index updates and access-aware retrieval.
- Retrieval scope, filtering order, chunk selection, reranking, graph expansion and context construction.
- Canonical concept mapping and handling of unsupported or ambiguous concepts.
- Quiz generation prompts, validation methods, question reuse, permitted counts and resource limits.
- Question, attempt, answer, rubric and assessment-history representation and persistence.
- Objective scoring policies, including multiple-correct partial credit, and semantic rubric evaluation criteria.
- Grading uncertainty, reassessment, correction and evidence supersession behavior.
- Mastery evidence aggregation, qualitative transition criteria, recency and difficulty weighting, and alignment with MOD-02 skill-level profiles.
- Distinction between assessed knowledge, exposure, declared proficiency and other contextual signals in persistence and presentation.
- Adaptive question selection, diagnostic coverage, hint tracking and spaced repetition algorithms.
- Historical assessment access, retention, restricted derived-content representation and cache invalidation after access changes.
- Business-service interfaces, inter-service authentication and authorization enforcement strategy.
- MOD-02 evidence exchange and interaction-driven roadmap reassessment contracts.
- MOD-06 memory and personalization integration boundaries and evidence reuse.
- Agent responsibilities, orchestration patterns, model selection and framework allocation.
- Tutor panel, quiz components, dashboard navigation and structured response contracts.
- Evaluation fixtures, grading agreement criteria, citation metrics, tracing schemas and quantitative acceptance targets.
- Free provider availability, quotas, licensing, local resource budgets, retry limits and deployment strategy.

Examples, conceptual workflows, qualitative labels and candidate technologies in this document must not be treated as finalized implementation architecture or database schemas.

---

## 15. Change History

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 2026-12-15 | Initial functional requirements consolidated from the approved MOD-03 discussion. | Approved |

## Phase 2 approved amendments — revision 1 · 2026-12-20

The owner approved P2-07, P2-08, P2-09, P2-10 in the [Phase 2 decision register](reconciliation/DECISION_REGISTER.md). These normative amendments take precedence where earlier text describes the same issue as pending or gives different terms. Original requirement IDs, source positions and version history are retained.

- `FR-AT-002`, `FR-AT-019`. Use authorized, reviewed course evidence under MOD-11. On effective entitlement revocation, deny new restricted retrieval and suppress protected history payloads, including restricted questions, excerpts and solutions. Preserve minimal authorized progress and formative score/status under the applicable retention policy. Independent access grounds remain valid.
- `FR-AT-004`–`FR-AT-011`, `FR-AT-015`, `BR-AT-006`, `BR-AT-013`. Grade MCQs deterministically and use accepted variants or reviewed rubrics for short/descriptive answers and partial credit. Review or retry uncertain grading without mastery updates. Keep attempts tied to original versions, record corrections and reassessments as distinct evidence, distinguish assisted attempts, and display recency without automatic mastery decay. Material saved roadmap revisions require student acceptance under MOD-02.
- `FR-AT-009`, `BR-AT-004`. Authorized progress and assessment operate when personalization is off. Completion remains activity evidence.
