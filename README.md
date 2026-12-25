# Claude Code best practices

Working habits, skills and templates for one person using Claude Code across different kinds of projects, including writing. Most of it also works in Antigravity and other tools that read `AGENTS.md` and `SKILL.md` files.

The twelve habits are adapted from a post by Boris Cherny, who works on Claude Code. This is a paraphrase for solo use, not his wording, and he and Anthropic have not reviewed or endorsed it.

## Start here

1. Read [the twelve practices](docs/practices.md).
2. Copy one skill you would use this week.
3. Copy the [permission settings](templates/settings.json) and change the paths.
4. Add the rest only when you feel the need for it.

## What's inside

| Path | What it is |
|---|---|
| [docs/practices.md](docs/practices.md) | The twelve habits, adapted for one person, with the catches |
| [docs/setup.md](docs/setup.md) | How to install the skills and settings |
| [skills/verify-prose](skills/verify-prose/SKILL.md) | Checks a rewritten draft against its source and style guide |
| [skills/verify-website](skills/verify-website/SKILL.md) | Runs a site and looks at it before calling it done |
| [skills/handoff](skills/handoff/SKILL.md) | Saves the state of the work so another tool or session can continue |
| [templates/AGENTS.md](templates/AGENTS.md) | Shared rules for every AI tool |
| [templates/CLAUDE.md](templates/CLAUDE.md) | Loads those rules in Claude Code |
| [templates/settings.json](templates/settings.json) | Permission guardrails |
| [templates/prompts.md](templates/prompts.md) | Prompts to copy |
| [templates/too-hard-log.md](templates/too-hard-log.md) | Things to try again on newer models |

## Try the prose checker

It needs Node.js 18 or later and nothing else. It only reads files.

```
node skills/verify-prose/scripts/check-prose.mjs draft.md --source original.md
```

It lists numbers in the draft that are not in the source, banned phrases, and overlong sentences and paragraphs. It is built for English text.

Run its tests with `node --test`.

## Before you copy anything

Read a skill before installing it, including these. An agent follows a skill's instructions, and some skills run scripts.

Product details were checked against the official documentation on 2026-12-25. They change often, so check the linked pages.

## License

[MIT](LICENSE)
