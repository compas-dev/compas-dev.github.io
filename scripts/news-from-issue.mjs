// Turns a "News post" issue form (.github/ISSUE_TEMPLATE/news-post.yml) into a news post,
// downloading the dragged-in image into app/assets/images/news/. Run by
// .github/workflows/news-from-issue.yml, which validates the result with check-news.mjs.
//
// Usage:
//   GH_TOKEN=... GITHUB_REPOSITORY=... ISSUE_NUMBER=... ISSUE_TITLE=... ISSUE_BODY=... node scripts/news-from-issue.mjs
//   node scripts/news-from-issue.mjs --self-test  assert this script's own logic

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { MAX_IMAGE_WIDTH, TYPE_FOLDERS, WEBP_QUALITY, slugify } from "./news.mjs";

const IMAGE_URL = /https:\/\/github\.com\/user-attachments\/assets\/([\w-]+)/;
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

const assetId = imageField.match(IMAGE_URL)?.[1];
assert(assetId, "Image field must contain an image dragged in from your computer");
// GITHUB_TOKEN cannot open a private repo's attachments, but the issue's rendered HTML
// links each one through a signed URL that needs no token and expires after a few minutes.
const issue = await fetch(
  `https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/issues/${process.env.ISSUE_NUMBER}`,
  { headers: { Authorization: `Bearer ${process.env.GH_TOKEN}`, Accept: "application/vnd.github.full+json" } },
);
assert(issue.ok, `Issue fetch failed: ${issue.status}`);
const { body_html } = await issue.json();
const imageUrl = body_html.match(new RegExp(`src="([^"]*${assetId}[^"]*)"`))?.[1].replaceAll("&amp;", "&");
assert(imageUrl, `Image ${assetId} not found in the rendered issue`);
const res = await fetch(imageUrl);
assert(res.ok, `Image download failed: ${res.status} for image ${assetId}`);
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
