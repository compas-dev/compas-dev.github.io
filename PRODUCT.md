# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three confirmed audiences, in priority order:

1. **AEC researchers and practitioners** — the primary audience, treated as one group. Researchers and PhD students in AEC labs who need an extensible, citable framework for building research tools; and architects, engineers, and computational designers in practice or at technology companies evaluating whether COMPAS fits their existing toolchain. They arrive already working inside Rhino/Grasshopper, Blender, Python notebooks, or a production pipeline, and are deciding whether to build on COMPAS.
2. **Association prospects** — institutions, firms, and individuals who might join or fund the COMPAS Association. Also a primary audience, named alongside the first group rather than behind it. They need to see that the project is governed, durable, and worth backing, and they need a signup path that actually works.
3. **Existing COMPAS users** doing reference lookup in the docs.

## Product Purpose

COMPAS is a free, open source, cross-platform Python framework for computation in Architecture, Engineering and Construction. It gives AEC practitioners and researchers a general-purpose core library (geometry, data models, serialization, interoperability) plus process-specific extension packages, so design, analysis, and fabrication logic can be written once and run across Rhino/Grasshopper, Blender, Jupyter, servers, cloud pipelines, and XR.

compas.dev is the project's public front door: it carries the case for the framework, the documentation, the package index, the news, and the Association.

**What a successful visit produces**, in confirmed priority order:

1. The visitor leaves convinced COMPAS is credible — real, maintained, and used by serious people. Evaluation and trust come before conversion.
2. The visitor installs it and runs a first script.
3. The visitor joins or contributes — Association membership, working groups, GitHub.
4. The visitor finds a specific answer in the docs.

Credibility is the top job. This ranking is the site's operating priority, not a description of traffic volume.

## Positioning

An open, transparent framework that gives users **full control of their data and workflows**, with exchange across platforms rather than inside one vendor's ecosystem. The mechanism a neighboring product could not truthfully copy: a general-purpose core library with process-specific add-ons that bridges disciplines *and* their separate software ecosystems, under a permissive open source licence, with the continued availability of that licence guaranteed by an independent public benefit association rather than by a company's roadmap.

## Operating Context

Users work inside existing CAD and computational environments, not in a COMPAS-only application. Confirmed integration surface: Rhino, Grasshopper, Blender, Jupyter Notebooks, Unity, ROS/MoveIt, Revit/IFC, cadwork 3D. Installation happens through conda and pip, typically into a per-project environment.

Evaluation is cross-referential: people arrive from the GitHub organisation, the community forum at forum.compas-framework.org, academic publications, conference talks, and workshops, and they check the project's activity and governance before committing. Work that changes the site should assume the visitor has already seen, or will soon see, the GitHub org and the forum.

The project also runs public events that drive traffic in bursts: the General Assembly, Developer Day, industry days, and meetups.

## Capabilities and Constraints

**Confirmed functionality of the site:** marketing home page; documentation section (Nuxt Content, file-based, with a shadow content tree for platform-specific installation pages); a packages index: per-package YAML specs decide what is listed, and Mission Control's data.json adds tiers, releases, platform support and dependencies at build time; a news/release-notes section; an Association page covering mission, board, and working groups; light and dark themes.

**Structural authority.** The current implementation and the Figma sketches in `__temp/_stuff_for_website/figma-sketches/` are the authority on structure and information architecture. Every other document in `__temp` — the Webflow-era briefs, table of contents, meeting minutes, and content drafts — is a source of content, context, and ideas only. Nothing in that material is a mandate to restructure. This is a standing instruction from the maintainers, not an inference.

Where the two authorities conflict, **the shipped implementation wins.** Specifically: top-level navigation is **Docs / Packages / Association / News / Forum** as defined in `content/navigation.yml`. The Figma sketches show a different nav (Get Started / Ecosystem / Resources / Community / News); that version is superseded and must not be reintroduced. The sketches remain authoritative for page-level layout and patterns — the two-line uppercase hero with the second line in brand blue, the `pip install compas` pill beside the primary CTA, the logo wall, the Rhino/Blender/Python "Choose Your Path" installation selector, the two-level filtered ecosystem grid, and the card-grid news index.

