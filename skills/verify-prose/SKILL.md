---
name: verify-prose
description: Check a rewritten or edited chapter, article or other long prose against its source text and style guide before calling it done. Use after drafting or revising, or when asked to verify, proof or fact-check a draft. Reports findings; does not rewrite.
---

# Verify prose

Find what is wrong with a draft before the author does. Report findings and leave the draft alone unless the author asks for fixes.

## 1. Gather

- The draft, the source it was made from, and the project's style guide.
- If there is no style guide, ask for one or for two pages the author likes. Do not substitute your own taste.

## 2. Count

Copy `rules.example.json`, fill it from the style guide, then run:

```
node scripts/check-prose.mjs DRAFT.md --rules RULES.json --source SOURCE.md
```

For one chapter of a longer source, add `--section "CHAPTER 4" --until "CHAPTER 5"`. If Node.js is unavailable, do the same checks by hand and say so.

The script finds candidates, not mistakes. Look at each one in context. The style guide decides: a dash or a long sentence is fine if the guide wants it.

## 3. Judge

Read the draft and the source side by side.

| Check | Question |
|---|---|
| Claims | Is every claim in the source still here, at the same strength? |
| Facts | Is each number, date, name and quotation attached to the same fact as in the source? |
| Additions | Does the draft say anything the source does not support? |
| Voice | Does it sound like this author, following this guide? |
| Reader | Where would the intended reader get lost or stop? |
| Continuity | Does it fit what comes before and after? |

## 4. Report

- Start with a verdict: **ready**, **ready after fixes**, or **not ready**.
- List findings by severity: location, exact quote, problem, suggested fix.
- List what you did not check. Never report a check you did not run.
- If nothing is wrong, say so. Do not pad the list.
