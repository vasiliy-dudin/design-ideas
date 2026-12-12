# TRIZ Core for Product Design / Основы ТРИЗ для продуктового дизайна

The core TRIZ tools, adapted to products and interfaces. Contradiction wording and the IFR formula are in problem-framing.md; this file is about using them to generate ideas.

## 1. Ideality and the Ideal Final Result / Идеальность и идеальный конечный результат (ИКР)

**Ideality** = useful functions / (costs + harms). Costs include user effort, attention, screen space, development time. Harms include errors, frustration, lost trust. Systems evolve toward more ideality: more value with fewer parts.

Ways to raise ideality, each a direction for ideas:
- Remove an element and give its function to something that already exists.
- Let the system do the job itself (defaults, automation, inference from context).
- Turn a harm into a use (an error becomes a learning moment, a wait shows progress).
- Merge functions (one control does two jobs that never collide).
- Use free or idle resources (section 3).

**IFR ladder / лестница ИКР.** Take the IFR and its relaxed versions from the Frame (problem-framing.md, section 7). Typical rungs: no interface at all; existing UI with no new elements; one small change; user help at the moment they already act. Generate at least one idea per rung.

## 2. Separation principles / Принципы разрешения физических противоречий

A physical contradiction: element E must have property P and anti-P. Ask the questions in order; each "yes" opens the listed principles.

| Separation | Question | Product and UX moves | Principles |
|---|---|---|---|
| **In time** / во времени | Is P needed at one moment and anti-P at another? | Progressive disclosure, show advanced options after first success, ask for data later (deferred registration), onboarding that fades out, temporary UI that appears only during a task | 10, 9, 11, 15, 19, 34 |
| **In space** / в пространстве | Is P needed in one place and anti-P in another? | Primary actions in reach, rare ones in an overflow menu; summary on top, details below; different content on mobile and desktop; side panel for power tools | 1, 2, 3, 7, 17, 24 |
| **By condition** / по условию | Is P needed for some users, data or situations and anti-P for others? | Adaptive UI by role, experience level, risk (step-up confirmation only for risky actions), context-aware defaults, segments | 3, 15, 35, 23 |
| **Between system and parts** / в системе и подсистеме | Can the whole have P while its parts have anti-P, or the reverse? | Each step is tiny while the whole flow is thorough; the screen is calm while the product is powerful; individual notifications are rare while the digest is complete | 1, 5, 40, 6 |

Two extra moves used in modern TRIZ:
- **Separation in relation (by user or viewer) / разделение по отношению**: the same object looks different to different people (seller view vs buyer view, author vs reader).
- **Satisfying both / одновременное выполнение требований**: a new element or state that is P and anti-P at once, such as a collapsed section that shows a one-line summary.

If the contradiction will not separate, go back and reformulate it: you may be fighting the wrong element or parameter.

## 3. Resource analysis / Анализ ресурсов (метод Робинзона)

Before adding anything new, list what already exists and could do the job, like a castaway who builds from what is on the island. Cheap resources first: free, already present, ready to use.

| Resource type | Product examples |
|---|---|
| **Data** | Fields the system already knows, past orders, device locale, location, clipboard, calendar, previous answers, other users' behavior |
| **Interface** | Empty states, loading time, existing banners, the confirmation screen, notifications, email receipts, error messages |
| **User** | Actions the user does anyway, their memory, their intent at this moment, their social circle, their expertise |
| **Time** | Waiting moments, idle time, before the task (preparation), after the task (follow-up), periodic moments (end of month) |
| **Space** | Unused screen areas, edges, the area under the thumb, outside the product (lock screen, widget, browser tab title, email) |
| **Functional** | Features that exist but sit unused, platform capabilities (autofill, share sheet, passkeys, OS notifications), partner services |
| **Harmful things turned useful** | Errors, complaints, abandoned carts, churn signals, slow screens |
| **Derived** | A combination or transformation of the above: aggregate data, history turned into recommendations |

For each key cause in the Frame, ask: which resource could remove it with no new element?

## 4. System operator (9 screens) / Системный оператор (многоэкранная схема)

Look at the problem at three levels across three times. Fill each cell briefly, then generate ideas in each cell.

| | Past (before the task) | Present (during) | Future (after) |
|---|---|---|---|
| **Supersystem / надсистема** (user's life, other products, team, market) | | | |
| **System / система** (the product, the flow) | | | |
| **Subsystem / подсистема** (screen, component, field, data) | | | |

Questions:
- Can the problem be solved earlier (past column): prepare data, set expectations, prevent the error?
- Can it be solved later (future column): fix after the fact, undo, follow up?
- Can a higher level solve it (supersystem): OS, partner, another product, other users, the support team?
- Can a lower level solve it (subsystem): change one field, one component, one data rule?
- How did this system look in the past and where is it heading (see trends in triz-advanced.md)?

Extended version from OTSM-TRIZ: add an **anti-system** row (what the opposite of this product would do) and look at **analogous systems** in other industries with the same function.

## 5. From contradiction to ideas / От противоречия к идеям

1. Take each contradiction from the Frame.
2. Technical contradiction: look up the matrix (triz-matrix.md), read the suggested principles, plus 3-5 from the frequent list.
3. Physical contradiction: run all separation questions.
4. For each principle or separation, write at least one idea tied to the concrete screen or flow. Wording: "Principle -> what changes in our product -> how the contradiction disappears".
5. Run resource analysis on the strongest ideas: can they be built from existing resources?
6. Check against the IFR: does the idea move toward "the function happens by itself"?
