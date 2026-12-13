---
name: ideas-evaluator
description: "Use when the user has two or more product, feature or UX design ideas or concepts and needs to choose among them: \"which should we build first?\", \"pick the best ones\", \"rank these ideas\", \"compare these concepts\", \"which option is better\", \"which of these is best\", \"какой вариант лучше\", \"how do we test these?\", \"выбери лучшие идеи\", \"что делать в первую очередь\", \"сравни концепции\", \"как проверить идею\". Ideas may come from ideas-ideator or any list: workshop notes, stakeholder suggestions, a design backlog. Keywords: prioritization, scoring, Pugh matrix, RICE, ICE, Kano, cognitive walkthrough, heuristic evaluation, validation. Not for generating new ideas (ideas-ideator), visual design critique, or engineering backlogs unrelated to design."
license: MIT
metadata:
  version: "0.2.5"
---

# Ideas Evaluator

Goal: a defensible choice of the best ideas for one product or UX problem, plus the cheapest way to check them. Keep judgment explicit: every score has a reason, every estimate is labeled as an estimate.

Reply in the user's language. Name TRIZ terms (ideality, contradiction, compromise) in both English and Russian, as in the ideas-ideator glossary; when replying in Russian, lead with the Russian term ("идеальность / ideality").

## Modes

| | Quick | Deep |
|---|---|---|
| When | The user wants a fast pick | The user asks for depth, the decision is costly, or stakeholders disagree |
| Criteria and weights | The weight set chosen in Step 0, stated up front | The chosen set, shown for confirmation or change |
| Comparison with the baseline | Skipped unless asked | Pugh matrix for the top 8 |
| Sensitivity check | One alternative weight set | Three alternative weight sets |
| Usability check | Concept walkthrough for top ideas that change a flow | Walkthrough and heuristic check |
| Risk | Riskiest assumption and one test per top idea | Pre-mortem for the top 3, experiment plan |

State the chosen mode and priority in the first line.

## Step 0: Setup questions

Before reading files or scoring, settle how to work.

1. **Depth** (single choice): (a) Quick: the best 3-5 ideas and a cheap test for each; (b) Deep: also a comparison with the current solution, a usability check and a look at how each pick could fail.
2. **What matters most in the choice** (single choice): (a) a balance of everything; (b) value for users; (c) the business metric; (d) cheap and safe to build. These map to the weight sets in criteria.md.

Defaults: quick and balance; deep when the decision is costly or stakeholders disagree. When ideas-ideator ran first, reuse its depth and ask only about priority.

**How to ask.** Ask all open questions at once, before any other work, in one message. If the environment has a tool for multiple-choice questions (for example AskUserQuestion in Claude Code, a question or input tool in Claude or ChatGPT apps, request_user_input in Codex), use it: one question per item, the options below, single or multiple choice as marked. Otherwise write each question with lettered options and say the user can answer in one line ("1b, 2ac"). Add no other text to the message.

**Ask only what is unclear.** Skip a question when the request or the conversation already answers it: words like "quick", "briefly", "a few ideas", "deep", "step by step", "thoroughly", "only UI", "evaluate them too", "no questions". If every question is answered, skip the step. If no one can answer (an automated or non-interactive run), use the defaults and add "(default)" to the mode line.

## End of every answer

End every answer with **one short question about the next step and 2-4 answer options**. Nothing else asks the user for input: no "what I need from you" paragraph, no list of what could be changed, no instructions on how to reply.

- **Question:** up to 6 words, in the user's language ("Is the frame right?" / "Рамка верна?").
- **Options:** 1-4 words each, written as the user's reply, the recommended one first ("Yes, continue" / "Да, дальше").
- If the environment has a multiple-choice question tool, ask through it so the user clicks instead of typing. Otherwise make the last line `<question> — <option> / <option> / <option>`.
- The user can always type something else; do not say so.

| Moment | Question | Options |
|---|---|---|
| Weights shown for confirmation (deep) | Are the weights right? | Yes, score / Change weights |
| After the recommendation | What next? | Plan the tests / Go deeper / Done (deep: add Save report) |

## Loading files

Read in one parallel step at the start: [references/criteria.md](references/criteria.md), [references/risk-and-validation.md](references/risk-and-validation.md) and [references/output-template.md](references/output-template.md). Add [references/deep-mode.md](references/deep-mode.md) in deep mode or when the user names a method from it (ICE, RICE, Kano, impact-effort, Pugh, heuristic evaluation, pre-mortem). [references/example.md](references/example.md) is a shortened real answer: read it only when the user asks for a sample.

## Step 1: Context

