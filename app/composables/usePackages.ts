// The Packages page joins two sources: content/packages/*.yml decides which packages are
// listed (and may override a description or docs link), and Mission Control's data.json
// supplies the live facts. data.json is fetched when the page is rendered, so on the
// prerendered site it is as fresh as the last deploy.

const MISSION_CONTROL = "https://compas.dev/mission-control/";

// Read from the core outwards: each tier builds on the ones above it. Dev tooling is
// listed in a section of its own, after the stack.
export const PACKAGE_TIERS = [
  { id: "core", name: "Core", role: "The core library of the framework" },
  { id: "foundation", name: "Foundation", role: "Geometry and data libraries" },
  { id: "domain", name: "Domain extensions", role: "Packages for a discipline" },
  { id: "visualizers", name: "Visualizers", role: "Viewers, plotters and notebooks" },
  { id: "apps", name: "Applications", role: "End-user tools" },
] as const;

export type PackageTier = (typeof PACKAGE_TIERS)[number]["id"] | "tooling";

const DISCIPLINES: Record<string, string> = {
  core: "Core",
  geometry: "Geometry",
  fabrication: "Fabrication",
  timber: "Timber",
  structures: "Structures",
  fea: "FEA",
  viz: "Visualization",
  xr: "XR",
  ai: "AI",
  acoustics: "Acoustics",
  tooling: "Tooling",
  template: "Templates",
};
export const disciplineLabel = (id: string) => DISCIPLINES[id] ?? id;

export interface Package {
  name: string;
  org: string;
  repoUrl: string;
  docs?: string;
  description: string;
  tier: PackageTier;
  discipline: string;
  archived: boolean;
  install?: { registry: "pypi" | "npm"; command: string; url: string };
  release?: { version: string; date?: string };
  python: string[];
  integrations: string[];
  dependsOn: string[];
  usedBy: string[];
  includes: { name: string; description: string }[];
  missionControlUrl: string;
}

interface MissionControlRepo {
  name: string;
  owner: string;
  url: string;
  category?: string;
  tier?: string;
  status?: string;
  description?: string;
  distributions?: { registry: string; name: string; version?: string; date?: string; url?: string }[];
  release?: { registry_version?: string; registry_date?: string; github_tag?: string; github_date?: string } | null;
  packaging?: { python_versions?: string[] | null; hosts?: { rhino?: boolean; ghpython?: boolean; blender?: boolean } | null } | null;
  ecosystem_deps?: string[];
}

function release(repo?: MissionControlRepo) {
  const r = repo?.release;
  if (r?.registry_version) return { version: r.registry_version, date: r.registry_date };
  if (r?.github_tag) return { version: r.github_tag.replace(/^v/, ""), date: r.github_date };
  return undefined;
}

function install(repo?: MissionControlRepo): Package["install"] {
  const pypi = repo?.distributions?.find((d) => d.registry === "pypi");
  if (pypi) return { registry: "pypi", command: `pip install ${pypi.name}`, url: pypi.url ?? `https://pypi.org/project/${pypi.name}/` };
  const npm = repo?.distributions?.find((d) => d.registry === "npm");
  if (npm) return { registry: "npm", command: `npm install ${npm.name}`, url: npm.url ?? `https://www.npmjs.com/package/${npm.name}` };
  return undefined;
}

export const usePackages = () =>
  useAsyncData("packages", async () => {
    const [listed, data] = await Promise.all([
      queryCollection("packages").all(),
      $fetch<{ generated_at?: string; repos: MissionControlRepo[] }>(`${MISSION_CONTROL}data.json`).catch(() => null),
    ]);

    // Without Mission Control there is no tier to place a package in, and a stack with
    // every package filed under one tier would be wrong rather than incomplete. Fail the
    // static build instead of publishing that; in development the page says so instead.
    if (!data && import.meta.prerender) {
      throw createError({ statusCode: 503, statusMessage: `Could not load ${MISSION_CONTROL}data.json`, fatal: true });
    }

    const tracked = new Map((data?.repos ?? []).map((r) => [r.name, r]));
    const names = new Set(listed.map((p) => p.name));

    const packages: Package[] = listed.map((p) => {
      const repo = tracked.get(p.name);
      const hosts = repo?.packaging?.hosts;
      const tier = (repo?.tier as PackageTier) ?? "domain";
      return {
        name: p.name,
        org: p.org,
        repoUrl: repo?.url ?? `https://github.com/${p.org}/${p.name}`,
        docs: p.docs,
        description: p.description ?? repo?.description ?? "",
        tier,
        discipline: repo?.category ?? (tier === "tooling" ? "tooling" : "other"),
        archived: repo?.status === "archived",
        install: install(repo),
        release: release(repo),
        python: repo?.packaging?.python_versions ?? [],
        integrations: [hosts?.rhino && "Rhino", hosts?.ghpython && "Grasshopper", hosts?.blender && "Blender"].filter(Boolean) as string[],
        // Only links to packages that are listed here, so every name on the page goes somewhere.
        dependsOn: (repo?.ecosystem_deps ?? []).filter((d) => names.has(d)),
        usedBy: [],
        includes: p.includes ?? [],
        missionControlUrl: `${MISSION_CONTROL}#${p.name}`,
      };
    });

    const byName = new Map(packages.map((p) => [p.name, p]));
    for (const p of packages) for (const d of p.dependsOn) byName.get(d)?.usedBy.push(p.name);
    for (const p of packages) p.usedBy.sort();

    return { packages: packages.sort((a, b) => a.name.localeCompare(b.name)), generatedAt: data?.generated_at ?? null, live: Boolean(data) };
  });

// "18 Jun 2026", the same on the server and in the browser.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function formatPackageDate(value?: string) {
  const m = value?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : "";
}

// A release counts as new for 30 days, measured from the Mission Control snapshot
// (generatedAt) rather than the visitor's clock, so server and browser agree.
export function isNewRelease(release?: { date?: string }, generatedAt?: string | null) {
  if (!release?.date || !generatedAt) return false;
  const age = Date.parse(generatedAt) - Date.parse(release.date);
  return age >= 0 && age <= 30 * 86_400_000;
}

// "3.9 – 3.13" for a contiguous run, otherwise the list.
export function formatPythonVersions(versions: string[]) {
  if (!versions.length) return "";
  const minor = versions.map((v) => Number(v.split(".")[1])).sort((a, b) => a - b);
  const contiguous = minor.every((m, i) => i === 0 || m === minor[i - 1]! + 1);
  return contiguous && minor.length > 1 ? `3.${minor[0]} – 3.${minor.at(-1)}` : minor.map((m) => `3.${m}`).join(", ");
}

// Pathways (content/pathways.yml) with their packages and projects resolved. A step whose
// package is not listed, or a project slug with no page, is dropped rather than linked.
export const usePathways = () =>
  useAsyncData("pathways", async () => {
    const [doc, projects] = await Promise.all([
      queryCollection("pathways").first(),
      queryCollection("projects").select("path", "title", "place", "year", "image", "alt").all(),
    ]);
    const bySlug = new Map(projects.map((p) => [p.path.replace(/^\/projects\//, ""), p]));
    return (doc?.items ?? []).map((item) => ({
      ...item,
      // The schema's default for `projects` is not applied to stored data, so a pathway
      // that omits it comes back without the field.
      projects: (item.projects ?? []).map((slug) => bySlug.get(slug)).filter((p): p is NonNullable<typeof p> => Boolean(p)),
    }));
  });
