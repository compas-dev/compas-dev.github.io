// Turns a "News post" issue form (.github/ISSUE_TEMPLATE/news-post.yml) into a news post,
// downloading the dragged-in image into app/assets/images/news/. Run by
// .github/workflows/news-from-issue.yml.
//
// Usage:
//   ISSUE_TITLE=... ISSUE_BODY=... node scripts/news-from-issue.mjs
//   node scripts/news-from-issue.mjs --self-test  assert this script's own logic

import assert from "node:assert/strict";
import fs from "node:fs";
import sharp from "sharp";

// Keep in sync with TYPE_FOLDERS in check-news.mjs. Releases come from sync-releases.yml.
const TYPE_FOLDERS = { Event: "events", Announcement: "announcements" };
const IMAGE_URL = /https:\/\/github\.com\/user-attachments\/assets\/[\w-]+/;
// The form's labels, so a `### Heading` the author writes inside the body stays in the body.
const SECTION = /^### (Type|Date|Description|Author|Image|Body)\r?$/m;

/** Issue form markdown (`### Label\n\nvalue` sections) to { label: value }. */
function parseIssueForm(body) {
  // Splitting on a capturing regex alternates label, value, label, value...
  const parts = body.split(SECTION).slice(1);
  const fields = {};
  for (let i = 0; i < parts.length; i += 2) {
    const value = parts[i + 1].trim();
    fields[parts[i]] = value === "_No response_" ? "" : value;
  }
  return fields;
}

/** Lowercase ASCII letters, digits and dashes, as check-news.mjs requires. */
function slugify(title) {
  return title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-|-$/g, "");
}

function selfTest() {
  const body = "### Type\r\n\r\nEvent\r\n\r\n### Author\n\n_No response_\n\n### Body\n\nLine one\n\n### Agenda\n\n- talk\n";
  assert.deepEqual(parseIssueForm(body), { Type: "Event", Author: "", Body: "Line one\n\n### Agenda\n\n- talk" });
  assert.equal(slugify("Zürich Workshop: COMPAS 2.0!"), "zurich-workshop-compas-2-0");
  assert.match('<img alt="x" src="https://github.com/user-attachments/assets/ab-12">', IMAGE_URL);
  console.log("news-from-issue self-test passed");
}

if (process.argv.includes("--self-test")) {
  selfTest();
  process.exit(0);
}

const title = process.env.ISSUE_TITLE.trim();
const fields = parseIssueForm(process.env.ISSUE_BODY);
const folder = TYPE_FOLDERS[fields.Type];
const slug = slugify(title);
assert(folder, `Type must be one of: ${Object.keys(TYPE_FOLDERS).join(", ")}`);
assert(slug, "Title must contain letters or digits");
assert.match(fields.Date, /^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD");

const frontmatter = [
  `title: ${JSON.stringify(title)}`,
  `description: ${JSON.stringify(fields.Description)}`,
  `date: ${fields.Date}`,
  `type: ${fields.Type}`,
];

const imageUrl = fields.Image.match(IMAGE_URL)?.[0];
if (imageUrl) {
  const res = await fetch(imageUrl);
  assert(res.ok, `Image download failed: ${res.status} ${imageUrl}`);
  const imageDir = `app/assets/images/news/${folder}`;
  fs.mkdirSync(imageDir, { recursive: true });
  await sharp(Buffer.from(await res.arrayBuffer()))
    .resize({ width: 2400, withoutEnlargement: true }) // MAX_IMAGE_WIDTH in optimize-media.mjs
    .webp({ quality: 80 })
    .toFile(`${imageDir}/${slug}.webp`);
  frontmatter.push(`image: /news/${folder}/${slug}.webp`);
}
if (fields.Author) frontmatter.push(`author: ${JSON.stringify(fields.Author)}`);

const postFile = `content/news/${folder}/${fields.Date.slice(0, 4)}/${slug}.md`;
fs.mkdirSync(postFile.slice(0, postFile.lastIndexOf("/")), { recursive: true });
fs.writeFileSync(postFile, `---\n${frontmatter.join("\n")}\n---\n\n${fields.Body}\n`, "utf8");
console.log(`wrote ${postFile}`);
