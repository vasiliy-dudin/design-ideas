# Problem Framing

A well-framed problem decides the quality of the ideas. Work through the sections that fit the input. Skip the rest.

## 1. Reading the input

### Screenshots, mockups, Figma frames

First describe, then judge.

1. **Inventory**: list the elements on screen, top to bottom, with their role (primary action, secondary action, content, navigation, status, input).
2. **Task and place in the flow**: what is the user trying to do here, what came before, what comes next.
3. **Screen scan**: check each item and note concrete findings with the element they refer to.

| Check | Question |
|---|---|
| Primary action | Is there one obvious next step? Is it where the eye and hand end up? |
| Scanning order | Does the visual order match the order of decisions the user makes? |
| Grouping | Are related controls close together and unrelated ones apart? |
| Distance and effort | How far does the pointer or thumb travel between frequent actions? How many taps? |
| Status | Does the user see what is happening, what is saved, what failed? |
| Recognition over recall | Does the user have to remember something from another screen? |
| Error prevention | Can the user make an error that the design could prevent? Can they undo? |
| Hidden things | What is behind menus, tabs or scrolling that users need often? |
| Density | Too many choices at once, or too little information to decide? |
| Consistency | Does this screen behave unlike similar screens in the product? |
| Edge states | Empty, loading, error, long content, first use, power use |

### Code

Read the component, its props and states, the data it receives, and the conditions that change what is shown. Note:
- data the system already has but does not show or use (a resource for zero-UI ideas)
- states the design does not cover
- hard constraints (API limits, legacy components)

### Research data

1. Extract **observations**: what people did or said, with a source reference.
2. Turn them into **pains** (what blocks or annoys) and **gains** (what they hope for).
3. Cluster similar pains. Count how many sources support each cluster; that is its evidence weight.
4. Write jobs to be done for the strongest clusters (section 3).
5. Quote sparingly, only to anchor a pain.

## 2. Problem statement

> [User] trying to [job] in [context] struggles with [obstacle], which leads to [user consequence] and [business consequence].

Check: is the obstacle a cause, not a solution in disguise? "Users need a wizard" is a solution. "Users do not know which plan fits them" is an obstacle.

## 3. Job to be done

> When [situation], I want to [motivation], so I can [outcome].

Add the emotional side (how they want to feel) and the social side (how they want to be seen) when it matters. Name the current workaround: what users do today instead.

## 4. Root causes / Анализ причинно-следственных цепочек (ПСА)

Use a **cause chain** (TRIZ cause-effect chain analysis, close to 5 Whys but branching):

1. Start from the target problem: "Users abandon the checkout form".
2. Ask "why?" and write each direct cause. Each "why" answers the previous cause, not the original problem. A cause can have several children. Mark each link `fact` (seen in data, research or the product) or `assumption`.
3. Mark links as **AND** (all causes needed) or **OR** (any one is enough).
4. Stop at causes outside the project's control or at physical, legal or business limits.
5. Pick 1-3 **key causes**: the ones where breaking the chain is cheapest or kills the most branches. Breaking one cause under an AND link is enough; under an OR link, every branch must be broken.

Check the chain before using it:
- **Reverse test:** read it from the bottom up with "therefore". Each step must follow from the one below.
- **Stop test:** if a branch ends at "user error", "users don't read" or "not enough time", ask why once more. These name a missing safeguard in the design, not a cause.

If causes spread widely, group them first (a fishbone view): user (knowledge, motivation, context of use), interface (visibility, wording, layout), flow (steps, order, dead ends), content and data, system (speed, errors, integrations), business rules (pricing, policies). Chain the top two or three groups.

**Feedback loops (metric and growth problems).** Look for loops around the target metric:
- **Reinforcing:** growth feeds growth, or decline feeds decline (more teammates -> more value -> more invites).
- **Balancing:** a push creates its own brake (more notifications -> more opt-outs -> smaller reach).
- **Delay:** the time between a change and its effect. A long delay hides the result and tempts teams to push harder.

Write each loop as "A -> B -> C -> A (reinforcing or balancing)". Ideas that strengthen a reinforcing loop or remove the cause of a balancing one beat ideas that only push the metric harder.

