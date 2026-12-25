---
name: handoff
description: Save the state of the current work to the project's handoff note so another AI tool, model or later session can continue. Use when finishing a work session, before a usage limit, when switching tools, or when asked to hand off or save progress.
---

# Hand off the work

Write for an agent that has never seen this conversation.

1. Find the project's handoff note. If there is none, follow the project's rules for creating one, or use `HANDOFF.md` in the project root.
2. Re-read it, in case another tool changed it.
3. Check the real state: which files changed, what was tested, what is unfinished. Do not rely on memory.
4. Replace the old text with:
   - **Done:** what changed and how it was checked
   - **Next:** the first step, specific enough to start immediately
   - **Files that matter:** paths
   - **Decisions:** what the person decided, and why
   - **Open questions:** what only the person can answer
   - **Watch out for:** failed approaches, known problems, anything unverified
5. Keep any properties at the top of the note current.

Leave out passwords, keys and private details. Keep it under a page. Finish by telling the person the first next step in one sentence.
