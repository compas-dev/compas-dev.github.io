---
version: 1
slug: "app-pages-packages-vue"
primary_target: "app/pages/packages/index.vue"
related_targets: ["app/pages/packages/[name].vue"]
---

# Surface brief: Packages (/packages and /packages/<name>)

Mode: Read. Primary visitor: a researcher (often a PhD student) with a concrete problem who needs to know which packages to combine and how; the page also serves anyone checking how the pieces fit together. Curious students and practitioners are served by outcome-first pages elsewhere, not here.

Audience and job: AEC researchers and practitioners deciding whether COMPAS covers their discipline and fits their toolchain; existing users looking up a package. They need: what exists, how it fits together, what is current, how to install it.

Content and data: pathways in `content/pathways.yml` (goal, summary, packages in order with one-line roles, built projects that combined them), maintainer-reviewed. Then curated `content/packages/*.yml` (one per package; maintainers decide what appears, and may override description or docs link) enriched at build time by Mission Control's `data.json` (tier, category, latest release and date, Python versions, Rhino/Grasshopper/Blender support, ecosystem dependencies). All 73 tracked repositories; archived ones behind a toggle. Public signals: latest release and date, host and Python support only. No CI, no issue counts, no stars.

Constraints: established COMPAS world (DESIGN.md), no host filters (discipline filters only), Mission Control stays the maintainer dashboard and is linked.

## Direction contract

THESIS: Start from what you want to do. Each pathway is a goal in plain words, the packages to combine in the order they come into play, and built work that combined them; the full core-first dependency stack follows for those who want the whole map. Refuses both the undifferentiated card grid and a stack-only index that only maintainers can read.

OWN-WORLD: COMPAS world unchanged: paper ground, slate hairlines, one blue as the trace and focus signal, uppercase Roboto Mono tier names, package names as calm mono identifiers (not uppercased), Roboto metadata. Bands are hairline-ruled rows, not boxes; chips use the house 6px corner.

STORY: The visitor understands the layering at a glance, filters to their discipline, hovers or focuses a package to see what it builds on and what builds on it, and opens its page for install, version, platforms and docs.

FIRST VIEWPORT: Left-aligned title and lede, then the list of goals (three columns on desktop) as jump links, plus "Or browse all packages". Each pathway section: goal heading, summary, a numbered rail of package chips with their roles, a combined install line; projects built that way on the right.

FORM: Dependency Stack, core first (position 1 on the ordered list, steered by the user from the dealt hand). Seed key e228f65d. Signature interaction: trace on hover/focus, with dependencies and dependents highlighted in blue and the rest dimmed. Dev tooling is a separate section below a rule.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
