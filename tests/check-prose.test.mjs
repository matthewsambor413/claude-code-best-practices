import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../skills/verify-prose/scripts/check-prose.mjs", import.meta.url));
const dir = mkdtempSync(join(tmpdir(), "check-prose-"));
const file = (name, text) => {
  const path = join(dir, name);
  writeFileSync(path, text);
  return path;
};
const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });

test("flags a changed number and accepts a reformatted one", () => {
  const source = file("source.md", "# Chapter 1\nOutput fell 46 percent to 1,250 units in 1932.\n# Chapter 12\nThen 99 more.\n");
  const draft = file("draft.md", "Output fell 47 percent to 1250 units in 1932. Then 99 more.\n");
  const { stdout } = run(draft, "--source", source, "--section", "Chapter 1", "--until", "Chapter 12");
  assert.match(stdout, /not found in the source: 2/);
  assert.match(stdout, /line 1, 47:/);
  assert.match(stdout, /line 1, 99:/);
});

test("finds whole phrases only, and keeps line numbers after properties", () => {
  const rules = file("rules.json", JSON.stringify({ bannedPhrases: ["very"], flagWords: [] }));
  const draft = file("words.md", "---\ntitle: x\n---\n\nEvery one was fine.\n\nIt was very late.\n");
  const { stdout } = run(draft, "--rules", rules);
  assert.match(stdout, /Banned phrases: 1/);
  assert.match(stdout, /line 7, "very"/);
});

test("skips quotes and does not split on titles or decimals", () => {
  const draft = file("quote.md", "> In this section we quote.\n\nMr. Mellon paid 3.5 percent. He left.\n");
  const { stdout } = run(draft);
  assert.match(stdout, /2 sentences, 1 paragraphs/);
  assert.match(stdout, /Banned phrases: 0/);
});

test("stops with a clear error on a missing section or file", () => {
  const source = file("s.md", "# One\ntext\n");
  const draft = file("d.md", "text\n");
  assert.equal(run(draft, "--source", source, "--section", "Two").status, 2);
  assert.equal(run(join(dir, "absent.md")).status, 2);
});

test("reads a year with a footnote marker stuck to it", () => {
  const source = file("pdf.md", "It was almost the level of 1916.32 It was low.\n");
  const draft = file("year.md", "The level of 1916.\n");
  assert.match(run(draft, "--source", source).stdout, /not found in the source: 0/);
});
