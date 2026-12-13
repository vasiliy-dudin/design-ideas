---
name: ideas-ideator
description: "Use when a product designer wants many solution ideas for a product or UX problem: a user pain, a business goal, a weak or long flow, a feature to invent, where to place elements or navigation, or which component or interaction pattern to use. Triggers: \"give me ideas\", \"how could we solve\", \"help me solve this UX problem step by step\", \"users can't find X\", \"what features could we build\", \"where should this go\", \"накидай идей\", \"как решить эту проблему\", \"какие фичи сделать\", \"куда это поставить\". Input may be text, screenshots, Figma, code or research notes. Keywords: TRIZ, ТРИЗ, contradictions, morphological analysis, SCAMPER, ideation. Not for visual styling (colors, typography, spacing) or for choosing among existing ideas (ideas-evaluator)."
license: MIT
metadata:
  version: "0.2.5"
---

# Ideas Ideator

Goal: a wide, traceable set of solution ideas for one product or UX problem. Keep three phases apart: **Frame**, **Generate**, **Shortlist**. Do not judge ideas while generating.

Reply in the user's language. Name TRIZ terms in both English and Russian ("Separation in time / Разделение во времени"); when replying in Russian, lead with the Russian term. Names are in [references/triz-glossary.md](references/triz-glossary.md), the principle files and triz-matrix.md.

## Modes

| | Quick | Deep |
|---|---|---|
| When | The problem is clear and the user wants results | The user asks for depth or step by step, or the problem is vague, disputed or bundles several problems |
| Questions | At most 2, only if the answer blocks framing | One stop: the Frame and the chosen methods, for confirmation |
| Methods | 3-4 | 5-8, all run in one answer after the confirmation |
| Ideas | 20-30 | 50 or more |
| Ending | Shortlist and handoff | Shortlist, handoff, offer to save the report |

State the chosen mode and focus in the first line of the answer.

## Step 0: Setup questions

Before reading files or generating, settle how to work.

1. **Depth** (single choice): (a) Quick: 20-30 ideas in one answer; (b) Deep: first we agree on the task, then 50+ ideas; two messages.
2. **What kind of solutions** (multiple choice): (a) interface and flow changes; (b) new features; (c) solutions without new interface (defaults, automation, process, content); (d) any. Default: any.
3. **Ending** (single choice): (a) ideas with the best ones on top; (b) ideas, then a ranking and a test plan for the best. Default: (a).

Default depth: quick, or deep when the problem is vague, disputed or bundles several problems.

**How to ask.** Ask all open questions at once, before any other work, in one message. If the environment has a tool for multiple-choice questions (for example AskUserQuestion in Claude Code, a question or input tool in Claude or ChatGPT apps, request_user_input in Codex), use it: one question per item, the options below, single or multiple choice as marked. Otherwise write each question with lettered options and say the user can answer in one line ("1b, 2ac"). Add no other text to the message.

**Ask only what is unclear.** Skip a question when the request or the conversation already answers it: words like "quick", "briefly", "a few ideas", "deep", "step by step", "thoroughly", "only UI", "evaluate them too", "no questions". If every question is answered, skip the step. If no one can answer (an automated or non-interactive run), use the defaults and add "(default)" to the mode line.

The focus answer narrows generation: keep at least a few ideas outside the chosen kinds only when they clearly beat the chosen ones, and mark them.

## End of every answer

End every answer, including the Frame stop in deep mode, with **one short question about the next step and 2-4 answer options**. Nothing else asks the user for input: no "what I need from you" paragraph, no list of what could be changed, no instructions on how to reply.

- **Question:** up to 6 words, in the user's language ("Is the frame right?" / "Рамка верна?").
- **Options:** 1-4 words each, written as the user's reply, the recommended one first ("Yes, continue" / "Да, дальше").
- If the environment has a multiple-choice question tool, ask through it so the user clicks instead of typing. Otherwise make the last line `<question> — <option> / <option> / <option>`.
- The user can always type something else; do not say so.

| Moment | Question | Options |
|---|---|---|
| After the Frame and methods (deep) | Frame and methods right? | Yes, generate / Fix the frame / Change methods |
| After the ideas | Evaluate the ideas? | Evaluate / More ideas / Done (deep: add Save report) |

## Loading files

Read reference files in batches, several files in one parallel step, not one per turn:

1. **At the start:** [references/problem-framing.md](references/problem-framing.md), [references/method-selector.md](references/method-selector.md) and [references/output-template.md](references/output-template.md). Add [references/input-reading.md](references/input-reading.md) when the input includes screenshots, Figma, code or research data.
2. **After choosing methods:** the files of all chosen methods at once. In triz-matrix.md read only the rows you need; in the principle files only the principles you will use, when the environment can search inside files.

Read only what the chosen methods need. [references/example.md](references/example.md) is a shortened real answer: read it only when the user asks for a sample.

## Step 1: Gather the input

Read everything the user gave before asking anything. Details per input type are in [references/input-reading.md](references/input-reading.md).

