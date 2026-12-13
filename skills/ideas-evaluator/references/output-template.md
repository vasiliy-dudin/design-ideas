# Output Template

Write in the user's language. Lead with the decision, then the reasons. Short sentences and bullets, no paragraphs longer than two lines.

```markdown
**Mode:** quick, balanced priorities

## Summary
1. **Role question and template** (P-1): build first; it removes the empty workspace, the root cause.
2. **Invite after the first project** (I-05): next; each invite brings a new user.
3. **Checklist widget** (I-04): cheap support for the first two.
- **First test:** A/B test against the empty dashboard; wrong if template users do not add 5+ own tasks more often.
- **Cut line** (if capacity is known): now P-1, I-05; not now I-03, I-10.

## Recommendation

### 1. Role question and template (P-1, quick win)
- **Weakness:** ...
- **Test:** We believe ... We will ... It is wrong if ...
- **Would change the pick:** ...

### 2. ...

## Scores
| Rank | Idea | Total | Main reason |
|---|---|---|---|
| 1 | Role question and template (P-1) | 4.1 | Removes the root cause |
| 2 | ... | ... | ... |

Not in the top: I-06 (3.0), I-09 (2.8), I-07 (2.0).

### By criterion
Weights: user value 25, business value 20, fit 20, ease 15, confidence 10, safety 10. Scores are estimates, not measurements.

| ID | Value | Business | Fit | Ease | Confidence | Safety |
|---|---|---|---|---|---|---|
| P-1 | 4 | 4 | 5 | 3 | 4 | 4 |

Extreme scores: P-1 fit 5, removes the root cause; I-07 value 1, explains the interface but adds no value.
Sensitivity: P-1 and I-05 stay on top under every weight set; I-03 wins only if effort does not matter.

## Risks and checks
- Role question and template (P-1): riskiest assumption, users keep the template project. Reversible behind a flag.
- Invite step (I-05): walkthrough step 1, an invite before any project feels premature (major).

## Parking lot
- Trello import (I-03): comes back if more than about 20% of signups come from Trello.

## Assumptions and filtered ideas
- Assumed: baseline is an empty dashboard; success signal is a real project in 7 days.
- Filtered out: I-08, violates "no account changes this quarter" (could pass if scoped to guests).

What next? — Plan the tests / Go deeper / Done
```

The last line is the question from "End of every answer" in SKILL.md; with a question tool, ask it there instead.

## Rules

- **Headings:** `##` for the main sections in the order above, `###` for the top ideas and for "By criterion".
- **Summary** answers "what, and in what order" in 3-5 numbered lines, each starting with the idea's name in bold and the ID in brackets, then the first test and the cut line. The reader should be able to act on it alone.
- **Recommendation** does not repeat the "why" from the Summary: 3 labeled lines per top idea (weakness, test, what would change the pick).
- **Scores:** the short table lists the top ideas and borderline ones; the rest go on one "Not in the top" line. The criterion table uses one-word headers and, in quick mode, only the ideas from the short table.
- **Bold** only for labels in Summary and Recommendation. Risks, parking lot and assumptions are plain bullets that start with the idea's name.
- **Plain words.** No abbreviations in headers or labels. Write TRIZ terms in full with a short gloss the first time.
- **Triage** (more than 12 ideas): the dropped ones go on the "Not in the top" line with a short reason.
- **Context from ideas-ideator:** do not repeat its Frame; one "Assumptions" line covers only what the evaluation added.
- **Mode line:** add "(default)" when the defaults were used because no one could answer. No other process notes; leave out empty sections.
- **Deep mode:** keep in the message the Summary, Recommendation, Scores, Risks and checks, and a "Pre-mortem verdict" line per top idea (go, go with changes, hold, with the tripwire). Put the full Pugh matrix, heuristic check and pre-mortem tables in a report file or artifact if the environment can create one, with one line pointing to it. Otherwise add them at the end under `## Detailed analysis`, each under its own `###` heading: Pugh matrix (table and a one-line reading), Heuristic check (`heuristic | step | severity`), Pre-mortem (`reason | likelihood | impact | early warning`, then mitigations and tripwires).