**Mission Control** (`https://compas.dev/mission-control`) is an existing, live ecosystem dashboard that must be brought into the site. It is a separate Vite single-page app with its own design language — Space Grotesk and JetBrains Mono, a teal `#1fb6c9` accent, its own light/dark tokens — and it surfaces repositories, release lifecycle and roadmap phases, CI health, stars, package-manager and registry presence, dependency relationships, ecosystem categories, and learning materials. It is the single richest piece of "this project is alive and maintained" proof the project owns. Integrating it means reconciling two design languages, not just adding a nav link.

**Association membership signup must be automated.** It currently runs on a Google Form (`https://forms.gle/W5cWw5LCWzbmCXm69`). The confirmed stack for the replacement is **MailerLite** (email, newsletter, onboarding sequences; already chosen over Mailchimp) and **InvoiceNinja** (membership invoicing and payment). Building that flow is in scope.

**Promotion badges.** `https://compas.dev/badge.svg` and `https://compas.dev/badge-flat.svg` are live, self-hosted "made with COMPAS" badges in brand blue `#0092d2`, carrying the COMPAS compass mark. Both are assets the project wants to actively promote so users can mark their own repositories and project pages. Note that the homepage currently promotes a third-party `img.shields.io` badge instead; the self-hosted pair supersedes it. Neither badge is served from this repository, so they come from the currently deployed site.

**Media must ship in modern formats.** No raster image or video enters the repository in its source form. This is a standing requirement, not a per-task optimization.

- **Images** → AVIF primary, WebP fallback, capped at 2400px. Encoded with `sharp` (already a dependency).
- **Video** → AV1/WebM primary, H.264/MP4 fallback, capped at 1920px, `+faststart`, with an AVIF poster frame. Encoded with `ffmpeg`.
- **GIF is not a delivery format.** Animated sources become video. The archive holds a 57 MB, 33-frame GIF that converts to 1.06 MB of AV1 — a 98% reduction.
- **Logos** prefer SVG. Five partners (BRG, ETH, ITA, NCCR, VUB) ship EPS/PDF vector that should be converted rather than rasterized; the other ten are raster-only and go through the image path.
- **Never inflate.** Flat marks re-encoded with photographic settings routinely land larger than their source PNG. Any candidate that fails to beat the source is discarded and the source kept.

`scripts/optimize-media.mjs` implements this (`npm run optimize:media <src> [dest]`, with `--dry-run`, `--force`, `--only=`, and `--self-test`). It is idempotent and safe to re-run. `@nuxt/image` is configured to negotiate AVIF → WebP → source at delivery, and `scripts/generate-release-img.mjs` already emits WebP.

**Tooling state:**

| Tool | Status | Role |
|---|---|---|
| `ffmpeg` 8.0.1 | installed | All video and animation; libsvtav1 (AV1), libx264, libvpx-vp9, AVIF muxer |
| `sharp` | dependency | Primary image decoder and AVIF/WebP encoder |
| `magick` 7.1.2 | installed | Fallback decoder for anything `sharp` refuses — layered PSD, exotic TIFF |
| `gs` (Ghostscript) | **missing** | Required by ImageMagick to read EPS and PDF |

Decoding is sharp-first, ImageMagick-second: whatever `sharp` cannot open is flattened to a temporary PNG by `magick` and rejoins the same encode path, so one set of quality rules covers every input. This unlocked the 26 MB layered Developer Day banner PSD, which converts to 171 KB of AVIF at full 2160×1080.

**Ghostscript is the one remaining gap.** Without it, the EPS and PDF vector originals from BRG, ETH, ITA, NCCR and VUB cannot be read at all; the script fails on them with an explicit install instruction rather than a cryptic delegate error. `brew install ghostscript` unblocks reading them — but note that ImageMagick *rasterizes* EPS/PDF. Producing true SVG from those originals needs a vector converter (`inkscape`, `pdf2svg`, or `mutool`), none of which is installed.

