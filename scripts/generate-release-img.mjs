import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const event = JSON.parse(fs.readFileSync(process.env.EVENT_PATH, "utf8"));
const p = event.client_payload;

const version = String(p.version).replace(/^v/i, "");
const isoDate = String(p.date).slice(0, 10);
const slug = `compas-${version}`;
const body = p.body || "Release notes coming soon.";

// font
const FONT_DIR = path.resolve(ROOT_DIR, "app/assets/fonts/chivo-mono");
const fontFiles = [path.resolve(FONT_DIR, "ChivoMono-Regular.ttf"), path.resolve(FONT_DIR, "ChivoMono-Light.ttf")];

// icon path
const iconPath = path.resolve(ROOT_DIR, "app/assets/images/compas_white.svg");
const iconSvg = fs.readFileSync(iconPath, "utf8");
const iconBase64 = Buffer.from(iconSvg).toString("base64");

// icon scale
const ICON_SCALE = 3.0;
const BASE_ICON_H = 300;

//image size
const CANVAS_W = 1280;
const CANVAS_H = 720;

function createSvg(canvasWidth, canvasHeight) {
  const iconWidth = Math.round(BASE_ICON_H * ICON_SCALE);
  const iconHeight = Math.round(BASE_ICON_H * ICON_SCALE);
  const iconX = Math.round((canvasWidth - iconWidth) / 2);
  const iconY = Math.round((canvasHeight - iconHeight) / 2);
  const textX = Math.round(canvasWidth / 2);
  const textY = (canvasHeight / 6) * 4.0;

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="${canvasHeight}" viewBox="0 0 ${canvasWidth} ${canvasHeight}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0092D2"/>
      <stop offset="100%" stop-color="#003a54"/>
    </linearGradient>
  </defs>
  <rect width="${canvasWidth}" height="${canvasHeight}" fill="url(#bg)"/>
  <image href="data:image/svg+xml;base64,${iconBase64}" x="${iconX}" y="${iconY}" width="${iconWidth}" height="${iconHeight}"/>
  <text x="${textX}" y="${textY}" text-anchor="middle"
        font-family="Chivo Mono" font-size="48" font-weight="300" fill="#ffffff">
    v${version}
  </text>
</svg>`.trim();
}

function renderPng(svg, outputPath, outputWidth) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: outputWidth },
    font: {
      fontFiles: fontFiles,
      loadSystemFonts: false,
      defaultFontFamily: "Chivo Mono",
    },
  });

  const pngData = resvg.render().asPng();
  fs.writeFileSync(outputPath, pngData);
}

const outDir = path.resolve(ROOT_DIR, "app/assets/images/news/releases");
fs.mkdirSync(outDir, { recursive: true });

const cardSvg = createSvg(CANVAS_W, CANVAS_H);

const cardPngOut = path.resolve(outDir, `${slug}.png`);

renderPng(cardSvg, cardPngOut, CANVAS_W);

const md = `---
title: COMPAS ${version}
description: New Release ${version}
date: ${isoDate}
type: Release
image: /news/releases/${slug}.png
author: COMPAS Association
featured: true
---

${body}
`;

const mdOut = path.resolve(ROOT_DIR, `content/news/${slug}.md`);
fs.mkdirSync(path.dirname(mdOut), { recursive: true });
fs.writeFileSync(mdOut, md, "utf8");
