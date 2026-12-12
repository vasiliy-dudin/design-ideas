# Deep Mode and Optional Methods

Read this file in deep mode, or when the user asks for one of these methods (ICE, RICE, Kano, impact-effort matrix, Pugh matrix, heuristic evaluation, pre-mortem).

## Pugh matrix
1. Baseline = the current design, or "doing nothing" (the users' current workaround) for a new feature. Every criterion for the baseline is 0.
2. For each top idea and criterion, mark + (better), 0 (same), - (worse).
3. Count pluses and minuses. Do not just sum: an idea with many pluses and one severe minus may need a fix, not a rejection.
4. Look for hybrids: take the strongest pluses of two ideas and combine them; check whether the hybrid removes the minuses.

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

## Pre-mortem

For each of the top 3 ideas:

1. Define failure in observable terms ("activation did not rise and support tickets doubled"). Then write one sentence in the past tense: "Six months after launch, <idea> failed: <failure>."
2. List 5-8 reasons it failed, from different angles: users, the design itself, other flows, the team and timeline, technology, business. Each reason is a specific story ("new users took the template for sample data and deleted it"), not a category ("adoption risk"). Add one inversion: what would guarantee failure?
3. Rate each reason by likelihood and impact (low, medium, high) and name its **early warning sign**. Force a ranking: not everything can be high.
4. For the top 2-3 reasons, choose a mitigation: **prevent** (change the design so it cannot happen), **detect** (a guardrail metric or check that shows it early) or **respond** (a rollback or fallback ready in advance).
5. Decide: **tripwires** (conditions that pause or roll back the launch, such as "conversion drops more than 3% for 3 days") and a verdict: go, go with changes, or hold until a named risk is reduced.

## Other scoring methods (on request or when they fit)

### ICE and RICE
- **ICE** = Impact x Confidence x Ease, each 1-10. Fast; good for many small ideas.
- **RICE** = Reach x Impact x Confidence / Effort. Use only when reach can be estimated from data (users per period affected). Impact: 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal. Confidence: 100%, 80%, 50%.
- **Estimating reach without exact data (Fermi):** write it as a product of factors you can estimate, for example "monthly visits to the screen x share who hit the problem x share the idea reaches". Give each factor a low and a high value with a basis, multiply for the range, and report the range rounded to one significant figure. Mark it as an estimate and name the factor that moves it most.

### Kano classification
Classify each top idea by expected user reaction:
- **Basic** (must-be): users expect it; absence frustrates, presence goes unnoticed.
- **Performance**: more is better, linear satisfaction.
- **Delighter**: unexpected; absence is fine, presence delights.
- **Indifferent** or **reverse**: no effect, or some users dislike it.
Fix missing basics first; one delighter can differentiate. Without survey data, the classification is a hypothesis.

### Impact-effort matrix
Plot ideas on value (user + business) vs effort:
- High value, low effort: quick wins, do first.
- High value, high effort: big bets, validate before building.
- Low value, low effort: fill-ins, do if cheap.
- Low value, high effort: drop.
