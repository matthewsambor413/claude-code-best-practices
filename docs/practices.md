# The twelve practices, for one person

The original habits come from a professional engineering team. Each one below says what is worth keeping when you work alone, on a personal plan, and not only on code.

**If you do only three:** give the AI a way to check its work (4), write down your principles (8), and put guardrails on auto mode (3).

## 1. Organize work in projects

Give each project one page with its goal, where its files are, its rules, and what needs your approval. Any tool can read a Markdown page.

Claude Code's [Projects](https://code.claude.com/docs/en/claude-projects) can run several threads at once. They were in beta when checked, and threads run in the cloud unless you let them use your computer.

## 2. Use cloud sessions selectively

They suit self-contained coding tasks in a GitHub repo. They cannot see local folders, so keep work that depends on local notes on your computer.

## 3. Use auto mode, with guardrails

Auto mode cuts down on approval clicks. Add `ask` rules for actions that leave your computer or are hard to undo, and `deny` rules for files that must never change. See [settings.json](../templates/settings.json).

- The order is deny, then ask, then allow. The first match wins, so an allow rule can't carve out an exception to a deny rule.
- An `ask` rule still prompts in auto mode.
- Rules match the usual form of a command. `Bash(git push *)` does not catch `git -C . push`. The [documentation](https://code.claude.com/docs/en/permissions) says they are not a security boundary, so keep backups.
- Other AI tools do not read these settings.

## 4. Give the AI a way to check its work

This is the most valuable one. Write down what "done" means and how to test it, as a skill. For a website, that means running it and looking. For writing, it means comparing with the source and the style guide.

Let a script count, and let the model judge. A script reliably finds a number that isn't in the source. Only a careful reader can tell that a correct number is attached to the wrong thing.

## 5. Schedule repeated work, later

Do a job by hand until the process is stable. Then schedule it to produce a draft or report, never to overwrite or publish.

[Local scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks) can use your files but run only while the app is open and the computer is awake. Cloud ones work from a fresh copy of a repo. Both use your plan's limits.

## 6. Say what you want, not how

Give the outcome, the limits, how you'll judge it and what to save. Leave the steps to the model. See [prompts.md](../templates/prompts.md).

## 7. Connect your tools, sparingly

Connect a tool when its absence is holding up real work. Before you do, know what it can read, what it can change and how it signs in.

## 8. Write down your principles

For an app: what it is for and what it won't do, how it should look, and how it handles data. For writing: voice, audience, and what must survive an edit.

Have the AI interview you and use only your answers. If you already have a style guide, link to it. A second copy will drift.

## 9. Automate review, keep the decision

Run [`/code-review`](https://code.claude.com/docs/en/code-review) before pushing a significant change. It works on any plan. The managed review service is for Team and Enterprise plans and is billed separately. You still decide what to merge or publish.

## 10. Optimize one number at a time

Wait until you have something to measure. Agree on the measurement first, and run your checks after every change so a gain in one place doesn't break another.

## 11. Ask for visual explanations

Ask for an interactive page that explains a system or an argument, including its weak spots and open questions.

## 12. Try things that seem too hard

Set a limit, ask to see the outline first, and say when to stop. Keep a [log](../templates/too-hard-log.md) of what failed and try again with newer models.

## Mistakes worth avoiding

- **Copying rules from the wrong field.** Plot and character checks don't belong in a nonfiction project.
- **Generic "sounds like AI" lists.** Many ban em dashes and long sentences. If your style guide wants them, the list is wrong for you.
- **One skill per project when the steps are the same.** Write one that reads each project's own checks.
- **Reporting a check that wasn't run.** Require the agent to say what it did not check.
