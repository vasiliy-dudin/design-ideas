# Morphological Analysis (Zwicky Box)

Break a design into independent decisions (parameters), list options for each, then combine options systematically. Best for placement, component choice, flow configuration and feature concepts, where many small decisions add up to one design.

## Steps

1. **Define the function** the design must serve, in one line: "Let users apply a discount during checkout."
2. **Choose 3-7 parameters.** They must be independent (choosing one does not decide another) and cover the whole design. Fewer than 3 is too thin; more than 7 is unmanageable.
3. **List 2-5 options per parameter.** Include the current option, the obvious alternatives, and at least one unusual option per parameter (use TRIZ principles or analogies to find it).
4. **Draw the box** as a table: parameters as rows, options as columns, labeled A1, A2, B1...
5. **Consistency check.** Mark option pairs that cannot work together (`A3 x C1`) and pairs that need each other (`B2 -> D4`). Remove impossible combinations.
6. **Generate configurations** deliberately, not at random:
   - **Baseline:** the current design as a code (A1-B2-C1-D3).
   - **One-step variants:** change one parameter of the baseline at a time.
   - **Far configurations:** change every parameter; these give `N` and `W` ideas.
   - **Thematic configurations:** pick options that share a theme ("zero effort", "expert speed", "mobile first").
   - **Best guess:** the combination you believe in most.
7. **Describe 5-10 configurations** as ideas in one or two lines each, with their code. Report the total size of the space (product of option counts) and how many configurations were explored.

Scoring of configurations is done in ideas-evaluator.

## Example

Function: let users apply a promo code at checkout without distracting those who have none.

| Parameter | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| A. Visibility | Always open field | Collapsed link | Shown only if the user came from a promo link | Never shown: code applied automatically |
| B. Position | Cart page | Payment step | Order summary | Email or landing page before checkout |
| C. Input | Type the code | Paste from clipboard prompt | Pick from "your available offers" | Link applies it |
| D. Feedback | Price updates inline | Toast | Line in summary with savings | Celebration step |

Consistency: A4 needs C4 (`A4 -> C4`). A1 x B4.

Configurations:
- A1-B1-C1-D1 (baseline): open field in cart.
- A3-B3-C1-D3: field appears only for users with a promo source, in the summary.
- A4-B4-C4-D3 (far): the link applies the discount, the summary shows the saving; no field at all.
- A2-B2-C3-D1: collapsed link at payment opens a list of the user's offers.

## Ready parameter sets

Starting points. Replace or add parameters to fit the problem.

### Placement of an action or element
| Parameter | Options |
|---|---|
| Position | Inline next to the object, top bar, bottom bar or thumb zone, floating button, side panel, overflow menu, context menu, keyboard shortcut only |
| Visibility | Always, on hover or focus, on selection, after a condition, on demand |
| Prominence | Primary, secondary, tertiary, hidden |
| Grouping | Alone, with related actions, with the object it affects, in a toolbar |
| Trigger | Click or tap, swipe, long press, drag, shortcut, voice, automatic |
| Scope | One item, several items, everything |

### Navigation and information architecture
| Parameter | Options |
|---|---|
| Entry point | Main navigation, tab bar, contextual link where the need arises, search or command palette, settings, dashboard widget |
| Depth | Top level, second level, nested inside an object |
| Grouping logic | By task, by object, by user role, by frequency of use |
| Label | Noun (object), verb (task), the users' own words from research |
| Persistence | Always visible, on demand, adaptive (recent or frequent items) |
| Cross-links | None, related links, shortcuts from other features |

### Choosing a component or pattern
| Parameter | Options |
|---|---|
| Presentation of choices | Radio list, segmented control, dropdown, cards, chips, slider, searchable select, stepper |
| How many visible | All, top N plus "more", only recommended, none until asked |
| Default | None, smart default, last used, recommended, most popular |
| Commit | Immediate, apply button, autosave, confirm step |
| Feedback | Inline change, live preview, toast, summary line, none |

### Container for secondary content or tasks
| Parameter | Options |
|---|---|
| Container | Modal, bottom sheet, side panel, inline expand, new page, popover, tooltip |
| Blocking | Blocks the main task, runs alongside, runs in background |
| Persistence | Disappears after action, stays until closed, pinned |
| Entry | Explicit button, contextual trigger, automatic at the right moment |

### Flow and data collection
| Parameter | Options |
|---|---|
| When to ask | Before the task, during, after, never (infer it) |
| Who provides it | User, system, another person (admin, friend), partner service, the device |
| Input mode | Type, pick, scan, import, voice, infer from context |
| Steps | One page, steps, conversational, progressive over several sessions |
| Validation | On submit, inline, prevented by design |
| Error handling | Prevent, fix inline, undo, human help |

### Feature concept
| Parameter | Options |
|---|---|
| Target user | New, regular, power user, admin, team, non-user (invitee) |
| Trigger moment | On first use, at a milestone, on a problem, periodically, on an external event |
| Surface | In product, notification, email, widget, other device, partner product |
| Value | Save time, reduce errors, learn, connect with others, earn or save money, feel progress |
| Automation | Manual tool, assisted, automatic with review, fully automatic |
| Business model | Free, paid add-on, part of a plan, usage-based |

### Notifications and messages
| Parameter | Options |
|---|---|
| Trigger | User action, system event, time, someone else's action |
| Channel | In-app inline, toast, inbox, push, email, SMS |
| Timing | Immediate, batched digest, at a good moment for the user |
| Granularity | Each event, summary, only exceptions |
| Action | None, one-tap action, deep link, reply inline |

## Combining with TRIZ

- Use inventive principles to fill options: #13 (the other way round) gives "the system asks the user" vs "the user asks the system"; #17 (another dimension) gives "another channel" options.
- Configurations that look incompatible often hide a physical contradiction. Resolve it with separation (triz-core.md) instead of dropping the combination.
