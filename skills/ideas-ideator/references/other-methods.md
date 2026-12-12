# Other Ideation Methods

Free-range and user-centered methods that complement TRIZ and morphological analysis. Each produces ideas in a different way; pick the ones the method selector suggests.

## 1. Jobs-to-be-done gaps (feature discovery)

1. List the steps of the job the user is trying to get done: define, locate inputs, prepare, confirm, execute, monitor, modify, conclude.
2. For each step, write the outcomes users want, as "minimize the time to...", "minimize the chance of...", "increase the likelihood of...".
3. Rate each outcome from the evidence: how **important** it is and how **satisfied** users are today. Mark it as an assumption when there is no evidence.
4. Outcomes that are important and poorly satisfied are opportunities. Generate ideas for each.
5. Also look for **job steps the product does not cover at all**: the user leaves the product for them (spreadsheets, messengers, paper).

## 2. SCAMPER

Apply each lens to the current design or flow. Write at least one idea per letter.

| Letter | Prompt |
|---|---|
| **S**ubstitute | What element, step, input or rule could be replaced by something else? |
| **C**ombine | What could merge: steps, screens, features, user roles, the product and another service? |
| **A**dapt | What similar solution exists elsewhere that we could adapt? |
| **M**odify (magnify, minify) | What could be bigger, smaller, more frequent, more visible, faster? |
| **P**ut to other use | Could this screen, data or feature serve another job or another user? |
| **E**liminate | What could be removed entirely: a step, a field, a choice, a screen? |
| **R**earrange, reverse | What if the order changed, or the roles of user and system swapped? |

## 3. Analogies and pattern transfer

1. **Abstract the function.** State what is being done without product words: "help someone choose among many similar options under time pressure".
2. **Find domains** that perform the same function: other software categories, physical services (restaurants, airports, pharmacies, libraries, hotels), games, nature, logistics, healthcare, public transport.
3. **Study how each domain does it.** Name the concrete mechanism: "a waiter recommends one dish and offers two alternatives".
4. **Transfer** the mechanism to the product and adapt it to the constraints.

Rules: use at least three domains, at least one far from software. Name the source in the idea ("Analogy: airline check-in"). Cite real products only when you are sure the pattern exists there; otherwise describe it as hypothetical.

## 4. Reverse brainstorming

1. Invert the goal: "How could we make checkout as frustrating as possible?" or "How could we guarantee users never find this feature?"
2. Generate 10-15 ways to make it worse, quickly.
3. Check which of them the current design already does partly.
4. Invert each one into a solution idea.

## 5. Assumption reversal

1. List the assumptions behind the current design: "Users must create an account before buying", "Settings live on a settings page", "The user chooses the plan".
2. Reverse each one: "Users buy first and the account is created from the order", "Settings appear where they take effect", "The system recommends the plan and the user only confirms".
3. Turn each reversal that is not absurd into an idea. Absurd ones go to the Goldfish method in triz-fantasy.md.

## 6. Constraint shift

Change the rules of the game and see what solutions appear.

- **Remove a constraint:** unlimited engineering time; no screen; no legal limits; the user has infinite patience; the data is always perfect.
- **Add a constraint:** only one field allowed; must work in 10 seconds; must work offline; must work for a first-time user on a small phone with one hand; no text at all.
- **Change the user:** a child, a 75-year-old, a busy professional, a screen reader user, a user who does not speak the language.

After each shift, ask which part of the resulting solution survives back in the real constraints.

## 7. Quantity sprint

For one "How might we" question, produce 8 distinct ideas fast, each a different approach (inspired by the Crazy 8s exercise). Rules: no idea may be a variant of a previous one; the first 3 are usually obvious, keep going. Use it to widen a thin direction or to break a pattern of similar ideas.

## 8. Perspectives

Look at the problem from several viewpoints, each giving 2-3 ideas. Keep critique out.

| Viewpoint | Prompt |
|---|---|
| New user | What would make this obvious on the first try? |
| Expert user | What would make this 10x faster for someone who does it every day? |
| User with access needs | Keyboard only, screen reader, low vision, motor or cognitive limits |
| Support agent | What do people call about, and how would the product answer it itself? |
| Business owner | What would make this pay for itself? |
| Competitor or newcomer | How would a startup rebuild this from scratch? |
| Skeptic | What do users quietly work around today? |
