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
- In deep mode, show the Ideas section method by method, with a pause after each method, then regroup into directions at the end.
