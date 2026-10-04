// Turns a "Submit your project" issue (.github/ISSUE_TEMPLATE/made-with-compas.yml)
// into a project page: content/projects/<slug>.md plus an optimized photo in
// app/assets/images/projects/. Run by .github/workflows/made-with-compas.yml,
// which opens a pull request for a maintainer to review. Nothing here publishes.
//
// Every field is untrusted input from a stranger. Strings are length-limited and
// written as JSON-quoted YAML; Markdown loses raw HTML and component syntax; the
// photo is only fetched from GitHub's own upload hosts, size-capped, and must
// decode as a real image.
//
// Usage:
//   node scripts/project-from-issue.mjs <event.json>   (defaults to $GITHUB_EVENT_PATH)
//
// Writes `slug`, `title` and `errors_file` to $GITHUB_OUTPUT when it is set. Exit
// code 0 = files written, 2 = the submission needs fixing (see errors_file).

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const execFileAsync = promisify(execFile);
const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAX_IMAGE_BYTES = 25 * 1024 * 1024;
const MIN_IMAGE_WIDTH = 1200;
const IMAGE_HOSTS = new Set(["github.com", "user-images.githubusercontent.com", "private-user-images.githubusercontent.com"]);

const eventPath = process.argv[2] || process.env.GITHUB_EVENT_PATH;
const event = JSON.parse(fs.readFileSync(eventPath, "utf8"));
const issue = event.issue;

// Issue forms render as "### <label>\n\n<value>" blocks, in form order.
const LABELS = {
  title: "Project title",
  place: "Place",
  year: "Year",
  by: "By",
  summary: "One-line summary",
  description: "About the project",
  compas: "How COMPAS was used",
  url: "Project page",
  image: "Photo",
  alt: "Photo description",
  credit: "Photo credit (optional)",
  repo: "Repository (optional)",
  confirm: "Confirmations",
};

function parseForm(body) {
  const fields = {};
  const parts = (body || "").replace(/\r\n/g, "\n").split(/^### /m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf("\n");
    const label = part.slice(0, nl).trim();
    const value = part.slice(nl + 1).trim();
    const key = Object.keys(LABELS).find((k) => LABELS[k] === label);
    if (key) fields[key] = value === "_No response_" ? "" : value;
  }
  return fields;
}

const f = parseForm(issue.body);
const errors = [];

const oneLine = (s) => (s || "").replace(/\s+/g, " ").trim();
function text(key, max, { required = true } = {}) {
  const value = oneLine(f[key]);
  if (required && !value) errors.push(`**${LABELS[key]}** is empty.`);
  if (value.length > max) errors.push(`**${LABELS[key]}** is too long (${value.length} characters, at most ${max}).`);
  return value.slice(0, max);
}

