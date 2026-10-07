// Turns a "News post" issue form (.github/ISSUE_TEMPLATE/news-post.yml) into a news post,
// downloading the dragged-in image into app/assets/images/news/. Run by
// .github/workflows/news-from-issue.yml, which validates the result with check-news.mjs.
//
// Usage:
//   ISSUE_TITLE=... ISSUE_BODY=... node scripts/news-from-issue.mjs
//   node scripts/news-from-issue.mjs --self-test  assert this script's own logic

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { MAX_IMAGE_WIDTH, TYPE_FOLDERS, WEBP_QUALITY, slugify } from "./news.mjs";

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

function selfTest() {
  const body = "### Type\r\n\r\nEvent\r\n\r\n### Author\n\n_No response_\n\n### Body\n\nLine one\n\n### Agenda\n\n- talk\n";
  assert.deepEqual(parseIssueForm(body), { Type: "Event", Author: "", Body: "Line one\n\n### Agenda\n\n- talk" });
  assert.match('<img alt="x" src="https://github.com/user-attachments/assets/ab-12">', IMAGE_URL);
  console.log("news-from-issue self-test passed");
}

if (process.argv.includes("--self-test")) {
  selfTest();
  process.exit(0);
}

const title = process.env.ISSUE_TITLE.trim();
const { Type: type, Date: date, Description: description, Author: author, Image: imageField, Body: body } =
  parseIssueForm(process.env.ISSUE_BODY);
const folder = TYPE_FOLDERS[type];
const slug = slugify(title.slice(0, 80));
const image = `/news/${folder}/${slug}.webp`;

const imageUrl = imageField.match(IMAGE_URL)?.[0];
assert(imageUrl, "Image field must contain an image dragged in from your computer");
// The repo is private, so attachments need a token; fetch drops it on the redirect to the CDN.
const res = await fetch(imageUrl, { headers: { Authorization: `token ${process.env.GH_TOKEN}` } });
assert(res.ok, `Image download failed: ${res.status} ${imageUrl}`);
const imageFile = `app/assets/images${image}`;
fs.mkdirSync(path.dirname(imageFile), { recursive: true });
await sharp(Buffer.from(await res.arrayBuffer()))
  .resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true })
  .webp({ quality: WEBP_QUALITY })
  .toFile(imageFile);

const frontmatter = Object.entries({ title, description, date, type, image, ...(author && { author }) })
  .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
  .join("\n");
const postFile = `content/news/${folder}/${date.slice(0, 4)}/${slug}.md`;
fs.mkdirSync(path.dirname(postFile), { recursive: true });
fs.writeFileSync(postFile, `---\n${frontmatter}\n---\n\n${body}\n`);
console.log(`wrote ${postFile}`);
