import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import { TYPE_FOLDERS } from "./news.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function sanitizeVersion(input) {
  const raw = String(input ?? "")
    .trim()
    .replace(/^v/i, "");
  const safe = raw
    .replace(/[^0-9A-Za-z._-]/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 64);
  assert(safe.length > 0, "Invalid client_payload.version");
  return safe;
}

function normalizeIsoDate(input) {
  const raw = String(input ?? "").trim();
  const date = new Date(raw);
  assert(Number.isFinite(date.getTime()), "Invalid client_payload.date");
  return date.toISOString().slice(0, 10);
}

function sanitizeBody(input) {
  const raw = input == null ? "Release notes coming soon." : String(input);
  const limited = raw.slice(0, 20000);
  const noControlChars = limited.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");

  // Code is inert in Markdown and shows entities literally (`numpy&gt;=2`), so only
  // the text between code spans and fences is escaped.
  return noControlChars
    .split(/(```[\s\S]*?```|`[^`\n]*`)/)
    .map((part, i) => (i % 2 ? part : escapeProse(part)))
    .join("");
}

function escapeProse(text) {
  return (
    text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      // The body is rendered as MDC, where component syntax executes. Escape it so
      // release notes can never mount a component into the page.
      .replace(/^(\s*)(::+)/gm, "$1\\$2")
      .replace(/(^|\s):([a-z][a-z0-9-]*)\{/gi, "$1\\:$2{")
  );
}

// Changelog templates leave "### Removed" etc. in place with nothing under them.
function dropEmptySections(body) {
  return body.replace(/^###[^\n]*\s*(?=^###|(?![\s\S]))/gm, "").trim();
}

// The card line is a change count; the full notes live on GitHub, linked from the post.
function summarize(body) {
  const count = String(body ?? "").match(/^\s*[*-]\s+\S/gm)?.length ?? 0;
  return count ? `${count} ${count === 1 ? "change" : "changes"}.` : "Release notes on GitHub.";
}

function safeJoin(baseDir, filename) {
  const fullPath = path.resolve(baseDir, filename);
  const relative = path.relative(baseDir, fullPath);
  assert(relative && !relative.startsWith("..") && !path.isAbsolute(relative), "Unsafe output path");
  return fullPath;
}

function readRelease(env) {
  assert(env.RELEASE_VERSION, "RELEASE_VERSION is required");
  assert(env.RELEASE_DATE, "RELEASE_DATE is required");

  return {
    version: sanitizeVersion(env.RELEASE_VERSION),
    isoDate: normalizeIsoDate(env.RELEASE_DATE),
    body: dropEmptySections(sanitizeBody(env.RELEASE_BODY)),
    summary: summarize(env.RELEASE_BODY),
  };
}

const { version, isoDate, body, summary } = readRelease(process.env);
// Dots in a slug make Nitro's prerender crawler treat the URL as a file and skip it,
// so the page would 404 on the static deploy. Keep version dots out of the slug.
const slug = `compas-${version.replace(/\./g, "-")}`;

// font
const FONT_DIR = path.resolve(ROOT_DIR, "app/assets/fonts/roboto-mono");
const fontFiles = [path.resolve(FONT_DIR, "RobotoMono-Regular.ttf"), path.resolve(FONT_DIR, "RobotoMono-Light.ttf")];

// icon path
const iconPath = path.resolve(ROOT_DIR, "app/assets/images/compas_white.svg");
const iconSvg = fs.readFileSync(iconPath, "utf8");
const iconBase64 = Buffer.from(iconSvg).toString("base64");

// The wordmark is a wide lockup, not a square. Read its aspect from the viewBox so
// the layout stays correct if the logo is ever swapped.
const [, vbW, vbH] = iconSvg.match(/viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"/).map(Number);
const LOGO_ASPECT = vbW / vbH;

// layout
const CANVAS_W = 1280;
const CANVAS_H = 720;
const LOGO_WIDTH_RATIO = 0.7;
const FONT_SIZE = 48;
const GAP = 36;

function createSvg(canvasWidth, canvasHeight) {
  const logoWidth = Math.round(canvasWidth * LOGO_WIDTH_RATIO);
  const logoHeight = Math.round(logoWidth / LOGO_ASPECT);

  // Center logo + version as one group. Centering the logo alone pushed the pair
  // below the middle, which crowded the bottom edge of the 32:9 hero crop.
  const groupHeight = logoHeight + GAP + FONT_SIZE;
  const groupTop = Math.round((canvasHeight - groupHeight) / 2);
  const logoX = Math.round((canvasWidth - logoWidth) / 2);
  const textY = groupTop + logoHeight + GAP + Math.round(FONT_SIZE * 0.78);

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="${canvasHeight}" viewBox="0 0 ${canvasWidth} ${canvasHeight}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0092D2"/>
      <stop offset="100%" stop-color="#003a54"/>
    </linearGradient>
  </defs>
  <rect width="${canvasWidth}" height="${canvasHeight}" fill="url(#bg)"/>
  <image href="data:image/svg+xml;base64,${iconBase64}" x="${logoX}" y="${groupTop}" width="${logoWidth}" height="${logoHeight}"/>
  <text x="${Math.round(canvasWidth / 2)}" y="${textY}" text-anchor="middle"
        font-family="Roboto Mono" font-size="${FONT_SIZE}" font-weight="300" fill="#ffffff">
    v${version}
  </text>
</svg>`.trim();
}

async function renderWebp(svg, outputPath, outputWidth) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: outputWidth },
    font: {
      fontFiles: fontFiles,
      loadSystemFonts: false,
      defaultFontFamily: "Roboto Mono",
    },
  });

  const { pixels, width, height } = resvg.render();
  await sharp(pixels, { raw: { width, height, channels: 4 } }).webp({ quality: 85 }).toFile(outputPath);
}

const folder = TYPE_FOLDERS.Release;
const outDir = path.resolve(ROOT_DIR, "app/assets/images/news", folder);
fs.mkdirSync(outDir, { recursive: true });

const cardSvg = createSvg(CANVAS_W, CANVAS_H);

const cardOut = safeJoin(outDir, `${slug}.webp`);

await renderWebp(cardSvg, cardOut, CANVAS_W);

const md = `---
title: COMPAS ${version}
description: ${JSON.stringify(summary)}
date: ${isoDate}
type: Release
image: /news/${folder}/${slug}.webp
author: COMPAS Association
---

${body}

[Full release notes on GitHub](https://github.com/compas-dev/compas/releases/tag/v${version}){target="_blank" rel="noopener"}
`;

const newsDir = path.resolve(ROOT_DIR, "content/news", folder, isoDate.slice(0, 4));
fs.mkdirSync(newsDir, { recursive: true });
const mdOut = safeJoin(newsDir, `${slug}.md`);
fs.writeFileSync(mdOut, md, "utf8");
