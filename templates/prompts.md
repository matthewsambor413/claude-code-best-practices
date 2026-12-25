# Prompts to copy

Each one gives the outcome, the limits and how to check it, and leaves the steps to the agent.

## Build a feature

> I want [who] to be able to [do what]. It matters because [reason]. Don't change [limits]. It's done when [what I could see or click]. Run it, check it with `verify-website`, and show me what you checked.

## Fix a bug

> [What goes wrong] when I [what I did]. I expected [what should happen]. Reproduce it first, find the cause, fix it, and check nearby features. List anything else you find instead of fixing it.

## Rewrite a chapter or article

> Rewrite [piece] for [reader], following [style guide]. Keep every claim at its original strength. Save it as a new draft. Check it with `verify-prose`, fix what you're sure of, and list the judgment calls for me.

## Switch tools

> Use the `handoff` skill.

Then, in the other tool:

> Read AGENTS.md, then continue from the handoff note.

## Explain something visually

> Make an interactive page that explains [system or argument]: the main parts, how they connect, the weak spots and the open questions. Mark anything you're unsure of.

## Try the bigger version

> I want [ambitious outcome]. Stay within [limit on scope, time or usage]. Show me the outline before you build, and stop for my OK at [checkpoints]. It's done when [check]. If you're stuck after two real attempts, stop and tell me why. Add the result to the too-hard log.

## Write an app's core documents

> Interview me, one question at a time, to write PRODUCT.md, DESIGN.md and SECURITY.md for [app]. Use only my answers. Where I don't know yet, write "Undecided".
