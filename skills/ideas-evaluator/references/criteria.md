# Evaluation Criteria

## Default criteria (1-5 scale)

| Criterion | 1 | 3 | 5 | Default weight |
|---|---|---|---|---|
| **User value** | Barely noticed | Clearly helps the main job | Removes a major pain or creates strong new value | 25% |
| **Business value** | No effect on the success signal | Moves it moderately | Moves the primary metric strongly, or opens revenue | 20% |
| **Problem fit** | Treats a symptom or is a compromise | Addresses a key cause | Removes the root cause or the contradiction; moves toward the IFR | 20% |
| **Ease** (inverse of effort) | Months, many teams, new infrastructure | Weeks, one team, existing tech | Days, uses existing components and data | 15% |
| **Confidence** | Pure guess | Some indirect evidence or strong analogies | Direct evidence from research, data or tests | 10% |
| **Safety** (inverse of risk) | High risk to usability, trust, brand, legal or tech | Manageable risks | Low risk, easy to roll back | 10% |

Weighted score = sum of (score x weight). Report it on a 1-5 scale with one decimal. Set the weights before scoring and do not change them after seeing the totals.

**Ties.** A gap under 0.3 is a tie: the scores are estimates. Break ties by, in order: what unblocks other ideas (dependencies), reversibility (two-way door first), then the sensitivity check.

### Anchors

Score against these reference points, not against the other ideas in the list. Example problem: 38% of mobile users abandon a 9-field address form.

| Criterion | Example of 1 | Example of 3 | Example of 5 |
|---|---|---|---|
| User value | Rewording the field labels | Removing 3 optional fields | Address arrives from the wallet with no typing |
| Business value | Nicer error messages that do not change completion | A few points more completion at this step | Abandonment at the step falls sharply, lifting total conversion |
| Problem fit | A progress bar that makes 9 fields feel shorter (symptom) | Address autocomplete in one field (key cause: typing) | No address form at all for most users (removes the contradiction) |
| Ease | A custom address-parsing service | Autocomplete via a third-party API | Correct `autocomplete` attributes on existing fields |
| Confidence | "Users might like a mascot here" | Pattern widely used by similar stores | Field-level analytics show the drop happens at typing |
| Safety | Removing the phone field when couriers need it | Changing the step order | A change behind a feature flag, easy to roll back |

A list where most scores are 3 or 4 usually means the anchors were not used. Recheck before ranking.

### Triage (more than 12 ideas)

Sort each idea into `keep` (high user value and problem fit), `maybe` (one of the two is high) or `drop` (both low, or a near-duplicate of a better idea). Score only `keep` and `maybe` in full.

Adjust weights when the context says so: early-stage product -> more user value and confidence; mature product with a metric goal -> more business value; tight deadline -> more ease. State any change.

## Alternative weight sets (sensitivity check)

| Set | User value | Business value | Problem fit | Ease | Confidence | Safety |
|---|---|---|---|---|---|---|
| Default | 25 | 20 | 20 | 15 | 10 | 10 |
| User first | 40 | 10 | 25 | 10 | 10 | 5 |
| Business first | 15 | 40 | 15 | 15 | 10 | 5 |
| Cheap and safe | 15 | 15 | 10 | 30 | 10 | 20 |

Quick mode: default plus one set that fits the context. Deep mode: all four.

## Ideality check (TRIZ)

For the top ideas, estimate **ideality = benefits / (costs + harms)**:
- Benefits: functions delivered, pains removed.
- Costs: user effort, screen space, new elements, development and maintenance.
- Harms: new errors, distraction, side effects on other flows or metrics.

An idea that adds benefits without adding elements, or removes elements without losing benefits, has high ideality. An idea that adds a new screen to fix a problem caused by another screen usually has low ideality.

## Other methods (use on request or when they fit)

### ICE and RICE
- **ICE** = Impact x Confidence x Ease, each 1-10. Fast; good for many small ideas.
- **RICE** = Reach x Impact x Confidence / Effort. Use only when reach can be estimated from data (users per period affected). Impact: 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal. Confidence: 100%, 80%, 50%.
- **Estimating reach without exact data (Fermi):** write it as a product of factors you can estimate, for example "monthly visits to the screen x share who hit the problem x share the idea reaches". Give each factor a low and a high value with a basis, multiply for the range, and report the range rounded to one significant figure. Mark it as an estimate and name the factor that moves it most.

### Kano classification
Classify each top idea by expected user reaction:
- **Basic** (must-be): users expect it; absence frustrates, presence goes unnoticed.
- **Performance**: more is better, linear satisfaction.
- **Delighter**: unexpected; absence is fine, presence delights.
- **Indifferent** or **reverse**: no effect, or some users dislike it.
Fix missing basics first; one delighter can differentiate. Without survey data, the classification is a hypothesis.

### Impact-effort matrix
Plot ideas on value (user + business) vs effort:
- High value, low effort: quick wins, do first.
- High value, high effort: big bets, validate before building.
- Low value, low effort: fill-ins, do if cheap.
- Low value, high effort: drop.

### Pugh matrix
1. Baseline = the current design, or "doing nothing" (the users' current workaround) for a new feature. Every criterion for the baseline is 0.
2. For each top idea and criterion, mark + (better), 0 (same), - (worse).
3. Count pluses and minuses. Do not just sum: an idea with many pluses and one severe minus may need a fix, not a rejection.
4. Look for hybrids: take the strongest pluses of two ideas and combine them; check whether the hybrid removes the minuses.