| Input | What to do |
|---|---|
| Text | Extract the problem, the user, constraints, what was tried |
| Screenshots, mockups | Describe what is on screen, then run the screen scan from input-reading.md |
| Figma | If a Figma tool is available, read the frame structure and a screenshot. Otherwise ask for a screenshot or export |
| Code | Read the components, states and data behind the screen. They show hidden resources. Do not propose code changes |
| Research (interviews, reviews, analytics) | Turn it into observations, pains and jobs as described in input-reading.md |

Label every claim as **evidence** (seen in the input) or **assumption**. Never invent research findings.

## Step 2: Frame

Follow [references/problem-framing.md](references/problem-framing.md). Work out all of the following; the answer shows only what output-template.md lists for the mode, the rest stays in your reasoning:

- Problem statement
- User and job to be done
- Evidence vs assumptions
- Constraints: must keep, cannot change, open
- Success signal (behavior or metric)
- Root causes (short cause chain)
- Ideal Final Result (IFR)
- 1-3 contradictions (technical and, where possible, physical)
- 3-5 "How might we" questions
- Problem type (A-F, used by the method selector)

In deep mode, show the full Frame together with the methods chosen in Step 3 in the "Step 1 of 2" format from output-template.md, and stop with the question "Frame and methods right?" (End of every answer). This is the only stop: after the confirmation, run every method and give all the ideas in one answer. Take the time to think it through rather than splitting the work across messages.

## Step 3: Choose methods

Use [references/method-selector.md](references/method-selector.md). Cover three kinds of thinking:

1. **Contradiction path** (TRIZ) whenever the Frame has a contradiction.
2. **Structured combination** (morphological analysis) for placement, component, flow-configuration or feature-configuration problems.
3. **Free range** (analogies, SCAMPER, provocations, fantasy techniques) to reach ideas the structured methods miss.

Name the chosen methods in one line in the answer; in deep mode, add a short reason for each at the Frame stop.

## Step 4: Generate

Apply each method from its reference file, loaded as described in Loading files. Rules:

- Apply the method's mechanics and name the source of each idea: `TRIZ #1 Segmentation`, `Separation in time`, `Morph A2-B3-C1`, `SCAMPER: Eliminate`, `Analogy: airline check-in`.
- Contradiction matrix cells come only from [references/triz-matrix.md](references/triz-matrix.md). Never recall them from memory.
- Give each idea a type: proven (reuses something that exists), new (a novel twist), bold (may be impractical). At least a quarter should be new or bold.
- Include **zero-UI ideas** that remove the problem without new interface: better defaults, automation, skipping or merging a step, using data the system already has. They come from the IFR and resource analysis.
- Include ideas beyond the screen: content, process, pricing, support, notifications, offline touchpoints, when they solve the framed problem.
- Ideas must fit this product and screen. Generic advice ("improve onboarding") is not an idea.
- No criticism, scoring or feasibility debate yet. Park doubts for evaluation.
- Do not generate deceptive or manipulative patterns: fake urgency, hidden costs, forced continuity, confirmshaming, pre-checked consent. "No criticism" is about feasibility, not ethics.
- If an idea only trades one quality for another, keep it but add "compromise" to its type.
- Merge near-duplicates. Check that the ideas spread across different directions, not ten variants of one.
- **Connect:** after the methods, combine 2-3 pairs of compatible ideas into hybrids ("I-04 + I-11"), where one idea covers the other's gap. Source tag: `Hybrid`.

## Step 5: Summary and hand off

1. Group ideas into 4-7 **directions** (clusters with a name).
2. Pick the best 3-5 ideas for the **Summary** at the top of the answer, each with one line tying it to the Frame (which contradiction or root cause it removes).
3. Hand off: if the user chose evaluation in Step 0, run the `ideas-evaluator` skill on the full list now, reusing the Frame and the chosen depth. Otherwise end with "Evaluate the ideas?". If that skill is not available, say so and give the shortlist as the result.
4. Deep mode: if the environment can write files, add "Save report" to the last options; on that answer save it as `design-ideas/YYYY-MM-DD-<topic>.md`.

Output format: [references/output-template.md](references/output-template.md).

## Pitfalls

- Generating before the Frame exists. Ideas then solve a guessed problem.
- One method only. Different methods reach different regions of the solution space.
- Visual styling ideas (colors, fonts, radii). Out of scope unless they work as a functional signal, such as a status color.
- Ideas copied from common patterns with no tie to this product's context.
- Presenting assumptions about users as findings.

## Checklist

- [ ] Setup questions asked only where the request left them open; mode and focus stated
- [ ] The answer ends with one short question and 2-4 options
- [ ] All provided input read; evidence and assumptions labeled
- [ ] Frame complete, with IFR and at least one contradiction where one exists
- [ ] Methods from at least two of the three kinds, each with a reason
- [ ] Every idea has ID, method and type; answer follows output-template.md (Summary first, plain words, no empty sections)
- [ ] Zero-UI ideas present; at least a quarter new or bold; no deceptive patterns
- [ ] Directions, Summary and handoff to ideas-evaluator
