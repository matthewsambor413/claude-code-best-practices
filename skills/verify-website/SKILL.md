---
name: verify-website
description: Check a website or web app change by running it and looking at the result before calling it done. Use after changing pages, styles, components, forms or site copy, or when asked to test a site locally.
---

# Verify a website

Passing a build is not the same as working. Run the site and look.

## 1. Find the project's own checks

Read its `README`, `AGENTS.md` or `CLAUDE.md`, and the scripts in `package.json`. Run what exists, usually lint, type check, tests and build. Ask before installing packages. A plain HTML site has no build, so serve the folder and go to step 2.

## 2. Look at it

Start the site locally and open it in a browser tool.

- Open every page you changed and one you didn't.
- Check phone width (about 375 px) and desktop width.
- Use what you changed: click it, submit it with test data, try an empty or wrong input.
- Read the browser console and failed network requests.
- Check that links, images, page titles and descriptions work.

Do not send real messages, make real payments or enter real personal data. If a form posts to a live service, stop and ask.

## 3. Check the words

Phone numbers, addresses, prices, hours, credentials and reviews must match a source the owner gave you. Never invent them.

## 4. Fix and report

Fix what your change broke, then run the affected checks again. Report older problems separately instead of fixing them unasked.

Say what you ran and what happened, what you looked at and at which sizes, and what you did not check. Stop any server you started.
