# TRIZ Advanced Tools / Продвинутые инструменты ТРИЗ

Tools for deep mode and for specific situations. Engineering tools are condensed and translated to products and interfaces.

## 1. Function analysis and trimming / Функциональный анализ и свёртывание

Use when a screen or flow has grown complex, or when "add a new element" is the default answer.

### Build the function model / Построение функциональной модели

1. List the **components**: UI elements, steps, data, services, people involved (user, support), and supersystem parts (OS, email, partners).
2. For every pair that interacts, write the **function** as `component -> verb -> object`, e.g. "Address form -> collects -> shipping address", "Confirm dialog -> interrupts -> user".
3. Rate each function: **useful** (sufficient / insufficient / excessive) or **harmful**.
4. Mark the **main function** of the system (what the user actually came for).

A table works:

| Component | Function (verb + object) | Type | Rating |
|---|---|---|---|
| Promo code field | distracts -> user | harmful | |
| Promo code field | applies -> discount | useful | sufficient |

### Trim / Свёртывание

A component can be removed if its useful function is kept another way. Check the rules in order:

- **Rule A:** the object of its function is gone. If nothing needs the function anymore, remove the component.
- **Rule B:** the object performs the function itself. Example: the field validates itself as the user types, so the separate validation step goes.
- **Rule C:** another existing component takes over the function. Example: the payment provider already returns the billing address, so the billing form goes.
- **Rule D:** the function is not needed by the main function or the user.

After trimming, write the new **trimming problem**: "How can [component B] perform [function] that [trimmed component] used to perform?" These are new idea prompts.

Good trimming candidates: components with harmful functions, low-value components that cost much, components that only serve other components.

## 2. Trends of evolution / Законы развития технических систем (ЗРТС)

Systems develop along known lines. Rows marked (Mann) come from Darrell Mann's extended trend list, not from Altshuller's classical laws. Find where the product or feature is now on each line, then generate ideas for the next step.

| Trend | Line of development | Product and UX example |
|---|---|---|
| S-curve | birth -> growth -> maturity -> decline | Mature features need new principles, not polish |
| Increasing ideality | more function with fewer parts | Settings page -> smart defaults -> no settings |
| Uneven development | parts evolve at different speeds; the lagging part limits the whole | Fast app with a slow manual approval step |
| Dynamization | rigid -> one hinge -> many hinges -> flexible -> fields -> fully adaptive | Fixed layout -> collapsible panels -> customizable -> context-adaptive |
| Controllability | uncontrolled -> manual -> semi-auto -> automatic with feedback | Manual tagging -> suggested tags -> auto-tags with review |
| Less human involvement | the user does it -> the system helps -> the system does it, user supervises | Fill in data -> prefill -> import -> auto-sync |
| Mono -> bi -> poly | one -> two combined -> many combined -> merged into new mono | One filter -> filter pairs -> saved filter sets -> one smart search |
| Transition to supersystem | a feature merges into a larger system or platform | Standalone note app -> notes inside the workspace |
| Transition to micro-level | whole -> parts -> elements -> data | Page-level permissions -> field-level -> data-level |
| Rhythm coordination | parts work out of sync -> matched rhythms | Notifications timed to user's routine |
| Segmentation of space and surface (Mann) | solid -> hollow -> many cavities -> porous | A page -> sections -> modular blocks -> composable components |
| Increasing use of senses (Mann) | one channel -> several | Visual only -> plus haptics, sound, voice |

For feature discovery, take 3-4 trends and write "next step on this line for our product" for each.

## 3. Interaction models and standard solutions / Вепольный анализ и стандарты (сжато)

The engineering su-field model (two substances and a field) translates to: **an actor** acts on **an object** through **an interaction channel**. Channels in products: visual, touch, voice, data, time, money, social, notification.

Diagnose the interaction, then apply the matching class of standard solutions.

| Problem | Standard move | Example |
|---|---|---|
| **Interaction missing** | Add the missing actor or channel; use one from the environment | No way to know an order shipped -> add a notification; use the OS lock screen |
| **Interaction too weak** | Strengthen the channel, add a second channel, chain two interactions, make the channel controllable or rhythmic | Easy-to-miss banner -> inline message at the point of action plus email |
| **Interaction harmful** | Insert a third element between actor and object; modify one of them; add a counter-interaction; move the harm away in time or space | Accidental delete -> undo layer (inserted element) instead of a confirm dialog |
| **Need to detect or measure** | Change the system so no detection is needed; detect a copy or a derivative; add markers that are easy to detect | Hard to know if users understood -> track a derivative action they take next |
| **Need to simplify the solution** | Use resources already present; add elements only temporarily; use the environment as the added element | Use the device's autofill instead of a custom address widget |

The five classes of the 76 standards, for orientation: (1) building and breaking interactions, (2) improving interactions, (3) moving to bi-, poly- and supersystems or to the micro-level, (4) detection and measurement, (5) helpers for adding elements cheaply.

## 4. Condensed ARIZ / Сокращённый АРИЗ (глубокий режим)

ARIZ is the full TRIZ algorithm. Use this short version only when simpler tools failed and the problem is central.

1. **Mini-problem / мини-задача.** Write it as: the system stays almost the same, yet the problem disappears. Name the conflicting pair: the **tool** (what we change) and the **product** (what the tool acts on).
2. **Two technical contradictions / две формулировки ТП.** TC-1 and TC-2 for the tool in state P and anti-P. Choose the one that best serves the main function.
3. **Intensify the conflict / усиление конфликта.** Push to the extreme: "infinitely many fields", "zero fields". Extreme versions often reveal the solution.
4. **Operating zone and time / оперативная зона (ОЗ) и оперативное время (ОВ).** Where exactly (which element, which moment) does the conflict happen? Narrow it down as much as possible.
5. **Resources in the zone / вещественно-полевые ресурсы.** List resources in that zone and moment (see resource analysis in triz-core.md).
6. **IFR-1 / ИКР-1.** "The X-element, absent from the system, itself removes the harmful effect in the operating zone during the operating time, keeping the useful effect." X is an unknown change, often to an existing element.
7. **Physical contradiction / ФП** at two levels: macro ("the field must be shown and hidden") and micro ("the data must be known before input and only after input").
8. **Separate** using the separation principles, then try smart little people (triz-fantasy.md) to model what tiny agents in the zone would do.
9. **If stuck, change the problem:** reformulate at the supersystem level, or solve the inverse problem.
10. **Check the answer:** does it remove the contradiction or only soften it? What new problems does it create? Where else in the product does the same solution apply?
