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

**Reversibility.** Mark each top idea as a two-way door (easy to roll back: a flag, a copy change, an optional step) or a one-way door (hard to undo: data migration, pricing, removing a feature users rely on, a public promise). Two-way doors can ship behind a flag after a light check; one-way doors need stronger evidence first.

## Cheapest test

Pick the cheapest test that could prove the riskiest assumption wrong. Define the pass criterion before running it.

| Test | Cost | Good for |
|---|---|---|
| Check existing data (analytics, support tickets, reviews, search logs) | Hours | Does the problem exist at scale? |
| Desk research and competitor check | Hours | Has this pattern worked elsewhere? |
| Concept test (show a short description or storyboard, ask about value and intent) | 1-3 days | Do users see value in the idea before anything is designed? |
| Preference test (show 2-3 concepts side by side) | 1-2 days | Which direction do users prefer, and why? |
| 5-second or first-click test | 1-2 days | Is the element noticed and understood? |
| Prototype usability test with 5 users | Days | Can users complete the task? |
| Fake door (painted door) | Days | Do users want it enough to click? |
| Concierge or Wizard of Oz (humans do it behind the scenes) | Days to weeks | Is the value real before automating it? |
| A/B test or feature flag rollout | Weeks | Does it move the metric without hurting guardrails? |
| Beta with a small segment | Weeks | Does it hold up in real use? |

Write the test as: "We believe [assumption]. We will [test] with [who]. It is wrong if [pass criterion is not met]."

## Concept walkthrough (cognitive walkthrough)

For top ideas that change a flow or a screen. Walk through the idea step by step as a first-time user with a stated goal. At each step answer:

1. Will the user try to do the right thing here (does it match their goal)?
2. Will they notice that the right action is available?
3. Will they connect that action with their goal?
4. After the action, will they see that they made progress?

Every "no" is a usability risk: note the step and the reason, then fix the idea or add it to the riskiest assumptions. It checks the logic of the flow, not the visual design.

## Heuristic check (Nielsen's 10 usability heuristics)

For top ideas that change a flow or a screen, check the idea against the heuristics that apply and note only real violations, each with the step it affects and severity (minor, major, blocker).

| Heuristic | Question for the idea |
|---|---|
| Visibility of system status | Does the user always know what is happening and what was saved? |
| Match with the real world | Does it use the user's words and order of things? |
| User control and freedom | Can the user undo, go back or leave without losing work? |
| Consistency and standards | Does it behave like the rest of the product and common conventions? |
| Error prevention | Does it prevent the likely errors instead of reporting them? |
| Recognition rather than recall | Is what the user needs visible, not remembered from another step? |
| Flexibility and efficiency | Does it work for new users and offer shortcuts to frequent ones? |
| Minimalist design | Does it show only what the decision at this step needs? |
| Error recovery | Do errors say what happened and how to fix it? |
| Help and documentation | If help is needed, is it at the point of need? |

A blocker lowers the idea's ease or safety score; say which.

## Pre-mortem (deep mode)

For each of the top 3 ideas:

1. Define failure in observable terms ("activation did not rise and support tickets doubled"). Then write one sentence in the past tense: "Six months after launch, <idea> failed: <failure>."
2. List 5-8 reasons it failed, from different angles: users, the design itself, other flows, the team and timeline, technology, business. Each reason is a specific story ("new users took the template for sample data and deleted it"), not a category ("adoption risk"). Add one inversion: what would guarantee failure?
3. Rate each reason by likelihood and impact (low, medium, high) and name its **early warning sign**. Force a ranking: not everything can be high.
4. For the top 2-3 reasons, choose a mitigation: **prevent** (change the design so it cannot happen), **detect** (a guardrail metric or check that shows it early) or **respond** (a rollback or fallback ready in advance).
5. Decide: **tripwires** (conditions that pause or roll back the launch, such as "conversion drops more than 3% for 3 days") and a verdict: go, go with changes, or hold until a named risk is reduced.

## Side effects check

Before recommending, ask for each top idea:
- Who else is affected: other user roles, support, sales, operations?
- Which metric could get worse (guardrail)?
- Does it change behavior in other flows (habits, expectations)?
- Will it trigger a balancing loop later (more prompts -> more opt-outs, more discounts -> waiting for discounts), and after what delay?
- Does it add long-term cost: maintenance, content to keep updated, edge cases?
