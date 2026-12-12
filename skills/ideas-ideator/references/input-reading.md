# Reading the Input

Read this file only when the input includes screenshots, mockups, Figma frames, code or research data. For a text-only request, problem-framing.md is enough.

### Screenshots, mockups, Figma frames

First describe, then judge.

1. **Inventory**: list the elements on screen, top to bottom, with their role (primary action, secondary action, content, navigation, status, input).
2. **Task and place in the flow**: what is the user trying to do here, what came before, what comes next.
3. **Screen scan**: check each item and note concrete findings with the element they refer to.

| Check | Question |
|---|---|
| Primary action | Is there one obvious next step? Is it where the eye and hand end up? |
| Scanning order | Does the visual order match the order of decisions the user makes? |
| Grouping | Are related controls close together and unrelated ones apart? |
| Distance and effort | How far does the pointer or thumb travel between frequent actions? How many taps? |
| Status | Does the user see what is happening, what is saved, what failed? |
| Recognition over recall | Does the user have to remember something from another screen? |
| Error prevention | Can the user make an error that the design could prevent? Can they undo? |
| Hidden things | What is behind menus, tabs or scrolling that users need often? |
| Density | Too many choices at once, or too little information to decide? |
| Consistency | Does this screen behave unlike similar screens in the product? |
| Edge states | Empty, loading, error, long content, first use, power use |

### Code

Read the component, its props and states, the data it receives, and the conditions that change what is shown. Note:
- data the system already has but does not show or use (a resource for zero-UI ideas)
- states the design does not cover
- hard constraints (API limits, legacy components)

### Research data

1. Extract **observations**: what people did or said, with a source reference.
2. Turn them into **pains** (what blocks or annoys) and **gains** (what they hope for).
3. Cluster similar pains. Count how many sources support each cluster; that is its evidence weight.
4. Write jobs to be done for the strongest clusters (problem-framing.md, section 3).
5. Quote sparingly, only to anchor a pain.
