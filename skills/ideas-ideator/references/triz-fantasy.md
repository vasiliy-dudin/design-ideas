# Fantasy and Imagination Tools / Инструменты развития творческого воображения (РТВ)

Tools from Altshuller's course on developing creative imagination and the Russian TRIZ school. Use them when ideas are incremental or the team is stuck. They produce many `W` ideas; then pull each back toward reality with the Goldfish method.

## 1. Smart little people / Метод маленьких человечков (ММЧ)

Model the problem zone as a crowd of tiny people who can do anything you tell them, then see what they would do.

1. Draw or describe the operating zone (the field, the step, the moment of conflict).
2. Fill it with little people. Different groups play different parts: the data, the user's attention, the controls, the system's knowledge.
3. Describe the conflict as their behavior: "the address people must stay in the form and leave it".
4. Let them rearrange themselves to resolve it: split up, pass things along, swap places, act only at certain moments, hold hands with other groups.
5. Translate what they did back into a product change.

Example: in a long settings page, the "setting people" crowd the screen. Solution they act out: only the people who are relevant to the current task stand up front; the rest wait behind and step forward when called -> contextual settings shown inside each feature.

## 2. Fantasy techniques / Приёмы фантазирования

Apply each transformation to the product, the screen or a key element, and push it to the absurd. Then look for the useful core.

| Technique | Prompt for the product |
|---|---|
| Increase / decrease | What if the screen had 100x more items? Zero items? One field? A thousand users at once? |
| Merge / split | What if this feature merged with another one? What if this one screen became ten tiny ones? |
| Do it in reverse | What if the user received what they normally send? What if the flow ran backwards? |
| Bring to life | What if the form were a person who talks, remembers, gets tired, has moods? |
| Speed up / slow down | What if the task took 1 second? A whole week? |
| Change a constant property | What if the price changed every minute? What if the menu were never in the same place? |
| Move in time | How would this be done 50 years ago? 50 years from now? |
| Move in space | What if this happened on a watch, in a car, in a store, inside another app? |
| Make it dynamic | What if the static element changed every time based on context? |
| Make it universal | What if this one control did everything? |
| Remove a key part | What if there were no screen at all? No text input? No account? |

## 3. Fantogram / Фантограмма

A grid that combines **universal attributes** of a system with **transformations**.

1. Rows: attributes of the product or element: who uses it, where, when, how it is controlled, what it is made of (data), purpose, size, speed, quantity, cost, mood.
2. Columns: the fantasy techniques above.
3. Pick cells, randomly or systematically, and generate one wild idea per cell.

## 4. Focal objects / Метод фокальных объектов (МФО)

Transfer properties of random unrelated objects onto the focal object.

1. Name the focal object: "our checkout", "the project dashboard".
2. Pick 3-5 random objects (a lighthouse, a vending machine, a library, a river, a restaurant waiter).
3. List 5-10 properties for each: the lighthouse is visible from afar, rotates, warns, works at night, is automatic.
4. Combine each property with the focal object: "a dashboard visible from afar" -> a glanceable status widget; "a dashboard that warns" -> alerts when a metric drifts.
5. Keep the combinations that suggest a real change.

Pick random objects honestly (from a list, the room, a dictionary), not ones that already fit.

## 5. Goldfish method / Метод «Золотая рыбка»

Turns a fantastic idea into a real one.

1. Split the fantastic idea into its **real** part and its **fantastic** part. "The form fills itself" -> real: there is a form and there is data; fantastic: it fills by itself.
2. Ask why the fantastic part is impossible. "Because the system does not know the data."
3. Find conditions or resources that would make it real. "The system knows the data if the user has ordered before, if the card carries an address, if the phone has autofill, if a partner shares it."
4. Repeat for what remains fantastic.
5. The resources found are the ideas.
