# Walk through a purchase that lost its response

Use paper or synthetic fixtures only. These exercises are pending owner study.

1. Start at [studentFeaturesAPI.js](../../../src/services/operations/studentFeaturesAPI.js#L245-L261) and [verifyPayment](../../../nest-server/src/course/course.service.ts#L519-L550). Mark who selects courses, what signature verification establishes and when cart state disappears. Compare the [six sequences](TRANSACTION_AGENT_TECHNICAL_DESIGN.md#six-sequence-fixtures).
2. Sketch `execution/workflow.py::build` and `execution/tools.py` from [Agno routing](AGENT_ORCHESTRATION_TECHNICAL_DESIGN.md) and [contracts](SPECIALIST_AND_TOOL_CONTRACTS.md). Route “buy the second one” once with a stable ordered result and once after a price change. Write the closed DTO and rejected fields. Count planner, specialist and tool attempts.
3. Pause at [approval](HUMAN_APPROVAL_AND_RECOVERY_DESIGN.md). Draw SQLite execution version 4 and Mongo action version 7. Race a lost reply, a duplicate decision and two resumes. Mark where each command key, fence and checkpoint matters. Explain why an interrupted worker cannot reuse delegation.
4. In proposed `commerce/reconciliation.service.ts` trace 70000 + 30000 paise with two competing refunds and a late webhook. Make a table of held, returned, available and effective access after each event. Compare [support escalation](CUSTOMER_SUPPORT_TECHNICAL_DESIGN.md) with verified repair.
5. Sketch `BlockHost.tsx` from the [registry](GENERATIVE_UI_TECHNICAL_DESIGN.md). Feed a forged price, a stale termsRef and a safe course list. Identify the exact GET needed before enabling a button. Evaluate your predictions against [C1–C12](AGENTIC_WORKFLOW_TEST_SPECIFICATION.md).

Interview prompts

- Why return a wait from a function step when Agno supports native human review? What observation would trigger the fallback?
- Which invariant survives two valid provider payment IDs for one intent? Why is deduplicating webhook IDs insufficient?
- How can a terminal assistant response coexist with an unsettled refund? Which view works after FastAPI stops?
- How would you prove that a visually hidden answer key never reached an unauthorized client?
