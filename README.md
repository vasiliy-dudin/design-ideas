# Design Ideas: generate and pick solutions to product design problems

A plugin for Claude Code, Codex and ChatGPT. Describe a product or UX problem and get dozens of solution ideas built with TRIZ, morphological analysis and other methods. Then get a ranked shortlist and a cheap way to test each pick.

It finds solutions: features, flows, where things go, which pattern to use. It does not do visual design.

## Two skills

| Skill | You say | You get |
|---|---|---|
| `ideas-ideator` | "Users drop off at the address step of checkout. Give me ideas." | The problem framed (root causes, contradictions, ideal result) and 20-50+ ideas, each traced to the method that produced it |
| `ideas-evaluator` | "Here are 15 ideas from the workshop. Which 3 first?" | Scores with stated weights, a top 3-5, the riskiest assumption and the cheapest test for each |

Input can be text, screenshots, Figma, code or research notes. Works in English and Russian. Quick mode by default; say "deep" for a step-by-step session.

## Install

Replace `OWNER` with the GitHub account that hosts this repository.

**Claude Code**

```text
/plugin marketplace add OWNER/design-ideas
/plugin install design-ideas@design-ideas
```

**Codex**

```bash
codex plugin marketplace add OWNER/design-ideas
codex plugin add design-ideas@design-ideas
```

**ChatGPT** does not install from a repository link. Build ZIP files with `node scripts/build-chatgpt-zips.mjs` (Node.js 22.2+), then upload each one in **Skills > Add > Upload from your computer**. Skills are available only on some ChatGPT plans ([details](https://help.openai.com/en/articles/20001066)).

## Methods

- **Generating:** TRIZ (ideal final result, contradictions, 40 inventive principles, contradiction matrix, separation principles, resources, system operator, trimming, trends of evolution, condensed ARIZ, smart little people, fantasy techniques), morphological analysis, jobs-to-be-done gaps, SCAMPER, analogies, reverse brainstorming, assumption reversal.
- **Choosing:** weighted scoring, Pugh matrix, ICE/RICE, Kano, sensitivity check, pre-mortem, cheapest-test planning.

## License

MIT. Adapted sources are listed in [NOTICE.md](NOTICE.md).