The incoming archive is ~707 MB, dominated by six Semiramis MP4s (~490 MB) and that GIF. None of it is in the repository yet — it must go through the pipeline on the way in.

**Technical constraints:** Nuxt 4 with Nuxt UI 4, Tailwind CSS 4, and Nuxt Content 3. Typography is served through Nuxt Fonts / Google Fonts. Code samples render through Shiki. Icons come from Heroicons, Lucide, and Simple Icons via Nuxt Icon. Content lives in `content/` as Markdown and YAML and is authored by maintainers, so page structures must stay drivable from those files rather than hardcoded in components.

**Terminology:** "framework" for COMPAS itself, "core library" for `compas`, "core extensions" for the geometry-backend packages (`compas_occ`, `compas_libigl`, `compas_cgal`, `compas_gmsh`), "extensions" for domain packages, split into official (Association-maintained) and community, "UI integrations" for the CAD bindings, "dev tools" for the development tooling, and "the Association" for the legal entity. AEC means Architecture, Engineering and Construction.

**Explicitly undecided / in progress:**

- The documentation set is scaffolded but largely unwritten — several overview and feature pages contain empty headings. `app/pages/resources.vue` is an empty stub. Depth of docs content is not a fixed constraint; it is a known gap the maintainers are filling.
- Board portraits are referenced from `content/association.yml` as `/board-of-directors/...` but live in `app/assets/images/board-of-directors/`; `public/` holds only a favicon and robots.txt.
- More content and assets will be supplied by the maintainers immediately after this bootstrap. Absence of a fact in this record today does not mean the fact is unavailable; ask before inventing.

## Brand Commitments

- Name: **COMPAS**. The legal entity is the **COMPAS Association**.
- Descriptor (tagline): "Computation in AEC made simple" (replaced "The Progressive Python Framework for AEC" in Nov 2026).
- Stated slogan: "Empowering the construction industry through innovative technology."
- Stated mission: to revolutionize the AEC industries by providing tools and frameworks that enhance collaboration, efficiency, and sustainability.
- Incumbent identity in code: primary `#0092D2`, secondary `#294552` (inverting to white in dark theme), Roboto for body, Roboto Mono for headings set uppercase at weight 800. Recorded as the current implemented state, not as a binding constraint — no visual direction was pinned during init.
- Social presence: GitHub `compas-dev`, X `@compas_dev`, LinkedIn `compas-association`. The community forum is at forum.compas-framework.org.
- **"Made with COMPAS" badges** at `compas.dev/badge.svg` (rounded, gradient) and `compas.dev/badge-flat.svg` (flat, uppercase). Self-hosted, brand blue, carrying the compass mark. The project wants these promoted so users can mark their own repositories.

## Evidence on Hand

All of the following are confirmed by the maintainers as real and cleared for use on the site.

**Institutional proof**

- **Partner and supporter logos** — 15 organisations, files in `__temp/docs/PartnerLogos/`: ADR, BFH, BRG, CME, CRCL, DBT, Delft, ETH, GKR, ITA, Lund, NCCR, VUB, VYZN, design++.
- **Association member institutions**, named in the Webflow-era TOC: Block Research Group (ETH Zurich), Dept. of Architecture & Built Environment (Lund University), Design++ (ETH Zurich), Institute of Technology in Architecture (ETH Zurich), Digital Building Technologies (ETH Zurich), Gramazio Kohler Research (ETH Zurich), Concrete Structures and Bridge Design, NCCR Digital Fabrication.
- **"Trusted by" list** — BRG, GKR, TUM, VAULTED, Terrestrial, vyzn, ZHA-CODE. Publishable as an accurate claim of real use across research institutions, AEC professionals, and technology start-ups.

**Built projects — real, published, with public references**

dfab House (dfabhouse.ch), HiLo, Striatus, KnitCandela, KnitNervi, Phoenix (all brg.ethz.ch), Semiramis, MeshMould (gramaziokohler.arch.ethz.ch). These replace the `placehold.co` "madewithcompas" stubs currently on the homepage.

