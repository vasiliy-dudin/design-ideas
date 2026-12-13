# Output Template

Write it in the user's language. Keep tables compact; reasons go to the top ideas.

```markdown
**Mode:** Quick. **Priority:** balance

## Context
- **Problem:** ... | **Success signal:** ... | **Baseline:** current design ...
- **Constraints:** ...
- **Assumptions made:** ...

## Filtered out
| ID | Idea | Reason | Could pass if |
|---|---|---|---|
| I-05 | ... | Violates "no account changes this quarter" | Scoped to guest users only |

## Triage (only when more than 12 ideas passed the filter)
- **Keep:** I-01, I-02, I-06 ...
- **Maybe:** I-08 ...
- **Drop:** I-15 (duplicate of I-06), I-21 (low value, symptom only) ...

## Scores
Weights: user value 25, business value 20, problem fit 20, ease 15, confidence 10, safety 10. Scores are estimates from the available context.

| Rank | ID | Idea | User | Business | Fit | Ease | Conf. | Safety | Total |
|---|---|---|---|---|---|---|---|---|---|
| 1 | I-02 | ... | 5 | 4 | 5 | 3 | 3 | 4 | 4.2 |

## Sensitivity
| ID | Default | User first | Business first | Cheap and safe |
|---|---|---|---|---|
| I-02 | 1 | 1 | 2 | 3 |
Robust: I-02, I-11. Depends on priorities: I-07 (wins only if cost matters most).

## Recommendation
### 1. I-02 <name> (quick win)
- **Why:** ...
- **Weakness:** ...
- **Usability check:** walkthrough step 2: the user will not notice ... (major)
- **Reversibility:** two-way door (behind a flag)
- **Riskiest assumption:** ...
- **Cheapest test:** We believe ... We will ... It is wrong if ...
- **Would change the pick:** ...

### 2. ...

**Cut line** (if capacity is known): build now: I-02, I-05 | not now: I-07, I-11.

## Parking lot
- I-14 <name>: strong value, blocked by ...; revisit when ...

What next? — Plan the tests / Go deeper / Done
```

The last line is the question from "End of every answer" in SKILL.md; with a question tool, ask it there instead.

Deep mode adds a **Pugh matrix** section after Scores, a **Heuristic check** list (heuristic, step, severity) under each usability check, and a **Pre-mortem** section after Recommendation.
