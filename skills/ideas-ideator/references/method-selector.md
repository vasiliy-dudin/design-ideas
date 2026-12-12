# Method Selector

Pick methods from at least two of the three kinds: **contradiction** (TRIZ), **structured combination** (morphological analysis), **free range** (analogies, SCAMPER, provocations, fantasy). Quick mode: 3-4 methods. Deep mode: 5-8.

## By problem type

| Type | Primary methods | Add for range |
|---|---|---|
| A. Feature discovery | Jobs to be done gaps, System operator (9 screens), Trends of evolution, Analogies and pattern transfer | Focal objects, Fantasy techniques, Resource analysis |
| B. Flow and friction | IFR, Trimming, Separation principles, 40 principles (#1, #2, #10, #13, #15, #25 often fit) | SCAMPER (Eliminate, Combine, Rearrange), Reverse brainstorming |
| C. Layout, placement and navigation | Morphological box (placement or navigation parameters), Separation in space and condition, 40 principles (#1, #3, #7, #17) | Analogies from physical spaces, Smart little people |
| D. Component and pattern choice | Morphological box (component parameters), Separation by condition, Contradiction matrix | Pattern transfer from other products, Assumption reversal |
| E. User vs business conflict | Technical and physical contradictions, Separation principles, Contradiction matrix, Resource analysis | Perspectives, Assumption reversal |
| F. Metric and growth | Cause chain and feedback loops on the metric, Behavior levers, IFR, Trends of evolution, Analogies from other industries | Reverse brainstorming, Constraint shift |

## By situation

| Situation | Method | Reference |
|---|---|---|
| Two requirements fight each other | Technical contradiction, 40 principles, matrix | triz-core.md, triz-principles-*.md, triz-matrix.md |
| One element needs opposite properties | Separation principles | triz-core.md |
| The design keeps growing more complex | IFR, Trimming, Function analysis | triz-core.md, triz-advanced.md |
| "We need a new element to do X" | Resource analysis before adding anything | triz-core.md |
| Many small decisions combine into one design | Morphological box | morphological-analysis.md |
| Ideas are incremental, the team is stuck | Provocation and concept fan, Fantasy techniques, Smart little people, Reverse brainstorming, Assumption reversal | triz-fantasy.md, other-methods.md |
| Earlier fixes worked, then the metric drifted back | Feedback loops and delays | problem-framing.md |
| An existing solution needs variants | SCAMPER | other-methods.md |
| Need a view of what comes next for the product | System operator, Trends of evolution | triz-core.md, triz-advanced.md |
| Someone already solved a similar problem elsewhere | Analogies and pattern transfer | other-methods.md |
| Users can but do not take an action (sign up, invite, pay, return) | Behavior levers | other-methods.md |
| Several distinct user types, or the design breaks in unusual situations | Design to the persona, Edge cases | other-methods.md |
| The problem may be framed too narrowly or too broadly | Abstraction ladder | problem-framing.md |
| The problem is hard and core to the product (deep mode only) | Condensed ARIZ | triz-advanced.md |

## Reference files

| File | Methods |
|---|---|
| triz-core.md | IFR and ideality, contradictions, separation principles, resource analysis, system operator |
| triz-principles-1-20.md, triz-principles-21-40.md | 40 inventive principles with product and UX examples |
| triz-matrix.md | 39 parameters with product meanings, classical contradiction matrix |
| triz-advanced.md | Function analysis and trimming, trends of evolution, su-field and standard solutions (condensed), condensed ARIZ |
| triz-fantasy.md | Smart little people, fantasy techniques, focal objects |
| triz-glossary.md | English and Russian names of all TRIZ terms |
| input-reading.md | Screen scan for screenshots and Figma, notes for code, synthesis of research data |
| example.md | A shortened real quick-mode answer (read only when the user asks for a sample) |
| morphological-analysis.md | Morphological box, consistency check, ready parameter sets for layouts and components |
| other-methods.md | Jobs-to-be-done gaps, SCAMPER, analogies and pattern transfer, reverse brainstorming, assumption reversal, constraint shift, quantity sprint, perspectives with edge cases and design to the persona, behavior levers, provocation and concept fan |

## Default sets

Use these when nothing points elsewhere.

- **Quick**: IFR + separation principles + one morphological box or SCAMPER + one analogy pass.
- **Deep**: IFR, contradictions with matrix and principles, separation, resource analysis, morphological box, trimming, one fantasy technique, analogies. Add trends of evolution for feature discovery.
