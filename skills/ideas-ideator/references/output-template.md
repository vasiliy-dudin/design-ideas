# Output Template

Write in the user's language. Lead with the answer, then the details. Short sentences; every line must help the reader decide or act.

## Quick mode, and the second message of deep mode

```markdown
**Mode:** quick, any solutions

## Summary
1. **One-line address search** (I-03): the user types one line, the system fills all 9 fields.
2. ...

## Frame
- **Problem:** one sentence: who struggles with what, and the cost.
- **Main causes:**
  - Too much typing on a phone keyboard (key)
  - Shipping cost first appears at this step (assumption)
- **Ideal result (IFR):** the device provides the address itself; the user only confirms.
- **Contradiction:** the form needs many fields for a deliverable address and none for low effort.
- **Success signal:** address-step completion; must not raise failed deliveries.

## Ideas
27 ideas in 6 directions. Methods: ideal result and resources, separation principles, SCAMPER, analogies.
Type: proven = works in similar products; new = a fresh move; bold = may not work.

### 1. <Direction name>
| ID | Idea | How it works | Method | Type |
|---|---|---|---|---|
| I-01 | Address from card | Shipping prefilled from the card's billing address; the user confirms | Resources: existing data | proven |
| I-02 | ... | ... | Separation in time | new |

### 2. <Direction name>
...

Evaluate the ideas? — Evaluate / More ideas / Done
```

## Deep mode, first message (the only stop)

```markdown
**Step 1 of 2:** frame and methods. Ideas come in the next message.

## Frame
- **Problem:** ...
- **User and job:** when ..., I want to ..., so I can ...
- **Main causes:** nested list, (key) and (assumption) marked
- **Constraints:** must keep ...; cannot change ...; open: ...
- **Ideal result (IFR):** ...
- **Contradictions:** ...
- **How might we:** 3-5 questions
- **Success signal:** ...

## Methods
| Method | Why it fits |
|---|---|
| Separation principles | The form must be long and short at once |

Frame and methods right? — Yes, generate / Fix the frame / Change methods
```

The last line is the question from "End of every answer" in SKILL.md; with a question tool, ask it there instead.

## Rules

- **Headings:** `##` for the main sections in the order above, `###` for directions. No other heading levels.
- **Summary** comes first. Each line starts with the idea's name in bold, the ID in brackets, then what it removes from the Frame (a cause or the contradiction).
- **Frame:** quick mode shows only the 5 items above. Deep mode shows the full Frame at the stop; the second message replaces the Frame section with one line, "Frame: as confirmed above", plus any change the user asked for.
- **Ideas header:** the count of ideas and directions, the methods in one line, and the type legend.
- **Plain words.** Write TRIZ terms in full the first time with a short gloss ("ideal result (IFR): ..."); abbreviations only after that. Never show internal labels: problem type letters, F/N/W, "Solves" codes.
- **Bold** only for the labels in Summary and Frame and the step line. Table cells and other text stay plain.
- **Causes** as a nested list, not arrows. Mark `(key)` and `(assumption)` in words.
- **Ideas table cells:** up to about 12 words. "How it works" also says what it fixes when that is not obvious.
- **Method** names the exact mechanism: principle number and name, separation type, morphological combination, SCAMPER letter, analogy domain, `Po: ...`, `Hybrid I-04 + I-11`.
- **Type:** proven, new or bold; add "compromise" when the idea only trades one quality for another. Use the user's language for these words.
- **IDs** are stable (`I-01`, `I-02`, ...) so evaluation can refer to them.
- **Mode line:** add "(default)" when the defaults were used because no one could answer. No other process notes; leave out empty sections.
- **Deep mode, second message:** the same structure as quick mode, with tables per direction under `###` headings. Working material that does not fit (a morphological box, matrix cells used) goes in its own short table under `### Working material` before the directions.
- **Interactive table:** if the environment can create an interactive table or spreadsheet (for example a Claude artifact or sheet), put all ideas there as one table `| ID | Direction | Idea | How it works | Method | Type |` and keep Summary, Frame and the last question in the message, with one line pointing to the table.
- **Evaluation in the same answer** (the user chose it in Step 0): one Summary at the top, taken from the evaluation; then Frame and Ideas; then the evaluation from its Recommendation section on. Do not repeat the context.
