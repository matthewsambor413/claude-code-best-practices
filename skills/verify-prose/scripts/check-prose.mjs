#!/usr/bin/env node
// Counts what can be counted in a draft, so the reviewer can spend its
// attention on judgment. Read-only: it prints a report and changes nothing.
//
// node check-prose.mjs draft.md [--rules rules.json]
//      [--source original.md [--section "CHAPTER 4" --until "CHAPTER 5"]]
import { readFileSync } from "node:fs";

const DEFAULT_RULES = {
  bannedPhrases: ["it is important to note", "in this section", "moving on"],
  flagWords: [],
  sentenceAverage: null, // e.g. [22, 30]
  longSentenceWords: 45,
  longParagraphWords: 250,
};

function fail(message) {
  console.error(message);
  process.exit(2);
}

function parseArgs(argv) {
  const options = {};
  let draft;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const name = argv[i].slice(2);
      if (!["rules", "source", "section", "until"].includes(name)) fail(`Unknown option --${name}`);
      if (argv[i + 1] === undefined) fail(`--${name} needs a value`);
      options[name] = argv[++i];
    } else if (draft === undefined) draft = argv[i];
    else fail(`Unexpected argument: ${argv[i]}`);
  }
  if (!draft) fail("Usage: node check-prose.mjs draft.md [--rules rules.json] [--source original.md [--section TEXT --until TEXT]]");
  if ((options.section || options.until) && !options.source) fail("--section and --until need --source");
  return { draft, ...options };
}

function read(path) {
  try {
    return readFileSync(path, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  } catch (error) {
    fail(`Cannot read ${path}: ${error.message}`);
  }
}

// Blank lines out instead of removing them, so line numbers stay correct.
function blankFrontmatter(text) {
  return text.replace(/^---\n[\s\S]*?\n---(?=\n|$)/, (m) => m.replace(/[^\n]/g, ""));
}

function cutSection(text, section, until) {
  const lines = text.split("\n");
  const isHeading = (line, wanted) => {
    if (!/^#{1,6}\s/.test(line)) return false;
    const heading = line.replace(/[#*_]/g, "").trim().toLowerCase();
    const target = wanted.toLowerCase();
    // "CHAPTER 1" must not match "CHAPTER 12".
    return heading.startsWith(target) && !/^[\p{L}\p{N}]/u.test(heading.slice(target.length));
  };
  const start = section ? lines.findIndex((l) => isHeading(l, section)) : 0;
  if (start < 0) fail(`No heading in the source starts with "${section}"`);
  let end = lines.length;
  if (until) {
    end = lines.findIndex((l, i) => i > start && isHeading(l, until));
    if (end < 0) fail(`No later heading in the source starts with "${until}"`);
  }
  return lines.slice(start, end).join("\n");
}

const plain = (s) =>
  s.replace(/%%.*?%%/g, "")
    .replace(/!?\[\[([^\]|]*\|)?([^\]]*)\]\]/g, "$2")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[*_`\\]/g, "");
const words = (s) => s.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,-]*/gu) ?? [];
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const phrasePattern = (p) => new RegExp(`(?<![\\p{L}\\p{N}])${escape(p)}(?![\\p{L}\\p{N}])`, "giu");
const clip = (s) => (s.length > 110 ? `${s.slice(0, 107)}...` : s);

function paragraphs(text) {
  const found = [];
  let block = null;
  text.split("\n").forEach((line, i) => {
    if (!line.trim()) block = null;
    else if (block) block.text += ` ${line.trim()}`;
    else found.push((block = { line: i + 1, text: line.trim() }));
  });
  // Headings, quotes, callouts, lists, tables and rules are not the draft's prose.
  return found
    .filter((b) => !/^(#|>|[-+*]\s|\d+[.)]\s|\||---|```)/.test(b.text))
    .map((b) => ({ line: b.line, text: plain(b.text) }));
}