**Project imagery and media** — `__temp/_stuff_for_website/docs/Visuals/`, roughly 50 files:

- Photography: HiLo at NEST (5 frames), KnitCandela (5), Striatus, Phoenix (4), timber (3), bricks, plants, roof, drone, AR and AR-device, community, Developer Day (2), a Chen Kasirer portrait.
- Screenshots of the tools in use: Blender, Jupyter notebook, COMPAS docs.
- **Semiramis as a full media set** — `.3dm`, `.obj`, `.stl` and `.mtl` 3D models plus six video files and an assembly-sequence GIF. This is the only asset that supports a live 3D or motion hero, and the Webflow-era hero plan specifically called for it.
- Event artwork: Developer Day 2025 banner (PNG and layered PSD).

**Association facts and board photography** — founded 1 March 2023 in Zurich, Switzerland, as an independent public benefit organisation. Seven named board members with portraits in `app/assets/images/board-of-directors/`: Tom Van Mele (President), Gonzalo Casas (Vice President), Romana Rust, Chen Kasirer, Li Chen (Finance Officer), Daniela Mitterberger, Kathrin Dörfler. Seven-point mission and the working-group structure are current, in `content/association.yml`.

**Membership tiers — current and confirmed:**

| Tier | Fee |
|---|---|
| Students | CHF 10 / year |
| Natural persons | CHF 100 / year |
| Organizations | CHF 1000 / year |

Three tiers, in Swiss francs. This supersedes the five-tier euro structure in the Webflow-era TOC, which must not be used. Individual members have voting rights. The live Google Form (`https://forms.gle/W5cWw5LCWzbmCXm69`) reflects these tiers correctly and is the functional reference for the signup flow that MailerLite and InvoiceNinja will replace.

**Package records** — nine per-package YAML specs in `content/packages/` (compas, compas_blender, compas_cgal, compas_ghpython, compas_gmsh, compas_libigl, compas_occ, compas_rhino, compas_viewer) with real repo, licence, and docs links. The wider ecosystem named across the source material includes compas_fab, compas_robots, compas_rrc, compas_fea2, compas_slicer, compas_timber, compas_cadwork, compas_fd, compas_ifc, compas_model, compas_cem, compas_notebook, compas_tna, compas_tno, compas_cra, compas_dr.

**Promotion assets** — the two self-hosted badges, and the graphics repository at `github.com/compas-dev/compas-graphics`.

**Design references** — five Figma sketch PDFs in `__temp/_stuff_for_website/figma-sketches/` (structural authority, see Capabilities) and two introductory presentations in `__temp/_stuff_for_website/presentations/`.

**Testimonials — cleared for publication.** Two attributed quotes, confirmed by the maintainers as given for use on the site:

> "At MESH, we create robotic solutions for rebar/construction industry. The COMPAS framework provides us with a powerful platform for developing our custom geometry processing tools and a seamless transition with our robotic fabrication processes."
> — Mattis Koh, Mesh.ch

> "COMPAS distills many years of leading academic research into a robust framework tailored for computational design and robotics. Its software-agnostic approach makes it especially well-suited for digital fabrication pipelines that demand adaptability and precision. COMPAS brings together deep research and practical tools for robotics and digital fabrication."
> — Jelle Feringa, Terrestrial

Named in the source material but **never secured, and not usable**: Vishu Bhooshan (ZHA Code), VAULTED, VektorNode, Schlaich Bergermann Partner, architecturalartist.be, TYLIN, popety.io.

**Usage research — `research/compas-usage/`**

