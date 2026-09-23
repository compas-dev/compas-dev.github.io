// Validates content/news/**/*.md before it ships: filename shape, folder layout,
// required frontmatter, type/folder agreement, date/folder-year agreement, and
// that local image paths actually resolve.
//
// Usage:
//   node scripts/check-news.mjs              validate the tree, exit 1 on any problem
//   node scripts/check-news.mjs --self-test  assert this script's own logic

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const NEWS_DIR = path.resolve(ROOT_DIR, "content/news");
const IMAGE_DIR = path.resolve(ROOT_DIR, "app/assets/images"); // must match `image.dir` in nuxt.config.ts

// Keep in sync with the `news` collection schema in content.config.ts.
const TYPE_FOLDERS = { Release: "releases", Event: "events", Announcement: "announcements" };

// No dots in the stem: Nitro's prerender crawler reads a trailing `.1` as a file
// extension and skips the route, so a dotted slug 404s on the static deploy.
const FILENAME = /^[a-z0-9][a-z0-9-]*\.md$/;
const REQUIRED = ["title", "date", "type"];

/**
 * ponytail: flat `key: value` scalars only — no nested keys, lists, or block strings.
 * Ceiling: silently ignores any structured frontmatter, so a check can only ever
 * reach top-level fields. Upgrade to a real YAML parse if validation needs to look
 * inside a nested key.
 */
function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (field) fields[field[1]] = field[2].trim().replace(/^["']|["']$/g, "");
  }
  return fields;
}

/** Problems with a post's location and frontmatter, as a list of strings. */
function checkPost(relPath, fields) {
  const problems = [];
  const segments = relPath.split("/");
  const [folder, year] = segments;
  const filename = segments.at(-1);

  if (segments.length !== 3) {
    problems.push(`expected news/<type-folder>/<year>/<file>.md`);
  }
  if (!FILENAME.test(filename)) {
    problems.push(`filename must be lowercase letters, digits and dashes only (no dots — the route would 404)`);
  }
  if (!fields) {
    return [...problems, "missing or malformed frontmatter"];
  }

  for (const key of REQUIRED) {
    if (!fields[key]) problems.push(`missing required frontmatter: ${key}`);
  }

  const expectedFolder = TYPE_FOLDERS[fields.type];
  if (fields.type && !expectedFolder) {
    problems.push(`type "${fields.type}" is not one of: ${Object.keys(TYPE_FOLDERS).join(", ")}`);
  } else if (expectedFolder && folder !== expectedFolder) {
    problems.push(`type "${fields.type}" belongs in news/${expectedFolder}/, not news/${folder}/`);
  }

  if (fields.date) {
    const dateYear = fields.date.slice(0, 4);
    if (!/^\d{4}-\d{2}-\d{2}/.test(fields.date)) {
      problems.push(`date "${fields.date}" must start with YYYY-MM-DD`);
    } else if (dateYear !== year) {
      problems.push(`date year ${dateYear} does not match folder year ${year}`);
    }
  }

  return problems;
}

function isExternal(image) {
  return /^https?:\/\//.test(image);
}

function findMarkdown(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return findMarkdown(full, base);
    // A leading underscore marks a template; Nuxt Content ignores those too.
    if (!entry.name.endsWith(".md") || entry.name.startsWith("_")) return [];
    return [path.relative(base, full).split(path.sep).join("/")];
  });
}

function validateTree() {
  const failures = [];
  const seen = new Map();

  for (const relPath of findMarkdown(NEWS_DIR).sort()) {
    const fields = parseFrontmatter(fs.readFileSync(path.join(NEWS_DIR, relPath), "utf8"));
    const problems = checkPost(relPath, fields);

    if (fields?.image && !isExternal(fields.image)) {
      const imagePath = path.resolve(IMAGE_DIR, `.${fields.image}`);
      if (!fs.existsSync(imagePath)) problems.push(`image not found: app/assets/images${fields.image}`);
    }

    // Two posts with the same basename in different folders collide as slugs.
    const basename = path.basename(relPath, ".md");
    if (seen.has(basename)) problems.push(`duplicate slug "${basename}", also used by ${seen.get(basename)}`);
    else seen.set(basename, relPath);

    for (const problem of problems) failures.push(`content/news/${relPath}: ${problem}`);
  }

  return failures;
}

function selfTest() {
  const valid = { title: "x", date: "2025-09-07", type: "Release" };
  assert.deepEqual(checkPost("releases/2025/compas-2-14-1.md", valid), []);

  const wrongYear = checkPost("releases/2026/compas-2-14-1.md", valid);
  assert.equal(wrongYear.length, 1);
  assert.match(wrongYear[0], /folder year 2026/);

  const wrongFolder = checkPost("events/2025/compas-2-14-1.md", valid);
  assert.equal(wrongFolder.length, 1);
  assert.match(wrongFolder[0], /belongs in news\/releases/);

  // A dotted stem must be rejected — Nitro would skip the route and the page would 404.
  assert.match(checkPost("releases/2025/compas-2.14.1.md", valid).join(), /filename must be/);
  assert.match(checkPost("releases/2025/Compas Two.md", valid).join(), /filename must be/);
  assert.match(checkPost("releases/2025/x.md", { ...valid, type: "Article" }).join(), /is not one of/);
  assert.match(checkPost("compas-2-14-1.md", valid).join(), /expected news/);
  assert.match(checkPost("releases/2025/x.md", { title: "x" }).join(), /missing required frontmatter: date/);
  assert.equal(checkPost("releases/2025/x.md", null).at(-1), "missing or malformed frontmatter");

  assert.deepEqual(parseFrontmatter('---\ntitle: "A: B"\nfeatured: true\n---\nbody'), {
    title: "A: B",
    featured: "true",
  });
  assert.equal(parseFrontmatter("no frontmatter here"), null);

  assert.ok(isExternal("https://placehold.co/1280x720"));
  assert.ok(!isExternal("/news/releases/compas-2.14.1.png"));

  console.log("check-news self-test passed");
}

if (process.argv.includes("--self-test")) {
  selfTest();
} else {
  const failures = validateTree();
  if (failures.length) {
    console.error(failures.join("\n"));
    console.error(`\n${failures.length} problem(s) found. See content/news/_template.md for the expected shape.`);
    process.exit(1);
  }
  console.log("news content OK");
}
