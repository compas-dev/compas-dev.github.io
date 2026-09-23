# Plan

Working backlog for compas.dev. Each item states the evidence, the fix, and how to tell it worked.

Authority: [PRODUCT.md](PRODUCT.md) for product truth, [DESIGN.md](DESIGN.md) for visual decisions. Structure follows the shipped implementation and the Figma sketches; the Webflow-era material in `__temp/` is content and context only.

**Status:** triaged against `/impeccable critique` (2026-09-23, scored **15/40 — Poor**). Full report: [.impeccable/critique/2026-09-23T09-28-54Z__app-pages.md](.impeccable/critique/2026-09-23T09-28-54Z__app-pages.md).

---

## Handoff brief

Read this section before picking up any item.

### Decisions already made — do not relitigate

| Decision | Ruling | Consequence |
|---|---|---|
| **Is DESIGN.md binding?** | **Yes.** It is the target, not a description of the code. | Bring code up to DESIGN.md. Do **not** run `/impeccable document` to regenerate it from current code — that option was considered and rejected. |
| **Which P0 first?** | Association funnel, then homepage evidence. | Sections 1 and 2 below, in that order. |
| **Scope of the current pass?** | The two P0s only. | Everything under "Backlog" is explicitly deferred. Do not widen scope without asking. |

### Working method

Each item names the `/impeccable` command that owns it. Run that command against the item's target rather than free-handing the fix — the commands carry the craft floor and the named-rule checks that this codebase keeps failing.

Standing constraints that apply to every item:

- **Real evidence or nothing.** PRODUCT.md forbids fabricated testimonials, partners, sponsors, counts and fees. If evidence is missing, leave an honest empty state — DESIGN.md: *"an honest empty frame is better than a borrowed one."*
- **Check the usage research before writing any claim.** [`research/compas-usage/`](research/compas-usage/) holds a 23 September 2026 evidence pass — 55 publication/project references, 21 community usage leads, 73 repositories reviewed, plus institution coverage. Start at [`WEBSITE_SHORTLIST.md`](research/compas-usage/WEBSITE_SHORTLIST.md), which carries recommended stories, draft copy and visual directions, and is the most direct input to item 2. **It is research, not cleared content:** verify before shipping, and media links there do not grant republication rights.
- **Maintainer-authored content stays authorable.** Page structures must stay drivable from `content/*.yml` and Markdown. A structure that only works when hand-tuned in a component will decay.
- **No raster enters the repo in source form.** Run `npm run optimize:media <src>` on the way in. Currently **0 AVIF / 0 WebP** on disk against 12 raw PNG/JPG (1.73 MB).
- **Both themes before done.** Dark theme currently holds up well; keep it that way. Verify every surface in light and dark.

### Verifying visually

There is no browser-automation tool in the agent harness, but Playwright drives the site fine and the browser binaries are already cached. Setup used for the critique:

```bash
npm run dev            # note the baseURL path prefix Nuxt prints — it is NOT bare localhost:3000
mkdir -p /tmp/pw && cd /tmp/pw && npm init -y && npm install playwright
```

Capture light + dark at 1440×900 and 390×844, and force theme with both `colorScheme` and `document.documentElement.classList.toggle('dark', …)` — the `localStorage` key alone (`nuxt-color-mode`) does not flip a server-rendered page.

### Known false positives — do not chase these

The critique ran the bundled detector and these came back as noise. Recorded so the next agent does not spend a pass on them:

| Reported | Verdict |
|---|---|
| `flat-type-hierarchy` ×4 (all pages, "everything is 16px") | **False positive.** Fired because the scan read saved HTML with the Tailwind stylesheet unresolved. Real computed ramp is h1 72px → h2 48px, a 1.5:1 step, above the 1.25:1 target. |
| Floating "30ms" badge in screenshots | **Not a finding.** Nuxt DevTools (`devtools: { enabled: true }`), dev-only. |
| Board portraits broken (claimed in PRODUCT.md) | **Not reproducible.** `image.dir: "assets/images"` resolves them; all 7 return HTTP 200 `image/jpeg`. PRODUCT.md is wrong here. |
| `UPageCard` spotlight leaking Nuxt UI green | **Not active.** The `spotlight` prop is never enabled anywhere. |
| `skipped-heading` on `/news` | **Real but misframed.** The h3 is `CFooter`'s column heading, not page content. Fix it as footer semantics, not as a news-page bug. |

