# Output Template

Use this structure. Write it in the user's language. Keep idea rows short: details go into evaluation later.

```markdown
**Mode:** Quick. **Focus:** any solutions

## Frame
- **Problem:** ...
- **User / job:** When ..., I want to ..., so I can ...
- **Evidence:** ... | **Assumptions:** ...
- **Constraints:** must keep ... / cannot change ... / open ...
- **Success signal:** ... (guardrails: ...)
- **Root causes:** short cause chain
- **IFR:** The ... itself ..., without ..., while ...
- **Contradictions:**
  - TC: If ..., then + ..., but - ...
  - PC: ... must be ... and ... because ...
- **How might we:** ...
- **Problem type:** B (flow and friction)

## Methods
| Method | Why |
|---|---|
| Separation principles | The form must be long and short at once |
| ... | ... |

## Ideas

### Direction 1: <name>
| ID | Idea | How it works | Source | Tag | Solves |
|---|---|---|---|---|---|
| I-01 | Address from card | Prefill shipping from the payment card's billing address; user only confirms | TRIZ: resources (existing data) | F | Root cause: retyping known data |
| I-02 | ... | ... | Separation in time | N | PC: many vs few fields |

### Direction 2: <name>
...

## Shortlist
1. **I-02 <name>**: removes the physical contradiction instead of trading fields for data.
2. ...

Evaluate the ideas? — Evaluate / More ideas / Done
```

The last line is the question from "End of every answer" in SKILL.md; with a question tool, ask it there instead.

## Rules

- IDs are stable (`I-01`, `I-02`, ...) so evaluation can refer to them.
- **Source** names the exact mechanism: principle number and name, separation type, morphological cell combination, SCAMPER letter, analogy domain.
- **Tag**: `F`, `N` or `W`; add `compromise` when the idea only trades one quality for another.
- **Solves** points to an item in the Frame: a root cause, a contradiction or a "How might we".
- In deep mode, give all ideas in one answer as **one table** with a Direction column instead of a section per direction: `| ID | Direction | Idea | How it works | Source | Tag | Solves |`, sorted by direction. Put working material that does not fit that shape (a morphological box, matrix cells used) in its own short table before it.
- If the environment can create an interactive table or spreadsheet (for example a Claude artifact or sheet), put the full idea table there and keep the Frame, the shortlist and the last question in the message. Otherwise use a markdown table.
