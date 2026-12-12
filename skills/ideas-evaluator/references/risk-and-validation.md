# Risk and Validation

## Riskiest assumption

For each top idea, list the assumptions it depends on, by type:

| Type | Question |
|---|---|
| Desirability | Do users want this? Will they notice and use it? |
| Usability | Can users understand and operate it? |
| Feasibility | Can we build it with our tech, data and team? |
| Viability | Does it work for the business: cost, revenue, legal, brand? |

Rate each assumption on **importance** (if wrong, does the idea fail?) and **evidence** (how much we know). The riskiest assumption is important and has little evidence. Test it first.

## Cheapest test

Pick the cheapest test that could prove the riskiest assumption wrong. Define the pass criterion before running it.

| Test | Cost | Good for |
|---|---|---|
| Check existing data (analytics, support tickets, reviews, search logs) | Hours | Does the problem exist at scale? |
| Desk research and competitor check | Hours | Has this pattern worked elsewhere? |
| 5-second or first-click test | 1-2 days | Is the element noticed and understood? |
| Prototype usability test with 5 users | Days | Can users complete the task? |
| Fake door (painted door) | Days | Do users want it enough to click? |
| Concierge or Wizard of Oz (humans do it behind the scenes) | Days to weeks | Is the value real before automating it? |
| A/B test or feature flag rollout | Weeks | Does it move the metric without hurting guardrails? |
| Beta with a small segment | Weeks | Does it hold up in real use? |

Write the test as: "We believe [assumption]. We will [test] with [who]. It is wrong if [pass criterion is not met]."

## Pre-mortem (deep mode)

For each of the top 3 ideas:

1. Imagine it shipped and failed six months later.
2. List 5-8 reasons it failed: users ignored it, it confused new users, it broke another flow, support load rose, the metric moved but revenue fell, it was slower to build than expected.
3. Rate each reason by likelihood and impact (low, medium, high).
4. For the top 2-3 reasons, write a mitigation: a design change, a test before launch, a guardrail metric, a rollback plan.

## Side effects check

Before recommending, ask for each top idea:
- Who else is affected: other user roles, support, sales, operations?
- Which metric could get worse (guardrail)?
- Does it change behavior in other flows (habits, expectations)?
- Does it add long-term cost: maintenance, content to keep updated, edge cases?