A real defect *was* hiding behind the first false positive: **h2 48px → h3 16px is a 3:1 cliff** with nothing between section titles and card titles, and median body copy measures **14px against DESIGN.md's 16px spec**. Tracked as item 6.

---

# Current pass

## 1. The Association's only conversion path is a dead end — P0

**Command:** `/impeccable onboard` · **Target:** `app/pages/association.vue`, `content/association.yml`

**Evidence.** [content/association.yml](content/association.yml) makes "Become a member" → `#signup` the page's sole CTA. [association.vue](app/pages/association.vue) renders that `#signup` section as the heading "Join the Association", the description "Sign up to become a member…", and then **two rosters of people who already did**. Verified against the rendered page: the only `<form>` on `/association` is the footer newsletter. The strings `CHF` and `forms.gle` appear **nowhere in the repository**. Six "Join this group" buttons all target the same anchor, and the destination never restates, records or acknowledges which group was chosen.

Meanwhile [association.vue:29-30](app/pages/association.vue#L29-L30) loads the MailerLite universal script and calls `ml('account','1476040')` on every page view — with no form to bind to and no consent gate. A marketing tracker fires on every visitor for zero user benefit, on a Swiss public-benefit organisation's page.

**Why it matters.** Association prospects are a *named primary audience* in PRODUCT.md. "No way for people to get involved, and no capture of interested leads" is one of the four failures the redesign exists to fix — this surface reproduces it exactly. The confirmed tiers and a working Google Form both exist and neither is used.

**Fix.**

1. Replace the roster-under-"Join" with a real membership block: the three confirmed tiers (Students CHF 10/yr · Natural persons CHF 100/yr · Organizations CHF 1000/yr), what each tier gets, and the fact that individual members have voting rights.
2. **Activate and embed the existing MailerLite form** `181812072801109461`. It already has double opt-in and already feeds the Association members group — it just needs switching on and placing. Collect the billing fields D2 needs, write `member_type` per the encoding above, and add the directory-consent checkbox writing `appears_in_directory` (D3).
3. Move the institution and individual-member rosters into a "Who's already here" section **above** the signup, where they function as proof rather than as an answer to the wrong question.
4. Give the six "Join this group" buttons a destination that carries the chosen group through to the form, writing the `workgroup` field (closes the Memory Bridge — the field already exists and is unused).
5. The MailerLite loader stays, because it now has a form to serve. It must not fire before the form exists on the page.
6. **Fix the badge at its source.** `association.yml` puts all 91 individuals under `founding:` with `regular: []`, which is why every row gets an identical blue badge. Split the two lists honestly; a badge that applies to 100% of rows carries no information. Roster stays maintainer-authored YAML (Product Principle 5) — it is *not* driven from the MailerLite API.

Per the DESIGN.md ruling, this page also fixes its named-rule violations while it is open: it currently has **zero** `USeparator`s across five sections (Hairline Boundary Rule), `rounded-full` board portraits (House Corner Rule), `shadow-sm` on those portraits (Flat-At-Rest Rule), and **134 blue elements** — `association.yml` sets `regular: []`, so all ~110 member rows get an identical blue "Founding" badge (One Signal Rule; a badge on 100% of rows carries no information).

**Done when.** A visitor can see what membership costs, what it gets them, and complete a signup without leaving the site guessing. `CHF` appears on the page. No third-party script loads without a form to serve. The page renders section boundaries, and blue marks actions rather than decorating a roster.

### Decisions — resolved

- **D1. MailerLite.** Resolved: **use MailerLite, activate both existing forms.** Not a build — see "MailerLite account state" below. The Google Form is superseded and is not linked.
- **D2. InvoiceNinja.** Resolved: **in scope.** The billing fields it needs (`address`, `address_line_2`, `city`, `state`, `z_i_p`, `country`, `phone`, `company`) already exist on the MailerLite subscriber schema, so signup can collect them in one pass.
- **D3. Directory consent.** Resolved: **new signups only.** The signup form gets a directory-consent checkbox writing `appears_in_directory`. Existing published names stay as they are — that is a board decision, not an implementation one. See the governance note below.

### MailerLite account state — read 2026-09-23, account `1476040`

**Nothing needs to be created.** Both forms already exist and are simply switched off.

| Form | ID | Views | Conversions | Double opt-in | State |
|---|---|---|---|---|---|
| Join the COMPAS association | `181812072801109461` | 59 | **0** (never a single registration) | yes | `active: false` |
| Subscribe to the newsletter | `153208783338735128` | 1,802 | 2 (0.11%) | no | `active: false` |

The association form is already wired into an automation and already feeds the **Association members** group (113 subscribers). It has never been embedded or switched on. The newsletter figure — 1,802 views against 2 signups, last registration 2025-05-01 — is the quantified cost of the dead footer form in item 5; the Newsletter subscribers group holds exactly **1** active subscriber.

**Subscriber schema already exists.** Custom fields: `member_type` (number), `appears_in_directory` (number), `workgroup` (text), `t_shirt_size` (text), plus the default name/company/address set.

**But `member_type`, `appears_in_directory` and `workgroup` are `null` on every record sampled.** All 113 members arrived via `source: "import"` on 2025-04-24, so there is no prior encoding to match. Proposed encoding, to be written by the signup form: `member_type` **1 = Student (CHF 10)**, **2 = Natural person (CHF 100)**, **3 = Organization (CHF 1000)**; `appears_in_directory` **0 = no, 1 = yes**.

**Governance note for the board — not an implementation task.** The site publishes 91 named individuals while `appears_in_directory` is `null` for all of them. Those names were imported, not collected through a form carrying a consent checkbox. D3 fixes this going forward; whether to backfill consent for the existing 91 is the association's call.

---

## 2. Fifteen placeholder boxes stand where the project's real evidence belongs — P0

**Command:** `/impeccable polish` · **Target:** `app/pages/index.vue`

**Evidence.** **15** `placehold.co` images actually render on the homepage, confirmed by counting `<img>` tags in the served HTML:

| Slot | Lines | Count |
|---|---|---|
| "madewithcompas 1–5" project carousel | [index.vue:58-62](app/pages/index.vue#L58-L62) | 5 |
| "COMPAS Anywhere" panel | [index.vue:182](app/pages/index.vue#L182) | 1 |
| "Enterprise Support" panel | [index.vue:285](app/pages/index.vue#L285) | 1 |
| Sponsor wall — NCCR DFAB, Gold ×3, Silver ×4 | [index.vue:316-365](app/pages/index.vue#L316-L365) | 8 |

Plus [index.vue:207](app/pages/index.vue#L207), which promotes a third-party `img.shields.io` badge in place of the project's own self-hosted `compas.dev/badge.svg`.

They stay light grey in dark mode and glare.

> **Note for whoever picks this up:** a further 8 placeholders naming ETH Zurich, EPFL, TUM, HSLU, Vyzn, Vaulted, Layered and NCCR DFAB sit inside a commented-out block at [index.vue:112-158](app/pages/index.vue#L112-L158) and do **not** render. Do not resurrect that block as-is — EPFL, HSLU and Layered are **not** on PRODUCT.md's confirmed partner list.

**Why it matters.** Credibility is PRODUCT.md's #1 job and DESIGN.md's north star is *"the proof is lying on the bench."* The project holds 8 published built projects, ~50 photographs, 15 partner logos and 2 cleared testimonials, and ships none of them. The fabricated three-tier sponsor hierarchy is worse than an empty section: it invents a supporter structure that does not exist, which PRODUCT.md explicitly forbids. A grey box labelled `Gold+2` tells a visitor the project has no gold sponsors and hoped they would not check.

**Fix.**

1. **Project carousel** — replace the five slots with real built-project photography from `__temp/_stuff_for_website/docs/Visuals/`, each with a real caption and a link to its public reference. **Ship all eight**, decided: dfab House (dfabhouse.ch), HiLo, Striatus, KnitCandela, KnitNervi, Phoenix (brg.ethz.ch), Semiramis, MeshMould (gramaziokohler.arch.ethz.ch). Design the grid for eight rather than five-plus-overflow; trimming later is easy, and eight is enough to cover the Architecture / Engineering / Construction spread PRODUCT.md's hero themes describe.
2. **Sponsor wall** — **keep the Founding / Gold / Silver tier structure.** Sponsorship is a separate programme from association membership, and the tiers are real. What must go are the *placeholder logos* inside them: `Gold+1`, `Gold+2`, `Gold+3`, `Silver+1`…`Silver+4` are grey boxes that imply seven sponsors who are not named anywhere. Fill each tier with its actual sponsors; for a tier with none yet, show an honest invitation ("Become a Gold sponsor") rather than numbered grey rectangles. NCCR DFAB is the one sponsor PRODUCT.md confirms, as Founding.
3. **Badge** — swap `:207` for the self-hosted `/badge.svg`, and add a copy-the-markdown affordance so users can actually mark their repos. PRODUCT.md wants these promoted.
4. **Remaining two panels** — "COMPAS Anywhere" and "Enterprise Support" take the confirmed Blender / Jupyter / docs screenshots, or the sections go. No placeholder survives this pass.
5. **Accessibility, while open** — the five project titles currently live in `opacity-0 group-hover:opacity-100` overlays, so they are hover-gated and invisible to keyboard and touch entirely. Captions must be real text.

Per the DESIGN.md ruling, the touched surfaces also drop `shadow-lg` ([index.vue:184](app/pages/index.vue#L184), [:287](app/pages/index.vue#L287) — Flat-At-Rest Rule), move off `gray-*` to the slate ramp (Cool Ground Rule), and set section descriptions at weight 300 (Light Lede Rule).

**Done when.** Zero `placehold.co` references render. Every image slot holds a real photograph of real work, with a caption readable without hovering. The sponsor section states only what is true. The badge is the project's own.

### Resolved

All eight ship. No open decisions remain on this item.

### Dependency

Photography is **not in the repo yet**. It must pass through `npm run optimize:media` on the way in — AVIF primary, WebP fallback, capped 2400px. Semiramis additionally has six MP4s and an assembly GIF; **GIF is not a delivery format** (DESIGN.md, The No-GIF Rule) — it becomes AV1/WebM with an AVIF poster, `muted`, `playsinline`, and a `prefers-reduced-motion` path that shows the poster.

---

# Backlog — deferred, do not start without asking

Ordered by severity. All were confirmed in the critique; none is in the current pass.

## 3. Packages page renders nine inert cards and one empty section — P1

**Command:** `/impeccable harden` · **Target:** `app/pages/packages.vue`, `app/components/CRepoCard.vue`, `content/packages/*.yml`

**Evidence.** All nine `content/packages/*.yml` set `type: framework`, so `useExtensionPackages()` ([usePackages.ts:18](app/composables/usePackages.ts#L18)) returns `[]` and the page renders `<h2>Extensions</h2>` above an empty grid with no empty state. [CRepoCard.vue:1-17](app/components/CRepoCard.vue#L1-L17) declares `organization`, `topics` and `image` and **uses none of them**, and passes no `to` — the nine cards have no anchor, no link, no version, no licence. Every YAML carries `docs:`, `repo:`, `license: MIT`; all discarded. `packages.vue:2-45` is 44 lines of commented-out Octokit code, so the GitHub metadata PRODUCT.md describes is never fetched.

**Why it matters.** This is the site's one Operate surface and its job is helping an AEC researcher decide what to install. It currently offers strictly *less* information than the GitHub org page they just left, with no click target anywhere on the page. A heading reading "Extensions" over visible emptiness reads as "this ecosystem has no extensions" — when PRODUCT.md names sixteen.

**Fix.** Correct `type:` so the taxonomy matches PRODUCT.md's confirmed terms (core library / core add-ons / extensions, official and community / UI integrations / dev tools) and add the extension packages. Make the card a link to `docs` with a secondary repo link; surface `license` and `version`. Give every grid an empty state, and `v-if` away sections that can legitimately be empty. Open question worth settling first: is the `type` field wrong, or is the two-way Framework/Extensions split itself the wrong taxonomy for five categories?

**Done when.** Every card is a link carrying licence and version. No section heading renders over an empty grid. The page tells a researcher something the GitHub org does not.

## 4. DESIGN.md's named rules are violated site-wide — P1

**Command:** `/impeccable polish` · **Target:** `app/app.config.ts`, `app/components/CFooter.vue`, `app/pages/association.vue`

Partially addressed by items 1 and 2 on the surfaces they touch. This item covers the rest.

| Rule | Violation |
|---|---|
| Cool Ground Rule | **52** `gray-*` hits, **zero** `slate-*`. Worst offenders: [app.config.ts:5,20](app/app.config.ts#L5) (6 hits — tints every hero and CTA site-wide), [CFooter.vue](app/components/CFooter.vue) (25 hits). Also `bg-black/50` at [index.vue:229](app/pages/index.vue#L229) — the pure black the rule names explicitly. |
| Adaptive Ink Rule | *Intent missed, not violated.* `--color-secondary-adaptive` is defined correctly in `main.css` but `text-secondary` appears exactly once repo-wide, wrapping an `<img>`. The Graphite structural ink is defined and unused. |
| Dark-theme logo | [CNavBar.vue:44-48](app/components/CNavBar.vue#L44-L48) serves one logo for both themes while `compas_white.svg` sits unused. No code path could swap it. |

**Done when.** `grep -r 'gray-\|zinc-\|neutral-\|stone-' app/` returns nothing. Graphite is used as a role or removed from DESIGN.md.

## 5. Footer promises four link columns and delivers one; newsletter discards input — P1

**Command:** `/impeccable clarify` · **Target:** `app/components/CFooter.vue`, `content/navigation.yml`

**Evidence.** [CFooter.vue:30-63](app/components/CFooter.vue#L30-L63) reads `navigation.items[1..3].children`, which [navigation.yml](content/navigation.yml) never defines — **3 empty `<ul>`s** render under live headings (Packages, Association, News). Stale comments from the superseded Figma nav (`<!-- Ecosystem -->`, `<!-- Resources -->`, `<!-- Community -->`) ship in the HTML. The only populated column links to `/docs/getting-started` and `/docs/api`, both of which return **HTTP 200 with an empty content area** rather than 404. The newsletter form is `@submit.prevent` with no handler, an unlabelled `type="text"` input, no validation, and no pending/success/error state.

*(This supersedes the "Not yet triaged" note in the previous revision of this plan, which had spotted the `navigation.items[1..3]` mismatch.)*

**Why it matters.** Product Principle 6: *"every page should leave a way in."* The footer leaves three ways in that are empty and one that swallows an email address silently. A form that appears to work and discards input is worse than no form.

**Done when.** No heading renders over an empty list. The newsletter validates, reports its state, and reaches MailerLite.

## 6. Typography ramp has a 3:1 cliff and body copy is one step under spec — P1

**Command:** `/impeccable typeset` · **Target:** `app/assets/css/main.css`

**Evidence.** Measured computed values across all four pages: h1 72px → h2 48px → **h3 16–20px**, with body prose at a median **14px**. DESIGN.md specifies body at `1rem` (16px) and Title at `1rem`. The h2→h3 gap is a 3:1 collapse with nothing between section titles and card titles, which is why package card titles read as fine print beneath "FRAMEWORK".

**Done when.** A step exists between section and card headings, and body copy measures 16px.

## 7. Site-wide correctness gaps — P1/P2

**Command:** `/impeccable harden`

- **All four pages emit `<title>COMPAS</title>`.** No `useHead`/`useSeoMeta` outside news detail. Four open tabs are indistinguishable; history and search results are useless. No `og:image` on the homepage — sharing compas.dev anywhere shows a bare link.
- **Two 404s ship as live homepage links**: `/...` and `/support/to_be_defined` (both verified 404). Reached from the "Support & Expertise" block.
- **No `app/error.vue`** — 404s fall through to Nuxt's unbranded default with no route back.
- **`/docs/getting-started`, `/docs/api`, `/resources` return 200 with blank content areas.** `app/pages/resources.vue` is a 71-byte stub rendering `<div></div>`.
- **`/news` empty state is addressed to the wrong reader**: *"Add markdown files in content/news to populate this page."* `content/news/` holds only `_template.md`. `scripts/generate-release-img.mjs` and `npm run check:news` both exist, implying a release-note pipeline built and never run.
- **Accessibility:** no skip link on any page; footer logo has **no `alt` attribute at all** ([CFooter.vue:8](app/components/CFooter.vue#L8)) so the filename is announced on all four pages; hero announces `alt="Hero Image"`; newsletter input has no label; package titles are `<div class="font-semibold">`, not headings, so the grid is unnavigable by heading.
- **`rel=` appears 0 times in `app/`** — `target="_blank"` links lack `rel="noopener"`.
- **No `prefers-reduced-motion` handling anywhere**, despite DESIGN.md mandating it.

## 8. The signature component is commented out — P1

**Command:** `/impeccable polish` · **Target:** [index.vue:74-105](app/pages/index.vue#L74-L105)

The `pip install compas` pill — which DESIGN.md calls *"The signature component… the site's one piece of interaction that is also a piece of evidence: it shows how little it takes to start"* — exists only as a 32-line HTML comment, shipping ~2.7 KB of dead markup in every homepage response. When restored it also needs its `gray-*` classes moved to slate, and `hidden sm:flex` reconsidered — it is currently hidden on mobile entirely.

Cheapest single win in this document. Sits on the homepage that item 2 already opens.

## 9. Homepage hero bypasses the image pipeline — P2

*Carried from the pre-critique backlog; still accurate.*

**Evidence.** [index.vue:107](app/pages/index.vue#L107) uses a plain `<img src="assets/images/compas_hero.png">`. It resolves to `_nuxt/assets/images/compas_hero.png` and ships the raw file — **391 KB**, unresized, one format, no responsive variants. It is the largest asset on the most important page and the first thing a visitor downloads.

Related: `@nuxt/image`'s `format: ["avif", "webp"]` only takes effect through `<NuxtPicture>`. `<NuxtImg>` serves the source format unless told otherwise per use. Confirmed against a live render — IPX does serve both (`f_avif` → `image/avif`, `f_webp` → `image/webp`), so the delivery layer works and the components simply have to opt in. The critique corroborated this: every rendered `_ipx/` URL carries only `q_80`, no format modifier.

**Fix.** Replace the plain `<img>` with `<NuxtPicture>` so the hero negotiates AVIF → WebP → source, add `sizes` for the responsive set, and mark it `preload` / `fetchpriority="high"` since it is the LCP element. Then audit every other `<img>` and `<NuxtImg>` on the site for the same opt-in — `index.vue` uses 5 raw `<img>` against 23 `<NuxtImg>` elsewhere. Give it a real `alt` while there.

**Done when.** The hero requests an `/_ipx/` URL, returns `image/avif` to a supporting browser, and the largest hero variant is well under 100 KB.

## 10. Raster logos used where vector already exists — P2

*Carried from the pre-critique backlog; still accurate.*

**Evidence.** Three call sites load PNG logos while the SVG equivalents sit beside them in the same directory:

| Call site | Loads | Bytes | Vector available | Bytes |
|---|---|---|---|---|
| [CNavBar.vue:45](app/components/CNavBar.vue#L45) | `compas_default.png` | 158,287 | `compas_default.svg` | 13,002 |
| [CFooter.vue:8](app/components/CFooter.vue#L8) | `compas_logo_blue.png` | 60,313 | `compas_default.svg` | 13,002 |
| [index.vue:194](app/pages/index.vue#L194) | `compas_logo_blue.png` | 60,313 | `compas_default.svg` | 13,002 |

`compas_default.svg` carries `#0092d2` and `#fff`; `compas_white.svg` is all-white. They are a light/dark pair, which is exactly what the theme-adaptive Graphite role in DESIGN.md wants — and what item 4's dark-theme logo gap needs.

This is also the one case where converting to a modern raster format makes things **worse**: the served PNG variant is 21,255 bytes but 22,564 as AVIF and 24,012 as WebP. Flat brand marks belong in SVG, not in a better raster codec. See "The Never-Inflate Rule" in DESIGN.md.

**Fix.** Swap all three to SVG, selecting `compas_default.svg` / `compas_white.svg` by theme. Check rendered size and alignment at each call site, since SVG will not match the PNG's baked-in padding automatically. Retire the unused PNGs once nothing references them. Fixing [CFooter.vue:8](app/components/CFooter.vue#L8) also closes the missing-`alt` finding in item 7.

**Done when.** No component references a raster logo, the mark is crisp at 2x, and it inverts correctly in both themes.

## 11. Partner logos with vector originals are blocked on tooling — P3

*Carried from the pre-critique backlog. Note: item 2 deletes the fabricated sponsor tiers, so this is no longer on the current pass's critical path — it matters when a real partner logo wall gets built.*

**Evidence.** Five of fifteen partners ship EPS or PDF vector alongside their raster: BRG, ETH, ITA, NCCR, VUB. The other ten are raster-only. Nothing can read the vector today — ImageMagick delegates EPS/PDF to Ghostscript, which is not installed, so `npm run optimize:media` fails on them by design with an explicit install instruction.

**Fix.** Two separate steps, and the distinction matters:

- `brew install ghostscript` lets ImageMagick **rasterize** EPS/PDF at high quality. Enough to feed the normal AVIF/WebP path.
- Producing true **SVG** needs a vector converter — `inkscape`, `pdf2svg`, or `mutool`. None is installed. Only this preserves the logo as vector, which is what a logo wall actually wants.

Decide which of the five are worth true vector conversion; run the rest through the raster path. The remaining ten raster-only partners already convert cleanly (the full set went 1.6 MB → 579 KB, 64% smaller).

**Done when.** Every partner mark renders crisply on the logo wall in both themes, with vector used wherever an original exists.

## 12. Cleanup and copy — P3

- **`CIndexHeader.vue` is dead code** — zero references repo-wide. It also encodes a One Signal violation (`text-primary` on a non-link `h1`); do not resurrect as-is.
- **`working_groups.groups`** in `content/association.yml` define no `members` key, so the Members block at `association.vue:110-128` is unreachable.
- **`association.yml:5-6`** defines `hero.title` / `hero.description` but the page binds `page.title` / `page.description` — a maintainer editing hero copy sees no effect. This breaks Product Principle 5.
- Association hero headline reads "Community" while the nav item reads "Association" — click target and landing label disagree.
- `index.vue:254` typo: description ends with `ecosystem/`.
- Footer address "P/O Zurich 8000" is neither a valid PO-box format nor Swiss address order ("Postfach, 8000 Zürich").
- `content/branding.yml` carries the slogan and mission; neither appears on any surface.
- Commented-out `UPageCard` blocks at `association.vue:168-172` and `:201` leak HTML comments into shipped markup.

---

## Not yet triaged

Named in PRODUCT.md as in-scope work, not yet assessed by any critique pass:

- **Mission Control** (`https://compas.dev/mission-control`) — a separate Vite SPA with its own design language (Space Grotesk, JetBrains Mono, teal `#1fb6c9`) that must be brought into the site. PRODUCT.md calls it *"the single richest piece of 'this project is alive and maintained' proof the project owns"* — and it is currently **not linked from the nav, the homepage, the footer, or any reviewed surface**. Integrating it means reconciling two design languages, not adding a nav link. Worth its own `/impeccable shape` pass.
- **The documentation set** — scaffolded but largely unwritten. 10 content files are frontmatter-only with zero body; `content/docs/1.overview/1.introduction.md` has four headings and no prose under any of them. PRODUCT.md notes this is a known gap the maintainers are filling, not a design constraint.
- **The two cleared testimonials** (Mattis Koh / Mesh.ch, Jelle Feringa / Terrestrial) appear on no surface. They are confirmed for publication and are the only attributed third-party proof the project has.
