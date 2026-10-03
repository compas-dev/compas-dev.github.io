// Turns a partner logo into a single-colour mask for the homepage logo wall.
//
// The wall draws every mark in the page's own ink through CSS `mask-image`, so a
// logo only needs a correct alpha channel: colour is discarded, transparent padding
// is trimmed, and the result is scaled to MASK_HEIGHT. Any colour variant of a
// logo works as a source (white-on-transparent is the usual one); a fully opaque
// dark-on-light logo works too. SVG sources are rasterized at high density first.
//
// Usage:
//   node scripts/logo-mask.mjs <name>=<source> [<name>=<source> ...]
//
// Writes public/logos/<name>.png and prints the `ratio` to put next to it in
// content/home.yml.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT_DIR, "public", "logos");
const MASK_HEIGHT = 96; // 2x the tallest rendered mark

const pairs = process.argv.slice(2);
if (!pairs.length) {
  console.error("Usage: node scripts/logo-mask.mjs <name>=<source> [...]");
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const pair of pairs) {
  const [name, src] = pair.split("=");
  // A logo without transparency (dark mark on a light ground) gets its shape
  // from inverted luminance instead of the alpha channel.
  const { isOpaque } = await sharp(src, { density: 600 }).stats();
  const alpha = isOpaque
    ? await sharp(src, { density: 600 }).flatten({ background: "#ffffff" }).greyscale().negate().png().toBuffer()
    : await sharp(src, { density: 600 }).ensureAlpha().extractChannel(3).png().toBuffer();
  const mask = await sharp(alpha).trim({ threshold: 10 }).resize({ height: MASK_HEIGHT }).toColourspace("b-w").png().toBuffer();
  const { width, height } = await sharp(mask).metadata();
  const out = path.join(OUT_DIR, `${name}.png`);
  await sharp({ create: { width, height, channels: 3, background: "#ffffff" } })
    .joinChannel(mask)
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log(`${name.padEnd(12)} ratio: ${(width / height).toFixed(2)}  ${(fs.statSync(out).size / 1024).toFixed(1)} KB`);
}