// Markdown for the page body: keep paragraphs, lists, emphasis and links, but no
// raw HTML and no MDC component syntax (`::name`, `:name{}`), which would render
// components or markup a reviewer might miss.
function safeMarkdown(key, max) {
  let value = (f[key] || "").trim();
  if (!value) {
    errors.push(`**${LABELS[key]}** is empty.`);
    return "";
  }
  if (value.length > max) errors.push(`**${LABELS[key]}** is too long (${value.length} characters, at most ${max}).`);
  value = value
    .slice(0, max)
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/^(\s*):+/gm, "$1")
    .replace(/(^|\s):[a-z][\w-]*\{/gi, "$1")
    .replace(/^#{1,6}\s+/gm, "");
  return value;
}

const title = text("title", 80);
const place = text("place", 80);
const by = text("by", 120);
const summary = text("summary", 160);
const alt = text("alt", 200);
const credit = text("credit", 80, { required: false });
const yearRaw = oneLine(f.year);
const year = Number(yearRaw);
if (!/^\d{4}$/.test(yearRaw) || year < 1990 || year > new Date().getFullYear() + 1) errors.push(`**Year** should be a four-digit year, got "${yearRaw}".`);

const url = oneLine(f.url);
try {
  if (new URL(url).protocol !== "https:") throw new Error();
} catch {
  errors.push("**Project page** must be a full link starting with https://.");
}

const repoRaw = oneLine(f.repo);
const repoMatch = repoRaw.match(/(?:github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i);
const repo = repoMatch ? `${repoMatch[1]}/${repoMatch[2]}` : "";
if (repoRaw && !repo) errors.push("**Repository** should look like owner/repository.");

if (!/\[x\][^\n]*right to publish/i.test(f.confirm || "") || !/\[x\][^\n]*was built/i.test(f.confirm || "")) {
  errors.push("Both **Confirmations** need to be ticked.");
}

const description = safeMarkdown("description", 2000);
const compas = safeMarkdown("compas", 1200);

const slug = title
  .normalize("NFKD")
  .replace(/[̀-ͯ]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 60);
if (title && !slug) errors.push("**Project title** needs at least one letter or digit.");

// The photo: the first image GitHub hosted for this issue.
const imageUrl = (() => {
  const m = (f.image || "").match(/https:\/\/[^\s)"'<>]+/);
  if (!m) return "";
  try {
    return IMAGE_HOSTS.has(new URL(m[0]).hostname) ? m[0] : "";
  } catch {
    return "";
  }
})();
if (!imageUrl) errors.push("**Photo**: drag an image file into the field so GitHub uploads it (links to other sites are not accepted).");

const existing = slug && fs.existsSync(path.join(ROOT_DIR, "content", "projects", `${slug}.md`));
// An edit of this same issue may overwrite its own earlier draft, nothing else.
const ownDraft = existing && fs.readFileSync(path.join(ROOT_DIR, "content", "projects", `${slug}.md`), "utf8").includes(`submission: ${issue.number}\n`);
if (existing && !ownDraft) errors.push(`A project page called "${slug}" already exists. Use a more specific title.`);

async function fetchImage() {
  const headers = process.env.GH_TOKEN ? { Authorization: `Bearer ${process.env.GH_TOKEN}` } : {};
  const res = await fetch(imageUrl, { headers, redirect: "follow" });
  if (!res.ok) throw new Error(`GitHub answered ${res.status} for the photo.`);
  const length = Number(res.headers.get("content-length") || 0);
  if (length > MAX_IMAGE_BYTES) throw new Error("The photo is larger than 25 MB.");
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_IMAGE_BYTES) throw new Error("The photo is larger than 25 MB.");
  const meta = await sharp(buf).metadata().catch(() => null);
  if (!meta || !["jpeg", "png", "webp", "avif", "heif", "tiff"].includes(meta.format)) throw new Error("The photo is not a readable JPG or PNG.");
  if ((meta.width || 0) < MIN_IMAGE_WIDTH) throw new Error(`The photo is ${meta.width} px wide; it needs at least ${MIN_IMAGE_WIDTH} px.`);
  return { buf, format: meta.format === "jpeg" ? "jpg" : meta.format };
}

const yamlString = (s) => JSON.stringify(s); // JSON strings are valid double-quoted YAML

async function main() {
  if (!errors.length) {
    try {
      const { buf, format } = await fetchImage();
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "project-"));
      const src = path.join(tmp, "in", `${slug}.${format}`);
      fs.mkdirSync(path.dirname(src), { recursive: true });
      fs.writeFileSync(src, buf);
      // Same pipeline as every other image in the repo (AVIF, capped at 2400 px).
      await execFileAsync(process.execPath, [path.join(ROOT_DIR, "scripts", "optimize-media.mjs"), path.join(tmp, "in"), path.join(tmp, "out"), "--force"]);
      const avif = path.join(tmp, "out", `${slug}.avif`);
      if (!fs.existsSync(avif)) throw new Error("The photo could not be converted.");
      fs.copyFileSync(avif, path.join(ROOT_DIR, "app", "assets", "images", "projects", `${slug}.avif`));
    } catch (err) {
      errors.push(`**Photo**: ${err.message}`);
    }
  }

  const out = process.env.GITHUB_OUTPUT;
  const errorsFile = path.join(os.tmpdir(), `submission-${issue.number}-errors.md`);
  if (errors.length) {
    fs.writeFileSync(errorsFile, errors.map((e) => `- ${e}`).join("\n") + "\n");
    if (out) fs.appendFileSync(out, `errors_file=${errorsFile}\n`);
    console.error(errors.join("\n"));
    process.exit(2);
  }

  const frontmatter = [
    "---",
    `title: ${yamlString(title)}`,
    `place: ${yamlString(place)}`,
    `year: ${year}`,
    `by: ${yamlString(by)}`,
    `summary: ${yamlString(summary)}`,
    `image: ${yamlString(`projects/${slug}.avif`)}`,
    `alt: ${yamlString(alt)}`,
    `url: ${yamlString(url)}`,
    ...(credit ? [`credit: ${yamlString(credit)}`] : []),
    ...(repo ? [`repo: ${yamlString(repo)}`] : []),
    // Featured on the homepage only when a maintainer sets `order`.
    `submission: ${issue.number}`,
    "---",
    "",
  ].join("\n");
  const body = `${description}\n\n## How COMPAS was used\n\n${compas}\n`;
  fs.writeFileSync(path.join(ROOT_DIR, "content", "projects", `${slug}.md`), frontmatter + body);

  if (out) fs.appendFileSync(out, `slug=${slug}\ntitle=${title.replace(/[\r\n]/g, " ")}\n`);
  console.log(`Wrote content/projects/${slug}.md and app/assets/images/projects/${slug}.avif`);
}

await main();
