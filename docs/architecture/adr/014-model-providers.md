# ADR-014 — Admit only qualified zero-cost model operations

**Status** — Accepted with amendments · 2026-12-20 · Verification pending

**Relevant requirements** — P2-12, `BR-UA-009`, `FR-AS-009`, `FR-AS-023`, `FR-KI-008`, `NFR-005`, `NFR-006`, `NFR-022`. [Revision 1](../../requirements/reconciliation/DECISION_REGISTER.md#owner-approvals) · [Accepted architecture](../HIGH_LEVEL_ARCHITECTURE.md#decisions-for-review)

## Context

A listed free tier or existing subscription cannot establish API entitlement. Audience restrictions, data use, retention, workload limits and local RAM affect which operations can run. ADR-006 rules out paid fallback.

## Decision

The current scope is a local personal portfolio operated by one adult with synthetic demonstration accounts and authorized test data. A public repository does not expose the running client. Assess actual use now. Require a fresh eligibility and privacy review before public deployment or real users.

Prefer qualified zero-cost hosted generation, initially Gemini API, with Groq GPT-OSS 20B as secondary comparator. Keep calls disabled until current terms, actual account entitlement, available models, quotas, data processing and hard ₹0 controls qualify. Require task quality benchmarks before adoption.

Use configurable capability-aware adapters with shared reservation and accounting. Select separately qualified revisions for routing, reasoning, extraction, grading and evaluation where justified. Never silently substitute a provider or send unauthorized private or protected data. Report unsupported capabilities as blocked. Start retrieval with local BGE and compare Gemini Embeddings under separate qualification.

## Alternatives

Compare Gemini Flash-Lite and Flash by task. Consider other free hosts such as Workers AI for embeddings only for a specific benefit. Limit 0.5B–1.5B local Qwen to offline experiments or validated bounded fallbacks. Complex assistant, tutor and transaction workflows cannot rely on these as equivalent replacements.

## Trade-offs and consequences

A smaller local model can fail quality or latency. Hosted options introduce quota contention, data handling and lifecycle risk. Do not switch providers on private data, evade a refusal or silently change the vector space. No provider is selected for unrestricted learner use.

## Verification needs

Recheck terms, audience, region, billing lockout, active project limits, downstream tools and deletion. Test quota races, unknown consumption, structured outputs, interruption, refusal and cold/warm quality on the same approved fixtures. Escalate unmet requirements for owner review.

[Design and comparison](../ai/LLM_PROVIDER_EVALUATION.md) · [Decision matrix](../ai/TECHNOLOGY_DECISION_MATRIX.md)
