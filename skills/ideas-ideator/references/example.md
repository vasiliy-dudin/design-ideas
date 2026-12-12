# Example: quick mode (shortened)

Request: "Users drop off on our checkout form at the address step: 9 fields, mobile web, 38% abandon there. Give me ideas to fix it."

Shortened from a real run: 2 of 6 directions shown, 30 ideas in the full answer.

---

**Mode:** Quick. Say "deep" for a step-by-step session.

## Frame
- **Problem:** Mobile web shoppers must fill 9 fields at the address step; 38% leave there.
- **User / job:** When I've decided to buy on my phone, I want to say where to deliver with as little typing as possible, so I can place the order before I lose interest.
- **Evidence:** 9 fields, mobile web, 38% abandonment at this step. **Assumptions:** which fields exist, whether autofill or wallets work, when shipping cost first appears.
- **Constraints:** must keep a deliverable, structured address; carrier and legal rules cannot change; everything else is open.
- **Success signal:** address-step completion. Guardrails: failed deliveries, address-correction tickets, total conversion.
- **Root causes** (OR links, each branch must be broken):
  - typing effort on a phone keyboard **(key)**
  - strict validation that rejects or clears input
  - details not at hand; switching apps loses the form
  - shipping cost first appears at this step **(key, assumption)**
- **IFR / ИКР:** the user's device or account provides the address itself, with no typing, while the carrier still gets a complete address.
- **Contradictions / противоречия:**
  - TC / ТП: if the form asks for all 9 fields, the address is complete, but effort is high. Matrix: 1 (load on the user) vs 29 (output precision) -> 28, 35, 26, 18; 33 (ease of use) vs 29 -> 1, 32, 35, 23.
  - PC / ФП: the form must have many fields (structured data) and few fields (low effort).
- **How might we:** get a deliverable address without typing? store 9 fields while the user sees 1-2? avoid a first-time cost surprise here?
- **Problem type:** B (flow and friction), secondary F.

## Methods
| Method | Why |
|---|---|
| IFR + Resource analysis / ИКР + анализ ресурсов | Device, wallet and past orders already know the address |
| Contradiction matrix + Separation principles / матрица + разделение противоречий | The form must be long and short at once |
| SCAMPER | Vary the current 9-field form and step order |
| Analogies (ride-hailing, postal clerk, couriers) | Reach ideas outside usual form patterns |

## Ideas

### Direction 1: Don't ask, reuse
| ID | Idea | How it works | Source | Tag | Solves |
|---|---|---|---|---|---|
| I-01 | Wallet first | Apple Pay / Google Pay above the form returns the shipping address | Resources: platform / ресурсы | F | Typing effort |
| I-03 | Saved address card | Returning users see last address preselected; form opens only on "New address" | #26 Copying / Копирование | F | Typing effort |
| I-05 | Country and city from context | Prefill from locale, collapse those fields | #10 Preliminary action / Предварительное действие | F | Typing effort |

### Direction 2: Fewer, smarter fields
| ID | Idea | How it works | Source | Tag | Solves |
|---|---|---|---|---|---|
| I-06 | One search line | Address autocomplete replaces 5 fields; manual entry only after "Can't find it" | #6 Universality / Универсальность; Separation by condition / разделение по условию | F | PC |
| I-07 | Postcode + house number | User enters 2 values, the rest is resolved and shown to confirm | Analogy: postal clerk; #1 Segmentation / Дробление | N | PC |
| I-14 | Use my location | Reverse-geocode current location; user confirms building and flat | #28 Mechanics substitution / Замена механической схемы | N | IFR |
| I-29 | Recipient fills it in | For gifts, send a link; the recipient enters their own address | #13 The other way round / Наоборот | W | Typing effort |

## Shortlist
1. **I-02 Autofill that works:** cheapest change; removes most typing without new UI.
2. **I-01 Wallet first:** closest to the IFR; the address arrives with no typing.
3. **I-06 One search line:** resolves the physical contradiction: the user sees one field, the system stores nine.
4. **I-23 Cost before address:** removes a separate cause no form change can fix.

## Next step
Run **ideas-evaluator** on all 30 ideas to filter, score and rank them?
