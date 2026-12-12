# Example: quick mode (shortened)

Request: ten onboarding ideas for a project management SaaS (product tour, template gallery, Trello import, checklist widget, invite step, sample project, welcome video, role question, email drip, live chat). "Which 3 should we build first and how do we test them?"

Shortened from a real run, with scores spread over the whole scale as the anchors require.

---

**Mode:** Quick. Say "deep" to confirm weights, compare with the baseline and run a pre-mortem.

## Context
- **Problem:** new signups land in an empty workspace and leave before getting value.
- **Success signal (assumption):** activation = a real project with 5+ tasks and 1+ invited teammate within 7 days.
- **Baseline (assumption):** signup leads straight to an empty dashboard.
- **Assumptions:** self-serve teams, collaboration drives retention.

## Filtered out
None. Two overlaps noted: template gallery (I-02) and sample project (I-06) both solve the blank page.

## Scores
Weights: user value 25, business value 20, problem fit 20, ease 15, confidence 10, safety 10. Scores are estimates from the list, not from your data.

| Rank | ID | Idea | User | Business | Fit | Ease | Conf. | Safety | Total |
|---|---|---|---|---|---|---|---|---|---|
| 1 | P-1 | Package: role question -> recommended template | 4 | 4 | 5 | 3 | 4 | 4 | 4.1 |
| 2 | I-05 | Invite teammates after first project | 3 | 5 | 4 | 4 | 4 | 3 | 3.9 |
| 3 | I-03 | Import from Trello | 4 | 4 | 5 | 2 | 3 | 3 | 3.7 |
| 4 | I-04 | Checklist widget | 3 | 3 | 3 | 4 | 4 | 5 | 3.5 |
| ... | | | | | | | | | |
| 10 | I-07 | Welcome video | 1 | 1 | 1 | 4 | 2 | 5 | 2.0 |

Justifications for extremes: P-1 fit 5, it removes the root cause (empty workspace). I-05 business 5, each invite brings a new user. I-07 user value 1, explains the interface but creates no value. I-04 safety 5, nothing blocks the user and it is easy to remove.

## Sensitivity
| ID | Default | Cheap and safe |
|---|---|---|
| P-1 | 1 | 1 |
| I-05 | 2 | 2 |
| I-03 | 3 | 6 |
| I-04 | 4 | 3 |

Robust: P-1, I-05. Depends on priorities: I-03 wins third place only if you accept higher effort.

## Recommendation
### 1. Role question -> recommended template (quick win)
- **Why:** removes the empty workspace, the root cause; users keep the project instead of deleting sample data.
- **Weakness:** templates need upkeep; a bad recommendation feels worse than none.
- **Riskiest assumption:** users keep and use the template project.
- **Cheapest test:** We believe template-started projects get real tasks. We will A/B test empty dashboard vs role question + template. It is wrong if template users do not add 5+ own tasks more often than control, or signup completion drops by more than 3%.

### 2. Invite teammates after the first project (foundation)
...

### 3. Checklist widget (quick win)
...

## Parking lot
- **Trello import (I-03):** bring back if more than about 20% of signups come from Trello; check demand first with a fake "Import from Trello" button.
- **Live chat (I-10):** for high-value team plans; test with one person staffing it by hand for 2 weeks.