function sentences(text) {
  const safe = text.replace(/\b(Mr|Mrs|Ms|Dr|Prof|St|vs|Jr|Sr|No|U\.S|[A-Z])\.(?=\s)/g, "$1\u0000");
  return (safe.match(/[^.!?]+(?:[.!?]+(?=[\s"”’)]|$)["”’)]*|[.!?](?=\S)[^.!?]*|$)+/g) ?? [])
    .map((s) => s.replace(/\u0000/g, ".").trim())
    .filter((s) => words(s).length);
}

const numbers = (s) =>
  [...plain(s).matchAll(/\d+(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g)].map((m) => ({
    raw: m[0],
    key: String(Number(m[0].replace(/,/g, ""))),
  }));

const args = parseArgs(process.argv.slice(2));
let rules = DEFAULT_RULES;
if (args.rules) {
  try {
    rules = { ...DEFAULT_RULES, ...JSON.parse(read(args.rules)) };
  } catch (error) {
    fail(`${args.rules} is not valid JSON: ${error.message}`);
  }
}

const draft = blankFrontmatter(read(args.draft));
const paras = paragraphs(draft);
const all = paras.flatMap((p) => sentences(p.text).map((text) => ({ line: p.line, text, count: words(text).length })));
const total = all.reduce((sum, s) => sum + s.count, 0);
const average = all.length ? total / all.length : 0;

const out = ["# Prose check", "", `${total} words, ${all.length} sentences, ${paras.length} paragraphs. Line numbers show where each paragraph starts.`, ""];
const range = rules.sentenceAverage;
out.push(`Average sentence: ${average.toFixed(1)} words${range ? ` (target ${range[0]}-${range[1]}: ${average >= range[0] && average <= range[1] ? "within" : "OUTSIDE"})` : ""}`);

function section(title, items) {
  out.push("", `## ${title}: ${items.length}`, "", ...(items.length ? items.map((i) => `- ${i}`) : ["None."]));
}

function matches(list) {
  return list.flatMap((phrase) =>
    all.filter((s) => s.text.replace(/’/g, "'").match(phrasePattern(phrase.replace(/’/g, "'")))).map((s) => `line ${s.line}, "${phrase}": ${clip(s.text)}`));
}

section("Banned phrases", matches(rules.bannedPhrases));
section("Words to look at", matches(rules.flagWords));
section(`Sentences over ${rules.longSentenceWords} words`, all.filter((s) => s.count > rules.longSentenceWords).map((s) => `line ${s.line}, ${s.count} words: ${clip(s.text)}`));
section(`Paragraphs over ${rules.longParagraphWords} words`, paras.map((p) => ({ ...p, count: words(p.text).length })).filter((p) => p.count > rules.longParagraphWords).map((p) => `line ${p.line}, ${p.count} words`));

if (args.source) {
  const source = cutSection(blankFrontmatter(read(args.source)), args.section, args.until);
  const known = new Set(numbers(source).map((n) => n.key));
  // Text from PDFs can glue a footnote marker to a year: "1916.32" is 1916, note 32.
  for (const [, year] of plain(source).matchAll(/(?<![\d.,])(1[5-9]\d\d|20\d\d)\.\d{1,3}(?!\d)/g)) known.add(year);
  // Callouts hold navigation in an Obsidian vault, so skip them. Quotes count.
  const isCallout = [];
  let inside = false;
  draft.split("\n").forEach((line, i) => {
    inside = line.startsWith(">") && (inside || /^>\s*\[!/.test(line));
    isCallout[i] = inside;
  });
  const missing = draft.split("\n").flatMap((line, i) =>
    isCallout[i] ? [] : numbers(line).filter((n) => !known.has(n.key)).map((n) => `line ${i + 1}, ${n.raw}: ${clip(plain(line).slice(Math.max(0, plain(line).indexOf(n.raw) - 50)).trim())}`));
  section("Numbers not found in the source", missing);
  out.push("", "A number listed here may be wrong, newly added, or written as a word in the source. A number not listed can still be attached to the wrong fact.");
}
console.log(out.join("\n"));
