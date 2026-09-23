// Converts source images and video into modern delivery formats before they enter the repo.
//
// Images  -> AVIF (primary) + WebP (fallback), capped at MAX_IMAGE_WIDTH.
// Video   -> AV1/WebM (primary) + H.264/MP4 (fallback) + AVIF poster, capped at MAX_VIDEO_WIDTH.
// GIF     -> video. A GIF is never a delivery format here; see DESIGN.md "The No-GIF Rule".
// SVG     -> copied untouched. Vector marks stay vector.
//
// Decoding is sharp-first, ImageMagick-second: `sharp` handles the common web formats, and
// anything it refuses (PSD, EPS, PDF, exotic TIFF) is flattened to a temporary PNG by `magick`
// and then re-enters the same encode path. EPS and PDF additionally need Ghostscript
// (brew install ghostscript); without it ImageMagick reports "gs: command not found".
//
// Runs are idempotent: an output newer than its source is skipped unless --force is passed.
//
// Usage:
//   node scripts/optimize-media.mjs <src> [dest]     convert a tree (dest defaults to <src>/../optimized)
//   node scripts/optimize-media.mjs <src> --dry-run  report what would happen, and the savings, without writing
//   node scripts/optimize-media.mjs <src> --force    re-encode even when outputs look current
//   node scripts/optimize-media.mjs <src> --only=png,mp4
//   node scripts/optimize-media.mjs --self-test      assert this script's own logic
//
// Requires ffmpeg on PATH (brew install ffmpeg) for anything that moves.
// Images go through `sharp` (already a dependency), falling back to ImageMagick (brew install imagemagick).

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const execFileAsync = promisify(execFile);

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const MAX_IMAGE_WIDTH = 2400; // enough for a 2x retina hero inside the 95rem container
const MAX_VIDEO_WIDTH = 1920;
const POSTER_WIDTH = 1600;

const AVIF_QUALITY = 50; // AVIF holds up far lower than JPEG; 50 is visually clean on photography
const WEBP_QUALITY = 80;
const AV1_CRF = 32;
const H264_CRF = 26;

const RASTER_IMAGE = new Set([".png", ".jpg", ".jpeg", ".tif", ".tiff", ".webp", ".avif", ".heic", ".psd", ".psb", ".bmp", ".eps", ".pdf"]);
// Formats sharp cannot decode, so they always take the ImageMagick path.
const NEEDS_MAGICK = new Set([".psd", ".psb", ".eps", ".pdf"]);
// ...and of those, the ones ImageMagick can only decode via Ghostscript.
const NEEDS_GHOSTSCRIPT = new Set([".eps", ".pdf"]);
// Formats a browser can actually render. Only these are eligible to be kept as-is when every
// modern candidate loses on size - a PSD or EPS must always be converted, however small it is.
const WEB_DELIVERABLE = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"]);
const VIDEO = new Set([".mp4", ".mov", ".m4v", ".webm", ".avi", ".mkv"]);
const ANIMATED = new Set([".gif"]);
const PASSTHROUGH = new Set([".svg"]);

