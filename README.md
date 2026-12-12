# Design Ideas

A plugin for product designers. It finds many solution ideas for user and business problems, then helps choose the best ones.

It covers features, flows, element placement and component choice. It does not do visual or UI styling.

## Skills

| Skill | Use it when |
|---|---|
| `ideas-ideator` | You have a product or UX problem and want many solution ideas. Input can be text, screenshots, a Figma file, code or research notes. Methods: TRIZ (contradictions, 40 principles, contradiction matrix, separation, resources, system operator, trimming, trends of evolution, fantasy techniques), morphological analysis, JTBD gaps, SCAMPER, analogies, reverse brainstorming and more. |
| `ideas-evaluator` | You have a list of ideas (from this plugin or anywhere else) and need to filter, score and rank them, compare them with the current design and plan how to validate the winners. |

Both skills have a **quick** mode (straight to results) and a **deep** mode (step by step, with questions). Say "deep" to switch.

## Install

Replace `OWNER` with the GitHub account that hosts this repository.

### Claude Code (CLI, desktop app, IDE extensions)

In a session:

```text
/plugin marketplace add OWNER/design-ideas
/plugin install design-ideas@design-ideas
```

On Claude Code 2.1.275 or later, one line does both:

```text
/plugin install design-ideas --marketplace OWNER/design-ideas
```

From a terminal:

```bash
claude plugin marketplace add OWNER/design-ideas
claude plugin install design-ideas@design-ideas
```

Skills are then available as `/design-ideas:ideas-ideator` and `/design-ideas:ideas-evaluator`, and Claude also picks them automatically when a request fits.

Update: `/plugin marketplace update design-ideas`. Remove: `/plugin uninstall design-ideas@design-ideas`.

If `marketplace add` fails with `Permission denied (publickey)`, run once: `git config --global url."https://github.com/".insteadOf git@github.com:`.

### Codex CLI and Codex app

```bash
codex plugin marketplace add OWNER/design-ideas
codex plugin add design-ideas@design-ideas
```

Start a new session afterwards; Codex loads plugin skills only in new sessions. Check with `codex plugin list`. Update with `codex plugin marketplace upgrade design-ideas`.

### ChatGPT

ChatGPT does not install skills from a repository link. Upload each skill as a ZIP file instead:

1. Build the ZIP files (needs Node.js 22.2 or later):
   ```bash
   git clone https://github.com/OWNER/design-ideas.git
   cd design-ideas
   node scripts/build-chatgpt-zips.mjs
   ```
   This creates `dist/ideas-ideator.zip` and `dist/ideas-evaluator.zip`.
2. In ChatGPT, open **Skills**, select **Add**, then **Upload from your computer**, and upload each ZIP.

Skills in ChatGPT depend on your plan and workspace settings (see [Skills in ChatGPT](https://help.openai.com/en/articles/20001066)). The same ZIP files can also be uploaded where Claude accepts custom skill uploads.

## Examples

- "Users abandon our checkout at the address step. Here is a screenshot. Give me ideas."
- "Here are 12 interview transcripts. What features should we consider?"
- "Where should the bulk actions go in this table view? Deep mode."
- "We have these 20 ideas from the workshop. Pick the best three and tell me how to test them."

## Repository layout

```text
.claude-plugin/     Claude Code plugin and marketplace manifests
.codex-plugin/      Codex plugin manifest
.agents/plugins/    Codex marketplace manifest
skills/             The two skills, each with SKILL.md and references/
scripts/            build-chatgpt-zips.mjs
```

## License

MIT. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for adapted sources.
