import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";

const event = JSON.parse(fs.readFileSync(process.env.EVENT_PATH, "utf8"));
const p = event.client_payload;

const version = String(p.version).replace(/^v/i, "");
const isoDate = String(p.date).slice(0, 10);
const slug = `compas-${version}`;
const body = p.body || "Release notes coming soon.";

const iconPath = path.resolve("app/assets/images/compas_white.svg");
const iconSvg = fs.readFileSync(iconPath, "utf8");
const iconBase64 = Buffer.from(iconSvg).toString("base64");

// image size
const CANVAS_W = 1280;
const CANVAS_H = 720;

// icon size
const ICON_SCALE = 3.0;
const BASE_ICON_H = 300;
const BASE_ICON_W = 220;

const iconWidth = Math.round(BASE_ICON_H * ICON_SCALE);
const iconHeight = Math.round(BASE_ICON_H * ICON_SCALE);

// icon position
const iconX = Math.round((CANVAS_W - iconWidth) / 2);
const iconY = Math.round((CANVAS_H - iconHeight) / 2);

// text position
const textX = Math.round(CANVAS_W / 2);
const textY = (CANVAS_H / 4) * 3;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${CANVAS_W}" height="${CANVAS_H}" viewBox="0 0 ${CANVAS_W} ${CANVAS_H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0092D2"/>
      <stop offset="100%" stop-color="#003a54"/>
    </linearGradient>
  </defs>
  <rect width="${CANVAS_W}" height="${CANVAS_H}" fill="url(#bg)"/>
  <image href="data:image/svg+xml;base64,${iconBase64}" x="${iconX}" y="${iconY}" width="${iconWidth}" height="${iconHeight}"/>
  <text x="${textX}" y="${textY}" text-anchor="middle"
        font-family="Chivo Mono, monospace" font-size="64" font-weight="800" fill="#ffffff">
    v${version}
  </text>
</svg>`.trim();

const outDir = path.resolve("app/assets/images/news/releases");
fs.mkdirSync(outDir, { recursive: true });

const svgOut = path.resolve(outDir, `${slug}.svg`);
// fs.writeFileSync(svgOut, svg, "utf8");

const resvg = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } });
const pngData = resvg.render().asPng();
const pngOut = path.resolve(outDir, `${slug}.png`);
fs.writeFileSync(pngOut, pngData);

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

const mdOut = path.resolve(`content/news/${slug}.md`);
fs.mkdirSync(path.dirname(mdOut), { recursive: true });
fs.writeFileSync(mdOut, md, "utf8");
