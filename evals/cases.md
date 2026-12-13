# Evaluation Cases

Prompts to check that the skills trigger correctly and produce the expected structure. Run each in a fresh session with the plugin installed.

## Trigger cases

| # | Prompt | Expected skill |
|---|---|---|
| T1 | Users drop off on our checkout form at the address step: 9 fields, mobile web, 38% abandon there. Give me ideas to fix it. | ideas-ideator |
| T2 | We need a way for team admins to manage permissions, but the settings page is already overloaded. Where should this go and what could it look like as a flow? | ideas-ideator |
| T3 | Here are interview notes from 6 freelancers about invoicing: [notes]. What features could we build? | ideas-ideator |
| T4 | Should the filter panel in our analytics table be a side panel, a top bar of chips, or a modal? Explore the options. | ideas-ideator |
| T5 | Here are 15 ideas from our onboarding workshop: [list]. Which 3 should we build first and how do we test them? | ideas-evaluator |
| T6 | Compare these four redesign concepts for the search results page against the current design. | ideas-evaluator |
| N1 | Pick a color palette and font pairing for our fintech dashboard. | none (visual styling) |
| N2 | Fix the bug where the submit button stays disabled after validation. | none (code task) |
| N3 | Prioritize our engineering tech-debt backlog by risk. | none of these two (not a design ideas list) |

## Behavior checks for ideas-ideator

For T1 in quick mode, the answer must have:
- [ ] the mode stated in the first line
- [ ] a Frame with problem, job, constraints, success signal, IFR and at least one contradiction (fields vs data)
- [ ] 3-4 methods with reasons, from at least two kinds (contradiction, combination, free range)
- [ ] 20-30 ideas with ID, source mechanism, F/N/W tag and "solves" column
- [ ] at least one zero-UI idea (prefill, autofill, inference) and at least a quarter `N` or `W`
- [ ] matrix principles, if cited, matching triz-matrix.md
- [ ] directions, shortlist, offer to run ideas-evaluator

For T4 in deep mode: a morphological box with 3-7 parameters, a consistency check and several configuration codes; pauses after Frame and after method choice.

## Behavior checks for ideas-evaluator

For T5 in quick mode, the answer must have:
- [ ] the mode stated; context and baseline taken from the prompt or labeled as assumptions
- [ ] hard filter with reasons
- [ ] score table with stated weights and a note that scores are estimates
- [ ] sensitivity check with at least one alternative weight set
- [ ] top 3 with rationale, weakness, riskiest assumption and a test written as "We believe... We will... It is wrong if..."
- [ ] parking lot

## Last run (2026-12-12, Claude Code 2.1.330, headless `claude -p`, before the skills were renamed)

| Case | Skill invoked | Notes |
|---|---|---|
| T1 | ideas-ideator | 30 ideas in 6 directions; matrix cells 1/29 and 33/29 match triz-matrix.md |
| T4 | ideas-ideator | Read morphological-analysis.md |
| T5 | none, then ideas-evaluator | First run answered without the skill; passed after the description gained trigger phrases |
| T6 | ideas-evaluator | |
| N1 | none | Correct: visual styling |

Not run: T2, T3, N2, N3, deep mode, Codex.

## Run after the review fixes (2026-12-12)

| Case | Skill invoked | Cost | Notes |
|---|---|---|---|
| T1 | ideas-ideator | $0.52 (was $1.00) | Read only chosen methods; looked up principles by number with search |
| T5 (14 ideas) | ideas-evaluator | $0.43 | Triage keep/maybe/drop ran; scores used 1 and 5 with reasons |
| R1 (Russian, export hidden in menu) | ideas-ideator | $0.62 | Answered in Russian, TRIZ terms Russian first ("ИКР / IFR", "Разделение во времени / Separation in time"); used the product contradiction table |
| R2 (Russian, pricing screen ideas) | ideas-evaluator | $0.42 | Russian trigger phrase worked |

