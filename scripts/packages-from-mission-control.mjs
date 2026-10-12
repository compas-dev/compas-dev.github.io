// Seeds content/packages/*.yml from the repositories Mission Control tracks.
//
// The Packages page lists the packages that have a YAML file here; Mission Control's
// data.json adds the live facts (tier, discipline, latest release, Python versions,
// CAD integrations, dependencies) at build time. This script only creates files for
// repositories that do not have one yet, with the documentation link taken from the
// repository's GitHub homepage. It never overwrites a file, so curated descriptions,
// docs links and removals stay as the maintainers left them.
//
// Usage:
//   node scripts/packages-from-mission-control.mjs            create missing files
//   node scripts/packages-from-mission-control.mjs --dry-run  list what would be created
//
// Set GITHUB_TOKEN (for example `GITHUB_TOKEN=$(gh auth token)`) to avoid GitHub's
// unauthenticated rate limit of 60 requests per hour.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT_DIR, "content", "packages");
const DATA_URL = "https://compas.dev/mission-control/data.json";

const dryRun = process.argv.includes("--dry-run");
const token = process.env.GITHUB_TOKEN;

async function homepage(owner, name) {
  const headers = { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) };
  const res = await fetch(`https://api.github.com/repos/${owner}/${name}`, { headers });
  if (!res.ok) return null;
  const url = (await res.json()).homepage?.trim();
  // Docs sites are all served over HTTPS; some homepages were entered with http://.
  return url ? url.replace(/^http:\/\//, "https://") : null;
}

const data = await (await fetch(DATA_URL)).json();
const existing = new Set(fs.readdirSync(OUT_DIR).map((f) => path.basename(f, ".yml")));

let created = 0;
for (const repo of data.repos) {
  if (existing.has(repo.name)) continue;
  const docs = await homepage(repo.owner, repo.name);
  const lines = [`name: ${repo.name}`, `org: ${repo.owner}`, ...(docs ? [`docs: ${docs}`] : [])];
  if (dryRun) {
    console.log(`would create ${repo.name}.yml (${lines.slice(1).join(", ")})`);
  } else {
    fs.writeFileSync(path.join(OUT_DIR, `${repo.name}.yml`), lines.join("\n") + "\n");
    console.log(`created ${repo.name}.yml`);
  }
  created++;
}
console.log(`${created} ${dryRun ? "to create" : "created"}, ${existing.size} already present.`);