The evaluation needs: the problem, the user, constraints, the success signal and the current solution (baseline). Take them from the ideas-ideator Frame if it exists, and do not repeat it in the answer. Otherwise extract them from the conversation or files. If something essential is missing, add at most 2 context questions to the Step 0 questions instead of asking later. Label anything inferred as an assumption.

If nothing exists yet (a new feature), the baseline is **doing nothing**: what users do today instead (their workaround, a competitor, a spreadsheet). Every idea must beat that.

## Step 2: Normalize

- Give every idea an ID (keep existing IDs such as `I-07`) and a one-line description.
- Merge duplicates; split ideas that bundle two independent changes.
- Group into directions if the list has none.

## Step 3: Hard filter

Remove ideas that fail any must-pass check:
- violates a constraint marked "cannot change"
- does not address the framed problem
- relies on a dark pattern, deception or harm to users
- is clearly impossible for this product (legal, platform, data that cannot exist)

List each rejected idea with its reason. If a rejected idea has high value, add "could pass if ..." so it is not lost.

## Step 4: Score

Use the criteria, 1-5 scales, anchors and default weights in [references/criteria.md](references/criteria.md).

**If more than 12 ideas passed the filter, triage first.** Sort every idea into `keep`, `maybe` or `drop` with a one-line reason, using user value and problem fit only. Score `keep` and `maybe` in full; list `drop` ideas with their reason. With 12 or fewer, score all of them.

- Use the whole scale. Compare each score with the anchors in criteria.md, not with the other ideas. Justify every 5 and every 1 in a few words.
- Give a short reason for each score of the top ideas; a table of numbers is enough for the rest.
- Scores are estimates made from the available context, not measured facts. Say so once in the output.
- Mark ideas that only trade one quality for another (`compromise`). Ideas that remove a contradiction score higher on problem fit.

## Step 5: Compare and stress-test

1. **Pugh matrix** (deep mode or on request, deep-mode.md): compare the top 8 against the baseline, criterion by criterion: better (+), same (0), worse (-).
2. **Sensitivity:** re-rank with alternative weight sets from criteria.md. Ideas that stay near the top in every set are robust; ideas that win only under one set depend on that priority, so say which.
3. **Combinations:** check if two or three compatible top ideas make a stronger package (one fixes the other's weakness). Score the package as one idea.
4. **Usability check:** for top ideas that change a flow or a screen, run the concept walkthrough (risk-and-validation.md); in deep mode also the heuristic check (deep-mode.md). Adjust scores if they find a blocker.

## Step 6: Recommend

1. **Top 3-5** with: why it wins (tied to the problem and success signal), its main weakness, what it needs, whether it is a one-way or two-way door, and what would change the pick.
   - Treat close scores as ties and break them as criteria.md says. If one idea depends on another, rank the one it needs first.
   - If capacity is known (a team, a deadline), draw a **cut line**: what fits now and what is deliberately not done.
2. **Portfolio:** label each top idea `quick win` (high value, low effort), `big bet` (high value, high effort or low confidence) or `foundation` (enables others).
3. **Validation:** for each top idea, the riskiest assumption and the cheapest test that would show it is wrong. Use [references/risk-and-validation.md](references/risk-and-validation.md).
4. **Deep mode:** pre-mortem for the top 3 (deep-mode.md).
5. **Parking lot:** 2-5 promising ideas not chosen now, and what would bring them back.
6. **Rejected:** from the hard filter, with reasons.

Put the result first: the answer opens with a Summary (what to build first, then, the first test, the cut line) and follows the section order in output-template.md.

Output format: [references/output-template.md](references/output-template.md). In deep mode, if the environment can write files, add "Save report" to the last options.

## Pitfalls

- Picking the favorite first and scoring to justify it. Score before ranking.
- Effort guessed with false precision. Use the 1-5 scale and say what drives the estimate.
- Treating high confidence as high value. A safe, small idea can lose to a risky one that removes the root cause.
- Ignoring the baseline. An idea is only good if it beats what exists.
- Ranking without the user's priorities.
- False precision: 3.8 vs 3.6 is a tie, not a winner.

## Checklist

- [ ] Setup questions asked only where the request left them open; mode and priority stated
- [ ] Context and baseline known or labeled as assumptions
- [ ] The answer ends with one short question and 2-4 options
- [ ] Ideas normalized, deduplicated, with IDs
- [ ] Hard filter applied, rejected ideas listed with reasons
- [ ] Triage done if more than 12 ideas; scores use the whole scale, every 5 and 1 justified
- [ ] All remaining ideas scored; weights stated; estimates labeled
- [ ] Sensitivity check done; usability check for top ideas that change a flow
- [ ] Top 3-5 with rationale, weakness, reversibility, riskiest assumption and cheapest test
- [ ] Parking lot and rejected list
- [ ] Answer follows output-template.md: Summary first, plain words, no empty sections
