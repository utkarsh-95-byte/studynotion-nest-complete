# ADR-013 — Separate adaptive advice from validated formative evidence

**Status** — Proposed · 2026-12-20 · Owner approval pending

**Relevant requirements** — P2-08, P2-09, P2-10, `FR-AT-002`, `FR-AT-004`–`FR-AT-011`, `FR-AT-019`, `FR-AT-025`, `FR-CD-012`, `FR-EO-008`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

Lesson completion indicates activity. A hinted correct answer and an independently correct application support different conclusions. A later question correction must not silently change the meaning of a submitted attempt.

## Proposed decision

Ground explanations and practice in permitted material. Let FastAPI propose items, rubric evidence and advice. Nest validates and preserves original questions, assistance, submissions, scoring basis and results. Score objective items deterministically. Use accepted variants or reviewed rubrics for partial credit. Hold uncertainty for review or retry. Require learner acceptance of material saved-path changes.

## Alternatives

A curated objective baseline simplifies verification while leaving descriptive grading incomplete. Learned knowledge tracing needs calibrated longitudinal data. Unreviewed model scoring cannot provide the required authority.

## Trade-offs and consequences

Versioning and rubric review add storage and effort. Evidence can remain unknown. Use recency without automatic decay. Keep authoritative progress independent of optional memory and recheck restricted history before display.

## Verification needs

Test duplicate submissions, interrupted grading, assisted and skipped work, corrections, reassessment, ambiguous answers, inaccessible solutions and plan rejection. Verify MCQs, descriptive MAE and rubric agreement independently. Preserve an owned safe score when its protected payload is suppressed.

[Design and comparison](../ai/MEMORY_AND_TUTOR_ARCHITECTURE.md) · [Owner review](../ai/TECHNOLOGY_DECISION_MATRIX.md)