Write the chain as an indented list.

## 5. Constraints

| Must keep | Cannot change | Open (can change) |
|---|---|---|
| What works and must survive | Business rules, legal, platform, tech limits, brand | Everything else |

Challenge each "cannot change" once and name its basis: a law, a platform rule, a contract, a measured technical limit, or a documented need of users. If the only basis is habit, "how it has always been" or "competitors do it", it is an assumption: move it to open.

## 6. Success signal

The behavior or metric that shows the problem is solved: completion rate, time to first value, support tickets, retention of a cohort. One primary signal plus guardrails (what must not get worse).

## 7. Ideal Final Result (IFR) / Идеальный конечный результат (ИКР)

> The [existing element or the user's context] itself [delivers the result], without [new screens, extra steps, cost, harm], while [keeping what works].

- Write the strongest version first: "the problem does not exist" or "the function is done with no interface at all".
- Then relax step by step until it looks reachable. Each step is a direction for ideas.
- Ask: what in the system or around it could do the job by itself (data, defaults, context, other users, time, the device)?

Example: "The form itself knows the shipping address, without asking for it, while still letting users change it."

## 8. Contradictions / Противоречия

Climb three levels. Each level gives sharper ideas.

**Administrative contradiction / административное противоречие (АП)** (the plain need): "We need to collect more data from users, but every extra field loses users."

**Technical contradiction / техническое противоречие (ТП)** (improving one parameter worsens another). Write it as a pair:

- TC-1: If the form **has many fields**, then the business **gets complete data**, but users **spend more effort and drop off**.
- TC-2: If the form **has few fields**, then **effort is low**, but **data is incomplete**.

Pick the TC where the **main function** of the system is best served and resolve its downside. Map both parameters to the 39 TRIZ parameters in triz-matrix.md if you plan to use the matrix.

**Physical contradiction / физическое противоречие (ФП)** (one element must have opposite properties): "The form must have **many** fields, to get full data, and **few** fields, to keep effort low." Resolve it with the separation principles in triz-core.md.

### Common product and UX contradictions

Matrix parameters and principles for most of these are in triz-matrix.md, section "Product contradictions".

| Want | But |
|---|---|
| Powerful, many features | Simple, easy to learn |
| Discoverable actions | Clean, uncluttered screen |
| Fast, one-tap action | Safe, confirmed, reversible |
| Personalized | Private, no data collection |
| Collect data from users | Low friction |
| Dense, much information | Readable, calm |
| Consistent with the rest of the product | Optimal for this specific case |
| Guided, step by step | Free, expert speed |
| Monetization, upsell | Trust, no pressure |
| Thorough onboarding | Fast time to value |
| Notify about everything important | Do not interrupt |
| Show everything for comparison | Fit on a small screen |

## 9. How might we

Before writing the questions, check the level of the problem with an **abstraction ladder**:
- Ask "Why?" to move up: "add autofill to the address field" -> "get a complete address" -> "deliver the order without friction". Higher questions open wider solutions (no address at all: pickup, digital delivery).
- Ask "How else?" to move down: "deliver without friction" -> "reuse a known address", "take location from the device". Lower questions give concrete directions.
- Pick the level that the constraints allow. Write questions on two levels when the right one is unclear.

Write 3-5 questions from the key causes and contradictions.

- Too broad: "How might we improve checkout?"
- Too narrow (hides a solution): "How might we add autofill to the address field?"
- Good: "How might we get a complete shipping address without the user typing it?"

## 10. Problem type

Pick one primary type for the method selector, and a secondary one if needed.

| Type | Description |
|---|---|
| A. Feature discovery | Find new capabilities or value for users or the business |
| B. Flow and friction | A task takes too long, too many steps, users drop off or make errors |
| C. Layout, placement and navigation | Where elements go on a screen (grouping, order, hierarchy of actions) and where features live in the product (navigation, menus, information architecture) |
| D. Component and pattern choice | Which control or interaction pattern fits (tabs vs segmented control, modal vs inline, etc.) |
| E. User vs business conflict | What the business wants hurts the user experience, or the reverse |
| F. Metric and growth | Move a specific metric: activation, conversion, retention, engagement |
