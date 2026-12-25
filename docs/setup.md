# Setup

## Skills

Copy a skill's whole folder, not only its `SKILL.md`.

| Tool | Where it goes |
|---|---|
| Claude Code, one project | `.claude/skills/<skill-name>/` |
| Claude Code, every project | `~/.claude/skills/<skill-name>/` |
| Antigravity, one project | `.agents/skills/<skill-name>/` |

Start a new session if a skill doesn't appear. In Claude Code, describe the job or type `/<skill-name>`.

A project skill with the same name as a bundled one, such as `verify`, replaces it. That is why these have longer names.

### One copy for two tools

Keep the real folder in one place and link the others to it. On Windows, in PowerShell, from the project folder:

```powershell
New-Item -ItemType Directory -Force .claude, .agents
New-Item -ItemType Junction -Path .claude\skills -Target (Resolve-Path skills)
New-Item -ItemType Junction -Path .agents\skills -Target (Resolve-Path skills)
```

On macOS or Linux:

```sh
mkdir -p .claude .agents
ln -s ../skills .claude/skills
ln -s ../skills .agents/skills
```

This worked in Claude Code on Windows. The Antigravity link has not been tested.

## Shared rules

Put `AGENTS.md` and `CLAUDE.md` from `templates/` in the project's root and fill in the brackets. `CLAUDE.md` imports `AGENTS.md`, so the rules live in one file.

## Permissions

Merge `templates/settings.json` into `~/.claude/settings.json` to cover every project, or `.claude/settings.json` for one. Replace the example paths first, and don't overwrite settings you already have.

- `~/` means your home folder. For a full Windows path, `C:\Work` becomes `//c/Work`.
- The `PowerShell(...)` rules are for Windows. Remove them elsewhere.
- Test it: ask Claude to create a file in a folder you denied. It should be refused.

## The prose checker's rules

Copy `skills/verify-prose/rules.example.json` and fill it from your own style guide.

| Setting | Meaning |
|---|---|
| `bannedPhrases` | Should not appear |
| `flagWords` | Worth a look in context |
| `sentenceAverage` | Target range in words, or `null` |
| `longSentenceWords`, `longParagraphWords` | Longer ones are listed |