// Formats we refuse to emit, with the reason, so the failure explains itself.
const REJECTED_OUTPUT = { ".gif": "GIF is not a delivery format - convert to AV1/WebM + H.264/MP4" };

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(value >= 100 ? 0 : 1)} ${units[unit]}`;
}

function classify(file) {
  const ext = path.extname(file).toLowerCase();
  if (PASSTHROUGH.has(ext)) return "passthrough";
  if (ANIMATED.has(ext)) return "animated";
  if (VIDEO.has(ext)) return "video";
  if (RASTER_IMAGE.has(ext)) return "image";
  return null;
}

// An output is current when it exists and is at least as new as its source.
// Video must produce every output; an image may legitimately produce only one format
// (or none, when the source already beats every modern candidate), so "any" is the test there.
function isCurrent(sourcePath, outputPaths, mode = "all") {
  if (!outputPaths.length) return false;
  const sourceMtime = fs.statSync(sourcePath).mtimeMs;
  const fresh = (outputPath) => fs.existsSync(outputPath) && fs.statSync(outputPath).mtimeMs >= sourceMtime;
  return mode === "any" ? outputPaths.some(fresh) : outputPaths.every(fresh);
}

function slugify(basename) {
  return basename
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

async function hasAudioStream(sourcePath) {
  const { stdout } = await execFileAsync("ffprobe", ["-v", "error", "-select_streams", "a", "-show_entries", "stream=codec_type", "-of", "csv=p=0", sourcePath]);
  return stdout.trim().length > 0;
}

// Photographs and flat graphics compress under opposite settings, and a logo re-encoded with
// photographic settings routinely lands BIGGER than its source PNG. Rather than guess the class,
// encode both ways, keep the smaller, and discard any candidate that fails to beat the source.
async function encodeCandidates(resized, destBase, ceiling) {
  const attempts = [
    { file: `${destBase}.avif`, run: (p) => p.avif({ quality: AVIF_QUALITY, effort: 6 }) },
    { file: `${destBase}.avif`, run: (p) => p.avif({ lossless: true, effort: 6 }) },
    { file: `${destBase}.webp`, run: (p) => p.webp({ quality: WEBP_QUALITY }) },
    { file: `${destBase}.webp`, run: (p) => p.webp({ lossless: true, effort: 6 }) },
  ];

  const best = new Map(); // file -> size
  for (const attempt of attempts) {
    const temp = `${attempt.file}.tmp`;
    try {
      await attempt.run(resized.clone()).toFile(temp);
    } catch {
      continue; // an encoder may refuse a given mode (e.g. lossless AVIF on some builds)
    }
    const size = fs.statSync(temp).size;
    const incumbent = best.get(attempt.file);
    if (incumbent === undefined || size < incumbent) {
      fs.renameSync(temp, attempt.file);
      best.set(attempt.file, size);
    } else {
      fs.unlinkSync(temp);
    }
  }

  // Never ship a "modern format" that costs more bytes than what it replaces.
  for (const [file, size] of [...best]) {
    if (size >= ceiling) {
      fs.unlinkSync(file);
      best.delete(file);
    }
  }
  return best;
}

let magickTempCounter = 0;

// sharp covers the common web formats. Everything else - layered PSD, EPS, PDF, exotic TIFF -
// gets flattened to a temporary PNG by ImageMagick and then rejoins the normal encode path,
// so there is exactly one set of quality rules regardless of what came in.
async function openImage(sourcePath) {
  const ext = path.extname(sourcePath).toLowerCase();

  if (!NEEDS_MAGICK.has(ext)) {
    try {
      const pipeline = sharp(sourcePath, { animated: false });
      await pipeline.metadata();
      return { pipeline: pipeline.rotate(), temp: null };
    } catch {
      // fall through to ImageMagick
    }
  }

  await ensureMagick(ext);
  const temp = path.join(os.tmpdir(), `optimize-media-${process.pid}-${magickTempCounter++}.png`);
  try {
    await execFileAsync("magick", ["-quiet", `${sourcePath}[0]`, "-flatten", "-colorspace", "sRGB", temp]);
  } catch (error) {
    if (/gs: command not found/i.test(error.stderr ?? "")) {
      throw new Error(`${path.basename(sourcePath)} needs Ghostscript to decode. Install it with: brew install ghostscript`);
    }
    throw new Error(`ImageMagick could not decode ${path.basename(sourcePath)}: ${(error.stderr ?? error.message).trim().split("\n")[0]}`);
  }
  return { pipeline: sharp(temp).rotate(), temp };
}

async function convertImage(sourcePath, destBase, { dryRun }) {
  const projected = [`${destBase}.avif`, `${destBase}.webp`];
  if (dryRun) return projected;

  const { pipeline, temp } = await openImage(sourcePath);
  try {
    return await encodeFrom(pipeline, sourcePath, destBase);
  } finally {
    if (temp && fs.existsSync(temp)) fs.unlinkSync(temp);
  }
}

async function encodeFrom(pipeline, sourcePath, destBase) {
  const { width } = await pipeline.metadata();
  const resized = width && width > MAX_IMAGE_WIDTH ? pipeline.resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true }) : pipeline;

  const sourceSize = fs.statSync(sourcePath).size;
  // A source we could never serve (PSD, EPS, PDF) has no "keep the original" option,
  // so its candidates compete against no ceiling at all.
  const ceiling = WEB_DELIVERABLE.has(path.extname(sourcePath).toLowerCase()) ? sourceSize : Infinity;
  const best = await encodeCandidates(resized, destBase, ceiling);

  if (best.size > 0) return [...best.keys()];

  // Every modern candidate lost to the source. That is a real answer for small flat marks:
  // keep the original bytes rather than inflating them, and let the caller see it happened.
  const fallback = `${destBase}${path.extname(sourcePath).toLowerCase()}`;
  fs.copyFileSync(sourcePath, fallback);
  return [fallback];
}

async function convertVideo(sourcePath, destBase, { dryRun, silent }) {
  const outputs = [`${destBase}.webm`, `${destBase}.mp4`, `${destBase}-poster.avif`];
  if (dryRun) return outputs;

  const keepAudio = !silent && (await hasAudioStream(sourcePath));
  const scale = `scale='min(${MAX_VIDEO_WIDTH},iw)':-2:flags=lanczos`;

  const audioWebm = keepAudio ? ["-c:a", "libopus", "-b:a", "96k"] : ["-an"];
  const audioMp4 = keepAudio ? ["-c:a", "aac", "-b:a", "128k"] : ["-an"];

  await execFileAsync("ffmpeg", [
    // prettier-ignore
    "-y", "-v", "error", "-i", sourcePath,
    "-vf", scale,
    "-c:v", "libsvtav1", "-crf", String(AV1_CRF), "-preset", "6", "-pix_fmt", "yuv420p10le",
    ...audioWebm,
    outputs[0],
  ]);

  await execFileAsync("ffmpeg", [
    // prettier-ignore
    "-y", "-v", "error", "-i", sourcePath,
    "-vf", scale,
    "-c:v", "libx264", "-crf", String(H264_CRF), "-preset", "slow", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    ...audioMp4,
    outputs[1],
  ]);

  await execFileAsync("ffmpeg", [
    // prettier-ignore
    "-y", "-v", "error", "-i", sourcePath,
    "-vf", `scale='min(${POSTER_WIDTH},iw)':-2:flags=lanczos`,
    "-frames:v", "1",
    outputs[2],
  ]);

  return outputs;
}

async function ensureMagick(ext) {
  try {
    await execFileAsync("magick", ["-version"]);
  } catch {
    throw new Error("ImageMagick not found on PATH. Install it with: brew install imagemagick");
  }
  if (NEEDS_GHOSTSCRIPT.has(ext)) {
    try {
      await execFileAsync("gs", ["--version"]);
    } catch {
      throw new Error(`${ext} decoding needs Ghostscript. Install it with: brew install ghostscript`);
    }
  }
}

async function ensureFfmpeg() {
  try {
    await execFileAsync("ffmpeg", ["-version"]);
  } catch {
    throw new Error("ffmpeg not found on PATH. Install it with: brew install ffmpeg");
  }
}

function parseArgs(argv) {
  const positional = [];
  const flags = { dryRun: false, force: false, only: null, silent: false };
  for (const arg of argv) {
    if (arg === "--dry-run") flags.dryRun = true;
    else if (arg === "--force") flags.force = true;
    else if (arg === "--silent") flags.silent = true;
    else if (arg.startsWith("--only=")) flags.only = new Set(arg.slice("--only=".length).split(",").filter(Boolean).map((e) => (e.startsWith(".") ? e : `.${e}`).toLowerCase()));
    else if (arg.startsWith("--")) throw new Error(`Unknown flag: ${arg}`);
    else positional.push(arg);
  }
  return { positional, flags };
}

async function main() {
  const argv = process.argv.slice(2);

  if (argv.includes("--self-test")) return selfTest();

  const { positional, flags } = parseArgs(argv);
  if (!positional.length) {
    console.error("Usage: node scripts/optimize-media.mjs <src> [dest] [--dry-run] [--force] [--only=png,mp4] [--silent]");
    process.exitCode = 1;
    return;
  }

  const srcDir = path.resolve(ROOT_DIR, positional[0]);
  const destDir = path.resolve(ROOT_DIR, positional[1] ?? path.join(srcDir, "..", "optimized"));

  if (!fs.existsSync(srcDir)) throw new Error(`Source directory does not exist: ${srcDir}`);
  if (destDir.startsWith(srcDir + path.sep)) throw new Error("Destination must not sit inside the source tree");

  const needsFfmpeg = walk(srcDir).some((f) => ["video", "animated"].includes(classify(f)));
  if (needsFfmpeg && !flags.dryRun) await ensureFfmpeg();

  const files = walk(srcDir).filter((file) => {
    const kind = classify(file);
    if (!kind) return false;
    if (flags.only && !flags.only.has(path.extname(file).toLowerCase())) return false;
    return true;
  });

  let sourceBytes = 0;
  let outputBytes = 0;
  let converted = 0;
  let skipped = 0;

  for (const file of files) {
    const kind = classify(file);
    const relative = path.relative(srcDir, file);
    const outDir = path.join(destDir, path.dirname(relative));
    const base = slugify(path.basename(file, path.extname(file)));
    const destBase = path.join(outDir, base);
    const sourceSize = fs.statSync(file).size;

    if (!flags.dryRun) fs.mkdirSync(outDir, { recursive: true });

    if (kind === "passthrough") {
      const target = path.join(outDir, `${base}${path.extname(file).toLowerCase()}`);
      if (!flags.force && isCurrent(file, [target])) {
        skipped += 1;
        continue;
      }
      if (!flags.dryRun) fs.copyFileSync(file, target);
      sourceBytes += sourceSize;
      outputBytes += sourceSize;
      converted += 1;
      console.log(`  copy   ${relative}`);
      continue;
    }

    const projected =
      kind === "image"
        ? [`${destBase}.avif`, `${destBase}.webp`, `${destBase}${path.extname(file).toLowerCase()}`]
        : [`${destBase}.webm`, `${destBase}.mp4`, `${destBase}-poster.avif`];

    if (!flags.force && isCurrent(file, projected, kind === "image" ? "any" : "all")) {
      skipped += 1;
      continue;
    }

    const outputs = kind === "image" ? await convertImage(file, destBase, flags) : await convertVideo(file, destBase, flags);
    const sizes = flags.dryRun ? [] : outputs.map((out) => (fs.existsSync(out) ? fs.statSync(out).size : 0));

    // A browser is served one image format, but a <video> ships its whole fallback chain.
    // Count what a single visitor actually downloads: the best image, or all of the video outputs.
    const deliveredBytes = flags.dryRun ? 0 : kind === "image" ? Math.min(...sizes) : sizes.reduce((total, size) => total + size, 0);

    sourceBytes += sourceSize;
    outputBytes += deliveredBytes;
    converted += 1;

    const formats = outputs.map((out) => path.extname(out).slice(1)).join("+");
    const delta = Math.round((1 - deliveredBytes / sourceSize) * 100);
    const savings = flags.dryRun ? "" : ` -> ${formatBytes(deliveredBytes)} ${formats} (${delta >= 0 ? `${delta}% smaller` : "source kept, already optimal"})`;
    console.log(`  ${kind.padEnd(6)} ${relative} ${formatBytes(sourceSize)}${savings}`);
  }

  console.log("");
  console.log(`${flags.dryRun ? "Would convert" : "Converted"} ${converted} file(s), skipped ${skipped} already current.`);
  if (!flags.dryRun && sourceBytes > 0) {
    console.log(`${formatBytes(sourceBytes)} -> ${formatBytes(outputBytes)} (${Math.round((1 - outputBytes / sourceBytes) * 100)}% smaller overall)`);
    console.log(`Output: ${path.relative(ROOT_DIR, destDir)}`);
  }
}

function selfTest() {
  assert.equal(classify("a.PNG"), "image");
  assert.equal(classify("a.gif"), "animated");
  assert.equal(classify("a.MP4"), "video");
  assert.equal(classify("a.svg"), "passthrough");
  assert.equal(classify("a.txt"), null);
  assert.equal(classify("Semiramis_all_steps.gif"), "animated");
  assert.equal(classify("banner-devday-2025.psd"), "image");
  assert.equal(classify("_BRG_logo_white.eps"), "image");

  // Decoder routing: sharp handles the web formats, ImageMagick picks up the rest.
  assert.ok(NEEDS_MAGICK.has(".psd") && NEEDS_MAGICK.has(".eps") && NEEDS_MAGICK.has(".pdf"));
  assert.ok(!NEEDS_MAGICK.has(".png") && !NEEDS_MAGICK.has(".jpg"));
  assert.ok(NEEDS_GHOSTSCRIPT.has(".eps") && NEEDS_GHOSTSCRIPT.has(".pdf"));
  assert.ok(!NEEDS_GHOSTSCRIPT.has(".psd"), "PSD decodes without Ghostscript");

  // A source the browser cannot render must never be "kept as-is" on a size tie.
  assert.ok(!WEB_DELIVERABLE.has(".psd") && !WEB_DELIVERABLE.has(".eps") && !WEB_DELIVERABLE.has(".tiff"));
  assert.ok(WEB_DELIVERABLE.has(".png") && WEB_DELIVERABLE.has(".jpg"));

  assert.equal(slugify("Semiramis_all_steps"), "semiramis-all-steps");
  assert.equal(slugify("HiLo - NEST2"), "hilo-nest2");
  assert.equal(slugify("rdk$0400-0400-E587D1C7"), "rdk-0400-0400-e587d1c7");
  assert.equal(slugify("design++"), "design");

  assert.equal(formatBytes(512), "512 B");
  assert.equal(formatBytes(60283513), "57.5 MB");

  const parsed = parseArgs(["src", "dest", "--dry-run", "--only=png,mp4"]);
  assert.deepEqual(parsed.positional, ["src", "dest"]);
  assert.equal(parsed.flags.dryRun, true);
  assert.ok(parsed.flags.only.has(".png"));
  assert.ok(parsed.flags.only.has(".mp4"));
  assert.throws(() => parseArgs(["--nope"]), /Unknown flag/);

  assert.ok(REJECTED_OUTPUT[".gif"], "GIF must carry a rejection reason");

  console.log("optimize-media self-test: all assertions passed");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