A dedicated research pass was run on 23 September 2026 to collect evidence of COMPAS usage in the wild, and its findings are kept on the [`research`](https://github.com/compas-dev/compas.dev/tree/research) branch, in [`research/compas-usage/`](https://github.com/compas-dev/compas.dev/tree/research/research/compas-usage). It gathers **55 publication and project references** (including 31 literature records), **21 community usage leads** from the forum and GitHub issues, and a package review covering **73 Mission Control repositories**, plus institution coverage for ETH ITA, Princeton, EPFL, Bartlett and TUM. [`WEBSITE_SHORTLIST.md`](https://github.com/compas-dev/compas.dev/blob/research/research/compas-usage/WEBSITE_SHORTLIST.md) is the entry point for site work — it carries recommended stories, draft copy and visual directions; [`METHODOLOGY.md`](https://github.com/compas-dev/compas.dev/blob/research/research/compas-usage/METHODOLOGY.md) states the evidence categories and the limits of the collection.

Three cautions, carried from the research's own README and binding here:

- **These are editorial research notes, not cleared website content.** Nothing in them is pre-approved for publication the way the confirmed lists above are. A claim sourced from this research needs the same verification as any other before it ships.
- **Media links do not establish permission to republish.** Follow the per-source rights notes.
- **It is a dated snapshot**, not automatically refreshed, and papers and community reports can describe the same project — so the totals above are not counts of independent built projects.

The supporting archive the documents reference (JSON/CSV exports, BibTeX, crawler scripts, `raw/` and `verification/`) lives in the untracked `__temp/_crawled_content/` and is not versioned.

**More content is coming from the maintainers.** Treat this section as incomplete by design.

**Must not be fabricated:** testimonials, quotes, user counts, download numbers, benchmarks, adoption statistics, case-study narratives, pricing or membership fees, and any partner or supporter not on the confirmed lists above. One source document (`some-content/Examples.pdf`) proposed inventing example projects; that instruction is superseded — the real built projects above are available and must be used instead.

## Prior Attempt

A Webflow-based redesign ran from January to roughly May 2025 with an external designer and did not ship. Its material is in `__temp/_stuff_for_website/`: a project brief, a 30-page table of contents with near-final copy, meeting minutes from ten sessions, and per-page content drafts. It is preserved for content and context, never for structure.

Its own diagnosis of what was wrong with the COMPAS website is the clearest statement of the job this site has to do, and it matches the priority ranking above:

- barely any visuals;
- the value is not clearly defined;
- lack of credibility — no logos, testimonials, example projects, or case studies;
- no way for people to get involved, and no capture of interested leads.

Also durable from that effort: the value framework the team converged on — **Create / Connect / Share** as the three-part story, and five values (collaboration and interoperability, acceleration, battle-tested maturity, free and open, community). The three named hero themes were Architecture (acoustic diffusion panels), Engineering (Armadillo Vault / Striatus), and Construction (Semiramis robotic coordination). Design inspirations cited: viktor.ai, speckle.systems, edgeimpulse.com, vuejs.org, pytorch.org, nextjs.org.

## Product Principles

1. **Credibility before conversion.** A visitor who leaves trusting the project has succeeded even if they installed nothing. Proof — real institutions, real packages, real activity, real governance — outranks persuasion devices.
2. **Real evidence or nothing.** The project has an unusual amount of genuine proof on hand. Use it, and leave a gap visible rather than filling it with a plausible invention.
3. **Meet people inside their existing toolchain.** Visitors are already in Rhino, Grasshopper, Blender, or a Python pipeline. Speak to that reality rather than asking them to adopt a new world.
4. **Openness is the argument, not a footnote.** Control of your own data, a permissive licence, and association-backed continuity are the differentiator; the site should make that legible rather than assume it.
5. **Maintainer-authored content must stay easy to author.** Structures that only work when hand-tuned in a component will decay, because the people filling this site are working in Markdown and YAML.
6. **Every page should leave a way in.** The previous effort's sharpest self-criticism was that visitors had no route to getting involved and the project captured nothing from them. Newsletter, forum, badge, membership — a visitor who is convinced should never have to hunt for the next step.

## Accessibility & Inclusion

No product-specific standard was established during init. The site ships light and dark themes, which future work must preserve. The audience is international and substantially non-native-English, and reads technical content on both desktop and laptop screens in professional and academic settings.
