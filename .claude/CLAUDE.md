# design-ideas: project instructions

## What this project is

A plugin with two agent skills for product designers. Targets: Claude (claude.ai, desktop app, Claude Code), Codex and ChatGPT.

- `ideas-ideator` frames a product or UX problem and generates many solution ideas. Its methods are TRIZ, morphological analysis and other ideation methods.
- `ideas-evaluator` filters, scores and ranks ideas, then plans the cheapest test for each pick.

Out of scope: visual design (colors, typography, spacing, styling). Do not add visual-design guidance to either skill.

Repository: https://github.com/vasiliy-dudin/design-ideas. License: MIT.

## Layout

| Path | Purpose |
|---|---|
| `.claude-plugin/marketplace.json` | Claude marketplace. Plugin source is `./` |
| `.claude-plugin/plugin.json` | Claude plugin manifest |
| `.codex-plugin/plugin.json` | Codex plugin manifest. Skills are found through `"skills": "./skills/"` |
| `.agents/plugins/marketplace.json` | Codex marketplace |
| `skills/<name>/SKILL.md` | Skill entry point: frontmatter, modes, steps, checklist |
| `skills/<name>/references/*.md` | Reference files. The skill reads them only when a step needs them |
| `scripts/build-chatgpt-zips.mjs` | Builds `dist/<skill>.zip` for upload to ChatGPT. Run `node scripts/build-chatgpt-zips.mjs` |
| `evals/cases.md` | Trigger cases, behavior checks and results of past runs |
| `NOTICE.md` | Attribution for adapted MIT sources |
| `dist/` | Build output. Ignored by git |
| `.gitattributes` | `export-ignore` rules: the GitHub "Download ZIP" archive holds one plugin (both manifests, `skills/`, README, LICENSE, NOTICE) that Claude and ChatGPT accept on upload. Exclude every new marketplace file or tooling folder here |

## Rules for editing skills

1. Write all skill content in English. The skills answer in the user's language.
2. Give every TRIZ term in English and Russian, as in `skills/ideas-ideator/references/triz-glossary.md`.
3. In the `description` frontmatter, write only when to use the skill: trigger phrases in English and Russian, and keywords. Do not summarize the workflow there. Keep it under 1024 characters.
4. Keep every file at 250 lines or fewer. If a file grows past that, split it into another reference file.
5. Keep the batch-loading rules in each `SKILL.md`:
   - The skill reads its reference files in parallel batches.
   - `input-reading.md` is read only for screenshots, Figma, code or research data.
   - `deep-mode.md` is read only in deep mode or when the user names one of its methods.
   - `example.md` is read only when the user asks for a sample.
6. Contradiction-matrix cells in `triz-matrix.md` come from the classical 39x39 data (sampil/triz-skill, derived from pytriz). Never edit cell values by hand or from memory.
7. Answer format is defined in each skill's `references/output-template.md`:
   - The summary comes first.
   - Use plain words and no internal labels.
   - Leave out empty sections.
   - End every answer with one short question and 2-4 options.

   When you change the format, update `output-template.md`, `example.md` and the matching `SKILL.md` steps together.
8. Setup questions are asked once, at the start, as multiple choice. Skip a question when the request already answers it.
9. Never generate deceptive or manipulative patterns, and never recommend them.
10. When you adapt material from another project, add it to `NOTICE.md`. Do not copy Matrix 2003 or Darrell Mann's matrices; they are copyrighted.

## Versioning

Users get an update only after the version changes. On every change to skill behavior, bump the version in all six places:

- `.claude-plugin/plugin.json`
- `.claude-plugin/marketplace.json` (twice: `metadata.version` and the plugin entry)
- `.codex-plugin/plugin.json`
- `skills/ideas-ideator/SKILL.md` (`metadata.version`)
- `skills/ideas-evaluator/SKILL.md` (`metadata.version`)

Bump the patch number (0.2.5 -> 0.2.6) for wording and format fixes, and the minor number (0.2.x -> 0.3.0) for new methods or new behavior.

## Checks

- After every change, run `claude plugin validate .`. It must print "Validation passed".
- Headless eval runs cost about $0.4-0.7 each. Run them only when the user asks for verification. Use `claude -p "<prompt>" --output-format stream-json --verbose --allowedTools "Skill Read Glob Grep"` and record the result in `evals/cases.md`.
- The Codex CLI is not installed on this machine. Codex and ChatGPT installs are untested.

## Git

- Commit only when the user asks.
- Commit messages are one line in Conventional Commits format: `feat: ...`, `fix: ...`, `docs: ...`, `perf: ...`, `chore: ...`.
- `.claude/settings.local.json` is local and ignored by git. Do not commit it.

## Communication

- The user writes in Russian. Reply in Russian.
- Before a multi-step change, explain the plan and wait for confirmation.
