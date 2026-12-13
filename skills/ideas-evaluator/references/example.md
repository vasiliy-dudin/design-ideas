# Example: quick mode (shortened)

Request: ten onboarding ideas for a project management SaaS (product tour, template gallery, Trello import, checklist widget, invite step, sample project, welcome video, role question, email drip, live chat). "Which 3 should we build first and how do we test them?"

Shortened from a real run, with scores spread over the whole scale as the anchors require.

---

**Mode:** quick, balanced priorities

## Summary
1. **Role question and template** (P-1): build first; it removes the empty workspace, the root cause.
2. **Invite after the first project** (I-05): next; each invite brings a new user.
3. **Checklist widget** (I-04): cheap support for the first two.
- **First test:** A/B test against the empty dashboard; wrong if template users do not add 5+ own tasks more often, or signup completion drops by more than 3%.

## Recommendation

### 1. Role question and template (P-1, quick win)
- **Weakness:** templates need upkeep; a wrong recommendation feels worse than none.
- **Test:** We believe template-started projects get real tasks. We will A/B test it against the empty dashboard. It is wrong if template users do not add 5+ own tasks more often.
- **Would change the pick:** most signups arriving with data to import (Trello, Jira).

### 2. Invite after the first project (I-05, foundation)
...

### 3. Checklist widget (I-04, quick win)
...

## Scores
| Rank | Idea | Total | Main reason |
|---|---|---|---|
| 1 | Role question and template (P-1) | 4.1 | Removes the root cause |
| 2 | Invite after the first project (I-05) | 3.9 | Each invite brings a user |
| 3 | Import from Trello (I-03) | 3.7 | Strong fit, high effort |
| 4 | Checklist widget (I-04) | 3.5 | Cheap and safe |

Not in the top: I-06 sample project (3.0), I-09 email drip (2.8), I-07 welcome video (2.0) and 3 more.

### By criterion
Weights: user value 25, business value 20, fit 20, ease 15, confidence 10, safety 10. Scores are estimates from the list, not from your data.

| ID | Value | Business | Fit | Ease | Confidence | Safety |
|---|---|---|---|---|---|---|
| P-1 | 4 | 4 | 5 | 3 | 4 | 4 |
| I-05 | 3 | 5 | 4 | 4 | 4 | 3 |
| I-03 | 4 | 4 | 5 | 2 | 3 | 3 |
| I-04 | 3 | 3 | 3 | 4 | 4 | 5 |

Extreme scores: P-1 fit 5, removes the root cause; I-05 business 5, each invite brings a new user; I-07 value 1, explains the interface but adds no value.
Sensitivity: P-1 and I-05 stay on top under every weight set; I-03 takes third place only if effort does not matter.

## Risks and checks
- Role question and template (P-1): riskiest assumption, users keep the template project. Reversible behind a flag.
- Invite step (I-05): walkthrough step 1, an invite before any project feels premature (major); show it after the first project.

## Parking lot
- Trello import (I-03): comes back if more than about 20% of signups come from Trello; check demand with a fake "Import from Trello" button.
- Live chat (I-10): for high-value team plans; test with one person staffing it by hand for 2 weeks.

What next? — Plan the tests / Go deeper / Done