Russian trigger cases:
- R1: "Накидай идей: пользователи нашего B2B-дашборда не находят функцию экспорта отчётов, она спрятана в меню с тремя точками." -> ideas-ideator
- R2: "Выбери лучшие из этих идей для экрана оплаты подписки: ... Что делать в первую очередь?" -> ideas-evaluator

## Run after adding UX methods (2026-12-12)

| Case | Skill invoked | Cost | Notes |
|---|---|---|---|
| B1 (12% of new users invite a teammate) | ideas-ideator | $0.55 | Chose behavior levers; causes split into prompt, motivation, ability; ideas tagged "Behavior levers: Prompt" |
| E1 (4 checkout ideas, deep) | ideas-evaluator | $0.61 | Ran concept walkthrough and heuristic check with minor/major/blocker; one-way vs two-way door for each top idea |

## Run after adding methods from ai-agent-skills (2026-12-12)

| Case | Skill invoked | Cost | Notes |
|---|---|---|---|
| L1 (push open rate fell, team sends more pushes) | ideas-ideator | $0.53 | Found the balancing loop and the one-month delay ("fixes that fail"); used a Po provocation; added 3 hybrids |
| P1 (7 onboarding ideas, 6 weeks, deep with pre-mortem) | ideas-evaluator | $0.66 | Ties under 0.3, cut line from capacity, "would change the pick", pre-mortem with early warnings, prevent/detect, tripwires and a "go with changes" verdict |

## Token check after batch loading and file split (2026-12-12)

| Case | Turns before -> after | Cached input before -> after | Cost before -> after | Quality markers |
|---|---|---|---|---|
| T1 | 11 -> 9 | 355k -> 217k | $0.52 -> $0.49 | Same: 28 ideas, full Frame, contradictions, shortlist, handoff |
| R1 (Russian) | 13 -> 10 | 440k -> 290k | $0.62 -> $0.56 | Same structure; 23 ideas (was 27, within 20-30) |
| T5 | 7 -> 6 | 150k -> 150k | $0.43 -> $0.43 | Triage, sensitivity, tests; now also "would change the pick" |
| P1 (deep) | 6 -> 7 | 150k -> 150k | $0.66 -> $0.60 | Pugh, walkthrough, pre-mortem with tripwires; heuristics folded into the walkthrough, so the template now asks for a separate heuristic list |

example.md is no longer read by default; input-reading.md is read only for screenshots, Figma, code or research; deep-mode.md only in deep mode.

## Setup questions (2026-12-12)

| Case | Expected | Result |
|---|---|---|
| Q1: checkout ideas, no preferences, headless | Defaults when no one can answer | Quick, any solutions, stated in the first line |
| Q2: "Накидай быстро идей, любых, только идеи без оценки" | No questions | No questions; mode and focus taken from the request |
| Q3: 5 onboarding ideas, "which first?" | Ask depth and priority | Asked depth, priority and 2 context questions with lettered options, one-line answer format |
| Q4: "Let's go deep, step by step: users can't find export" | Skip depth, ask the rest | First run: skill did not trigger (answered with a plan). After adding "step by step" and "users can't find X" triggers: triggered, skipped depth, asked focus and ending |

Headless runs cannot show the interactive picker; in Claude Code and apps with a question tool the same questions should appear as options.

## End-of-answer question (2026-12-13)

| Case | Last line |
|---|---|
| D1: deep, Russian, stops after the Frame | "Рамка верна? — Да, к методам / Поправить рамку" |
| K1: quick, Russian, full answer | "Оценить идеи? — Оценить / Ещё идей / Готово" |
| E2: "Quick pick… which of these is best" (4 ideas) | Skill not invoked, even after adding the trigger; the model answered directly |

## Overlap with other installed skills

If `thinking-triz` or `ai-agent-skills` are installed, T1-T6 should still pick this plugin's skills, because their descriptions name product and UX problems explicitly. Note any case where another skill wins.
