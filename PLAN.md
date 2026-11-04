# Plan

Working backlog for compas.dev. Each item states the evidence, the fix, and how to tell it worked.

Authority: [PRODUCT.md](PRODUCT.md) for product truth, [DESIGN.md](DESIGN.md) for visual decisions. Structure follows the shipped implementation and the Figma sketches; the Webflow-era material in `__temp/` is content and context only.

**Status:** triaged against `/impeccable critique` (2026-09-23, scored **15/40 — Poor**). Full report: [.impeccable/critique/2026-09-23T09-28-54Z__app-pages.md](.impeccable/critique/2026-09-23T09-28-54Z__app-pages.md). Re-checked by `/impeccable audit` of homepage, Association and news (2026-09-23, scored **10/20 — Acceptable**, detector clean); its findings are merged into the items below, and new ones are items 13–15.

Once you fixed an item, mark it as `DONE ✅`.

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

## Go-live readiness — reviewed 2026-11-04

Staging (staging.compas.dev) is built and deployed from `main`. Decisions from the maintainers:

| Topic | Ruling |
|---|---|
| MailerLite forms `active: false` | **Not a blocker.** The flag read through the API is misleading: a test signup went through end to end. |
| Cutover / `/mission-control` | **Not a blocker.** The whole domain is on GitHub Pages; `/mission-control` and the root are separate apps, so replacing the root doesn't touch it. |
| Consent for the 91 published names | **Resolved.** Treated as given at an earlier stage: they are already published on the current site. D3 still applies to new signups. |

**Blockers before go-live:**

1. **Empty docs pages — fix ASAP.** Seven are frontmatter only: `1.overview/5.ecosystem.md` and all of `2.features/` (geometry, data, interop, cross-platform, extensions, developers). `1.overview/1.introduction.md` has headings but almost no prose. Fill them, or hide them from navigation until they're written.
2. **Image permissions — required, no longer a courtesy.** Get explicit permission from every partner whose project photos appear on the site (BRG, GKR, AHA, and the rest credited in `content/projects/`) before launch.
3. ~~**Aesthetic feedback** (item 17).~~ Done 2026-11-04.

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

### Live member data — to do (noted 2026-10-04)

**Update the members shown on the Association page with live results from the InvoiceNinja integration.**

The homepage already reads `content/members.yml`. `scripts/member-stats.mjs` writes it from InvoiceNinja: clients with a paid membership invoice for this year or last. The `member-stats` job in `.github/workflows/invoice-members.yml` refreshes it daily and opens a PR when the counts change. On 2026-10-04 it counted **44 members (6 institutions, 38 individuals)**.

The Association page's roster still comes from the hand-maintained `association.yml`, which lists 8 institutions and 91 individuals: everyone who ever joined, lapsed members included.

To do:
- Show the live counts on `/association`.
- Decide whether the published roster should list only members in good standing. InvoiceNinja is the authoritative source (confirmed by the maintainers): every member since founding has an invoice there.
- Names may only be published with consent (`appears_in_directory`, D3). A live roster must take its consent flag from that field, not from InvoiceNinja alone.

### Audit status — 2026-09-23

The code now covers most of the fix list. The tier cards with CHF fees ([association.vue:267-305](app/pages/association.vue#L267-L305)), the "Who's already here" roster above the signup, the MailerLite embed `gSKyoN` with a `<noscript>` fallback, `?group=` carry-through, the Founding badge suppressed when it applies to every row, `USeparator`s, and `rounded-lg` portraits have all shipped. **Not verified:** whether the form is switched on in MailerLite, and whether it collects the D2 billing fields and D3 consent.

Still open on this page:

- ~~The chosen working group is only acknowledged, not written.~~ **Done 2026-09-30.** The MailerLite embed is replaced by a native form, [CMembershipSignup.vue](app/components/CMembershipSignup.vue). The tier cards are its radio inputs, and `?group=` preselects the working-group select. It posts to the form's public, CORS-open `subscribe` endpoint with `member_type` 1/2/3, `appears_in_directory` 0/1 and `workgroup`. The embed sent text labels such as "Student (CHF 10 / year)" into those number fields, and had no workgroup field at all. `universal.js` and the `.ml-embedded` CSS are gone. **Still to verify in MailerLite:** the form is still `active: false`, and it is not yet confirmed that the endpoint stores `workgroup`, a field the form does not define.
- ~~`?group=` is reflected unvalidated.~~ **Done 2026-09-30.** Only names in `working_groups.groups` are accepted.
- **Mission list: 7 blue `check-circle` icons** ([association.vue:93-96](app/pages/association.vue#L93-L96)), against the One Signal Rule. It also uses hardcoded `text-slate-600` instead of the semantic token.
- ~~**The hero uses the 60-word legal purpose statement as its lede.**~~ Fixed in item 12.
- **Governance proof is missing.** Association prospects need to see the Association is governed and durable. *Question for the maintainers:* can statutes, General Assembly minutes or an annual report be published?
- **No institution logos** on the roster. The 15 partner logos would serve it, once item 11 unblocks the vector ones.

---

## 2. Fifteen placeholder boxes stand where the project's real evidence belongs — P0 · DONE ✅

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
3. **Badge** — swap `:207` for the self-hosted `/badge.svg`, and add a copy-the-markdown affordance so users can actually mark their repos. PRODUCT.md wants these promoted. **`badge.svg` and `badge-flat.svg` are not in `public/`.** They are served only by the currently deployed site, so every third-party README that embeds them will break when this build replaces compas.dev. Commit both files to `public/` before cutover.
4. **Remaining two panels** — "COMPAS Anywhere" and "Enterprise Support" take the confirmed Blender / Jupyter / docs screenshots, or the sections go. No placeholder survives this pass. The "Support & Expertise" copy also needs checking. **Question for the maintainers:** "Professional Service Partners" claims *"specialized companies and consultancies provide integration, development, and training services"*. Who are they? If nobody can be named, cut the card. *(Item 7 removed all five card links and "Get in touch", as the maintainers decided; the contact destination is still open.)*
5. **Accessibility, while open** — the five project titles currently live in `opacity-0 group-hover:opacity-100` overlays, so they are hover-gated and invisible to keyboard and touch entirely. Captions must be real text.
6. **Testimonials and logo wall** — the two cleared testimonials (see "Not yet triaged") and the confirmed partner / Trusted-by list are the homepage's missing proof. Give each a slot here rather than in a later pass.

Per the DESIGN.md ruling, the touched surfaces also drop `shadow-lg` ([index.vue:184](app/pages/index.vue#L184), [:287](app/pages/index.vue#L287) — Flat-At-Rest Rule), move off `gray-*` to the slate ramp (Cool Ground Rule), and set section descriptions at weight 300 (Light Lede Rule).

**Done when.** Zero `placehold.co` references render. Every image slot holds a real photograph of real work, with a caption readable without hovering. The sponsor section states only what is true. The badge is the project's own.

### Resolved

All eight ship. No open decisions remain on this item.

### Dependency

Photography is **not in the repo yet**, and as of the 2026-09-23 audit **`__temp/_stuff_for_website/` is gone from the working copy** (`__temp/` holds only `ecosystem/`). The photographs, partner logos and screenshots have to be supplied again before this item can move. The same applies to item 11. Everything supplied must pass through `npm run optimize:media` on the way in — AVIF primary, WebP fallback, capped 2400px. Semiramis additionally has six MP4s and an assembly GIF; **GIF is not a delivery format** (DESIGN.md, The No-GIF Rule) — it becomes AV1/WebM with an AVIF poster, `muted`, `playsinline`, and a `prefers-reduced-motion` path that shows the poster.

### Status — 2026-10-02, `/impeccable polish`

Zero `placehold.co` and `shields.io` references remain. Rendered and checked in light and dark at 1440 and 390: every image loads, there is no horizontal overflow, and no 4xx responses. All homepage evidence is now authored in [content/home.yml](content/home.yml) (new `home` collection).

- **Projects.** All eight ship in a 4-column grid. The carousel is gone. Captions are real text under each photo: title link, place · year, one-line summary, lab. Facts come from each lab's own project page, and each card links to that page. **Photo identification was verified against BRG and GKR, and two archive filenames were wrong.** `phoenix4.png` is Striatus in Venice, not Phoenix in Lyon. `roof.png` is not KnitNervi. The archive had no KnitNervi or Mesh Mould photo, so those two come from BRG (prototype 745, photo: Mariana Popescu, credited on the card) and the GKR archive (the Mesh Mould Metal prototype with the In situ Fabricator, at print resolution; the card describes the prototype, not the DFAB HOUSE wall). dfab House uses `timber2.jpg`, the robotic fabrication of the Spatial Timber Assemblies modules, which matches GKR project 311. All images passed through `optimize:media` and are stored as AVIF in `app/assets/images/projects/`.
- **Badge.** `public/badge.svg` and `public/badge-flat.svg` are committed, copied from the live compas.dev. Below the grid is a strip with both badges, each with a copy-Markdown button (new `CCopyButton.vue`, which also reports a failed copy). The snippets point at `https://compas.dev/…`.
- **Use Anywhere** shows the real Blender and JupyterLite window captures. **Support & Expertise** shows the Developer Day photo. Both `shadow-lg`s are gone.
- **Sponsors.** The three tiers are kept. Founding names NCCR Digital Fabrication as a text link to dfab.ch, because no vector mark is available (item 11). Gold and Silver each say "No … sponsors yet. Become the first." in a dashed frame.
- **Proof.** A "Used and supported by" logo wall replaces the commented-out placeholder wall: the 15 supplied partner logos, Terrestrial (supplied 2026-10-03), and TUM and Vaulted (from their own sites). Every mark is a CSS mask filled with `text-muted`, so it is uniform and flips with the theme. `scripts/logo-mask.mjs` turns any logo with an alpha channel into a mask and prints the `ratio` for `content/home.yml`; an optional `scale` corrects optical weight. **ZHA CODE is not on the wall yet:** no logo file (zha.com blocks downloads). The two cleared testimonials sit in "In their words", verbatim, with portraits from mesh.ch's team page and one supplied by the maintainers for Jelle Feringa.
- **Badge panel** (2026-10-03): a bordered panel on one grid, so badge, Markdown snippet and copy button align across both rows.

The "Professional Service Partners" card is removed (2026-10-03): no provider can be named, and a service directory is deferred, since most Organization members are not service providers. **Still open for the maintainers:** Asking BRG and GKR for explicit permission for the project photos: not required, but the maintainers would like to, as a courtesy. Logos for the Trusted-by row and NCCR, which depend on item 11.

### Critique follow-up — 2026-10-03

`/impeccable critique` of the homepage (dual-agent) scored **19/32 (59%, Acceptable)**, with 4 P1s. Snapshot: `.impeccable/critique/2026-10-03T14-13-23Z__app-pages-index-vue.md`. Fixed in this pass:

- **Bugs and focus.**
  - "Forum" no longer shows as active on the homepage: external nav links never take the active state.
  - The header no longer nests the logo link inside UHeader's own link. `title="COMPAS"` names it; before, it was announced as "Nuxt UI". This was also the source of the long-standing hydration warning, and the homepage console is now clean.
  - Copy buttons get a blue `focus-visible` ring. Project cards ring as a whole card when focused.
  - `--ui-primary` now points at COMPAS Blue. It was Nuxt UI's default green, so every library focus ring was green.
  - The dark `--ui-text-inverted: white` override is removed. It made the dark Subscribe button white on white. The membership tier card uses `text-white` instead.
- **Ending.** The Sponsors section with two empty tier boxes is replaced by **Join the Association**:
  - founding date, plus live member counts from `association.yml`;
  - governance, the three CHF tiers, one "Become a member" button;
  - the founding sponsor's logo, and one line saying Gold and Silver sponsorship is open;
  - the badge panel.
- **Footer.**
  - The empty per-section columns become real link lists, Explore and Documentation, with `h2` headings.
  - Muted text moves to `text-toned`, fixing the 4.3:1 contrast.
  - The newsletter is now `CNewsletterSignup.vue`, which posts to MailerLite form `153208783338735128` with validation and pending, success and error states. **It only works once that form is switched on in MailerLite** (not verified: the MailerLite connector needs re-authentication).
- **Order.** Hero → logos → Made with COMPAS → testimonials → What's in COMPAS → Support → Join. The six-item Features grid and the Use Anywhere section are condensed into Create / Connect / Share (`pillars` in `home.yml`) beside the tool captures.
- **Support.** "Community Forum" and "Official Documentation" are now links.
- **Typography.**
  - Hero and section ledes at weight 300 (Light Lede).
  - `pageFeature` titles in mono 700.
  - Less dead padding under the hero.
- **Not applied: quieting the blue.** A preview patch (Graphite section and feature icons, a neutral outline Documentation button, a Graphite gallery mark) is waiting for the maintainers' call.
- **Open:** a hydration mismatch on `/association`, which this pass did not touch.

### Homepage iteration — 2026-10-04

- **Order:** Hero → logo wall → What's in COMPAS → Use Anywhere → Made with COMPAS → In their words → Support & Expertise → Join the Association → Sponsors → Show it on your project. What's in COMPAS and Use Anywhere were restored from the previous version. The quieter Graphite icons apply to Made with COMPAS, Support and the closing sections only. The nav uses the filled lockup again (`CCompasLogo` from `compas_default.svg`).
- **Member counts come from InvoiceNinja.** See "Live member data" under item 1.
- **Testimonials:** quiet columns. The last column invites submissions through the GitHub issue form `testimonial.yml`. Every story is reviewed and the wording confirmed before publishing.
- **Made with COMPAS project pages:**
  - Each project is `content/projects/<slug>.md`, served at `/projects/<slug>`, with a photo, summary, key figures, credits, a link to the lab's page and more projects. `/projects` lists them all.
  - The homepage features projects with an `order` field.
  - The eight bodies paraphrase each lab's own project page. A "How COMPAS was used" section appears only where `research/compas-usage` has explicit evidence (Semiramis, Striatus, HiLo, KnitCandela).
- **Project submissions:**
  - Issue form `made-with-compas.yml`.
  - `.github/workflows/made-with-compas.yml` runs `scripts/project-from-issue.mjs`, which validates the untrusted input, defuses HTML and MDC, fetches the photo only from GitHub's upload hosts and optimizes it. It then opens a PR with a review checklist, or comments on the issue with what to fix.
  - Tested locally with a crafted malicious submission and a valid one.
- **Show it on your project** (`CShowcase.vue`):
  - A badge generator in Mission Control's own format, `[![Made with COMPAS](badge.svg)](https://compas.dev/mission-control/#<repo>)`. It checks the repo live against Mission Control's `data.json` and gives the snippet in Markdown, reStructuredText or HTML.
  - Cite COMPAS, using the concept DOI `10.5281/zenodo.2594510`, with APA and BibTeX.
- **`branding.yml`** now feeds the homepage tab title and the default meta description. Before, they were hardcoded in `app.vue` and the file was unused.

**Open for the maintainers:**
- Create the repository labels `made-with-compas` and `testimonial`. Issue forms only apply labels that already exist, and the workflow triggers on the label.
- `compas-dev/compas` has no `CITATION.cff`, so Zenodo's author list is GitHub handles and duplicates. Adding one fixes every future citation.
- Switch on the MailerLite newsletter form `153208783338735128` (the footer posts to it).

### Static build ships no images — fixed 2026-10-12

**Fixed.** Two causes. The `app.baseURL` prefix (below) was one; it is gone now that the site builds at `/`. The other: @nuxt/image's `/_ipx` handler wraps IPX 4 beta in a Node middleware (`srvx/node`), and under the prerenderer's mock request it never settles, so `nuxt generate` stopped silently mid-crawl (exit 0, no `_nuxt/`, no images). [server/ipx.ts](server/ipx.ts) replaces that handler and calls IPX's fetch handler directly. `nuxt generate` now writes 117 pages and all 982 image variants they reference. Original notes:

`nuxt generate` succeeds but writes **no images**: `.output/public` has no `_ipx/` folder and no `.avif` at all, so every `<NuxtImg>`/`<NuxtPicture>` URL 404s once deployed. This predates the homepage branch: `main` has the same configuration. It went unnoticed because staging is not deployed, and the dev server renders images on demand.

Cause, traced in the built prerender server:
- The image components do report their URLs: the `x-nitro-prerender` header lists every `_ipx` variant.
- Those paths carry the `app.baseURL` prefix (`/thmd…/_ipx/…`).
- The IPX handler is mounted at `/_ipx/**`. A request for `/_ipx/…` gets a 302 to the prefixed path, and `/thmd…/_ipx/…` never answers. So the crawler never writes the files.

To do: make IPX resolve under `app.baseURL` during prerender. Try `image.ipx.baseURL`, or the `ipxStatic` provider with an explicit base. Verify with `nuxt generate` that `.output/public/thmd…/_ipx/` (or `_ipx/`) is populated, and deploy a staging build to confirm.

---

# Backlog — deferred, do not start without asking

Ordered by severity. All were confirmed in the critique; none is in the current pass.

## 3. Packages page renders nine inert cards and one empty section — P1

**Command:** `/impeccable harden` · **Target:** `app/pages/packages.vue`, `app/components/CRepoCard.vue`, `content/packages/*.yml`

**Evidence.** All nine `content/packages/*.yml` set `type: framework`, so `useExtensionPackages()` ([usePackages.ts:18](app/composables/usePackages.ts#L18)) returns `[]` and the page renders `<h2>Extensions</h2>` above an empty grid with no empty state. [CRepoCard.vue:1-17](app/components/CRepoCard.vue#L1-L17) declares `organization`, `topics` and `image` and **uses none of them**, and passes no `to` — the nine cards have no anchor, no link, no version, no licence. Every YAML carries `docs:`, `repo:`, `license: MIT`; all discarded. `packages.vue:2-45` is 44 lines of commented-out Octokit code, so the GitHub metadata PRODUCT.md describes is never fetched.

**Why it matters.** This is the site's one Operate surface and its job is helping an AEC researcher decide what to install. It currently offers strictly *less* information than the GitHub org page they just left, with no click target anywhere on the page. A heading reading "Extensions" over visible emptiness reads as "this ecosystem has no extensions" — when PRODUCT.md names sixteen.

**Fix.** Correct `type:` so the taxonomy matches PRODUCT.md's confirmed terms (core library / core extensions / extensions, official and community / UI integrations / dev tools) and add the extension packages. Make the card a link to `docs` with a secondary repo link; surface `license` and `version`. Give every grid an empty state, and `v-if` away sections that can legitimately be empty. Open question worth settling first: is the `type` field wrong, or is the two-way Framework/Extensions split itself the wrong taxonomy for five categories?

**Done when.** Every card is a link carrying licence and version. No section heading renders over an empty grid. The page tells a researcher something the GitHub org does not.

## 4. DESIGN.md's named rules are violated site-wide — P1 · DONE ✅

**Command:** `/impeccable polish` · **Target:** `app/app.config.ts`, `app/components/CFooter.vue`, `app/pages/association.vue`

Partially addressed by items 1 and 2 on the surfaces they touch. This item covers the rest.

| Rule | Violation |
|---|---|
| Cool Ground Rule | **52** `gray-*` hits, **zero** `slate-*`. Worst offenders: [app.config.ts:5,20](app/app.config.ts#L5) (6 hits — tints every hero and CTA site-wide), [CFooter.vue](app/components/CFooter.vue) (25 hits). Also `bg-black/50` at [index.vue:229](app/pages/index.vue#L229) — the pure black the rule names explicitly. |
| Adaptive Ink Rule | *Intent missed, not violated.* `--color-secondary-adaptive` is defined correctly in `main.css` but `text-secondary` appears exactly once repo-wide, wrapping an `<img>`. The Graphite structural ink is defined and unused. |
| One Signal Rule | Seven blue `check-circle` icons in the Association mission list ([association.vue:93-96](app/pages/association.vue#L93-L96)). Each release card on `/news` also carries a blue-gradient image and a blue "Release" badge (item 13). |
| Dark-theme logo | [CNavBar.vue:44-48](app/components/CNavBar.vue#L44-L48) serves one logo for both themes while `compas_white.svg` sits unused. No code path could swap it. |

**Done when.** `grep -r 'gray-\|zinc-\|neutral-\|stone-' app/` returns nothing. Graphite is used as a role or removed from DESIGN.md.

**Status — 2026-09-23, `/impeccable polish`.** `app.config.ts`, `CFooter.vue`, `association.vue` and `news/` are on slate and semantic tokens (`text-muted`, `text-highlighted`, `border-default`, `bg-elevated`). Graphite is now a role: `UPageSection` titles, footer headings and roster sub-headings use `text-secondary`. The mission-list, voting and group-notice icons moved from blue `check-circle` to Graphite, and news type badges use the DESIGN.md `subtle` variant. `index.vue` followed: the pip pill and logo-wall comments use tokens, sponsor tier headings use Graphite, and the project overlay is `bg-slate-950/60` instead of pure black. The neutral-ramp grep now returns nothing. **Handed off:** the dark-theme logo swap moves to item 10, which replaces the raster logos with the SVG pair.

## 5. Footer promises four link columns and delivers one; newsletter discards input — P1

**Command:** `/impeccable clarify` · **Target:** `app/components/CFooter.vue`, `content/navigation.yml`

**Evidence.** [CFooter.vue:30-63](app/components/CFooter.vue#L30-L63) reads `navigation.items[1..3].children`, which [navigation.yml](content/navigation.yml) never defines — **3 empty `<ul>`s** render under live headings (Packages, Association, News). Stale comments from the superseded Figma nav (`<!-- Ecosystem -->`, `<!-- Resources -->`, `<!-- Community -->`) ship in the HTML. The only populated column links to `/docs/getting-started` and `/docs/api`, both of which return **HTTP 200 with an empty content area** rather than 404. The newsletter form is `@submit.prevent` with no handler, an unlabelled `type="text"` input, no validation, and no pending/success/error state. [main.css:60](app/assets/css/main.css#L60) claims the MailerLite override "covers … the footer newsletter alike", but the footer never uses an `.ml-embedded` form. The comment describes a wiring that does not exist.

**Fix.** Embed the existing newsletter form `153208783338735128` (see item 1's account table) through the same `.ml-embedded` path the Association page uses, so the CSS override is actually true. Then drop the `children` columns, or define them in `navigation.yml`.

*(This supersedes the "Not yet triaged" note in the previous revision of this plan, which had spotted the `navigation.items[1..3]` mismatch.)*

**Why it matters.** Product Principle 6: *"every page should leave a way in."* The footer leaves three ways in that are empty and one that swallows an email address silently. A form that appears to work and discards input is worse than no form.

**Done when.** No heading renders over an empty list. The newsletter validates, reports its state, and reaches MailerLite.

## 6. Typography ramp has a 3:1 cliff and body copy is one step under spec — P1 · DONE ✅

**Command:** `/impeccable typeset` · **Target:** `app/assets/css/main.css`

**Evidence.** Measured computed values across all four pages: h1 72px → h2 48px → **h3 16–20px**, with body prose at a median **14px**. DESIGN.md specifies body at `1rem` (16px) and Title at `1rem`. The h2→h3 gap is a 3:1 collapse with nothing between section titles and card titles, which is why package card titles read as fine print beneath "FRAMEWORK".

**Done when.** A step exists between section and card headings, and body copy measures 16px.

**Status — 2026-09-23, `/impeccable typeset`.** New Subhead role (`--text-subhead`, 20→24px) in `main.css` and DESIGN.md. Title goes from 1rem to 1.125rem. The ramp is now 72 → 48 → 24 → 18 → 16. `app.config.ts` sets `pageCard`/`pageFeature` titles to `text-lg` and descriptions to `text-base`, replacing Nuxt UI's 15px default. On `/association`, the roster group headings are now real `h3`s at Subhead, and tier names are `h3`s at Title. Tier audience, the membership note and the group notice move from `text-sm` to body size. `text-sm` stays only on metadata, footer links and captions (Label role). Sponsor tier headings are left for item 2. **Not yet checked in a rendered page.**

## 7. Site-wide correctness gaps — P1/P2 · DONE ✅

**Command:** `/impeccable harden`

**Status — 2026-09-30, `/impeccable harden`.**

- **Titles and sharing.** `app.vue` sets `titleTemplate` (`<page> · COMPAS`, falling back to `COMPAS · The Progressive Python Framework for AEC` on the homepage). It also sets site-wide `og:site_name`, `twitter:card`, and a default `og:image`: a 1200px PNG variant of the hero, because scrapers don't read AVIF. News posts still override the image. Every page sets its title, description and OG text through `usePageSeo()`. The `title: "COMPAS"` in `nuxt.config.ts` is gone, since the template would otherwise double it.
- **Links.** Every docs link now points at a real `content/docs` path. The footer's "Getting Started"/"API Reference" became "Introduction"/"Installation", because no API page exists.
- **Support & Expertise.** Per the maintainers, none of the five cards is a link any more. "Get in touch" is removed until a contact is defined internally. That decision is open, as is who the "Professional Service Partners" are (item 2).
- **404s.** Docs and news detail throw a fatal 404 when no content matches, so a path that drifted from the content tree shows up as a 404 instead of a blank page. The new `app/error.vue` has plain copy (it never echoes the raw path or message), a muted status code, and "Back to home". `resources.vue` is deleted.
- **Accessibility.** A skip link now sits in `CNavBar` and targets `#main`, which is on `UMain` and on `UError`. The footer and "Made with COMPAS" logos get `alt=""`, because the text next to them already names them. The nav logo alt is `COMPAS`. The theme toggle says what it will do. The newsletter input is `type="email"` with a label. Package titles are `h3`s.
- **`rel=`.** This was mostly a false positive from a source grep: `NuxtLink`/`UButton` already add `rel="noopener noreferrer"` to external and `target` links in the rendered HTML. The one raw `<a target="_blank">` (footer MIT link) now has `rel="noopener"`.
- **Reduced motion.** A global `prefers-reduced-motion` block in `main.css` sets transitions and animations to 0.01ms. The project-photo hover scale is also switched off.

**Not covered:** `UCarousel`'s JS scroll animation (Embla) ignores the CSS rule. The newsletter form still discards input, which is item 5.

**Not verified:** nothing was checked in a rendered build. That includes the `og:image` IPX variant being prerendered on `nuxt generate`, and how the transparent PNG looks on share cards.

**Also flagged:** `info@compas.dev` in the `/association` noscript fallback appears nowhere else. Confirm it's a real inbox.

- **All four pages emit `<title>COMPAS</title>`.** No `useHead`/`useSeoMeta` outside news detail. Four open tabs are indistinguishable; history and search results are useless. No `og:image` on the homepage — sharing compas.dev anywhere shows a bare link.
- **Dead homepage links.** `/...` ×3 and `/support/to_be_defined` (both verified 404), reached from the "Support & Expertise" block ([index.vue:262-277](app/pages/index.vue#L262-L277)). Two more point at pages that don't exist and render blank docs shells:
  - "Learn to use it in your workflow" → `/docs/getting-started/installation` ([index.vue:175](app/pages/index.vue#L175)); the real page is `/docs/overview/installation`
  - "Official Documentation" → `/docs` ([index.vue:256](app/pages/index.vue#L256)); there is no docs index

  Docs paths are typed by hand in three files and have drifted from the content tree. Point every docs link at a real `content/docs` path.
- **No `app/error.vue`** — 404s fall through to Nuxt's unbranded default with no route back.
- **`/docs/getting-started`, `/docs/api`, `/resources` return 200 with blank content areas.** `app/pages/resources.vue` is a 71-byte stub rendering `<div></div>`.
- **`/news` empty state is addressed to the wrong reader.** Moved to item 13, since the release pipeline has since run and `/news` now has posts.
- **Accessibility:**
  - no skip link on any page
  - the footer logo has **no `alt` attribute at all** ([CFooter.vue:8](app/components/CFooter.vue#L8)), so the filename is announced on all four pages
  - the hero announces `alt="Hero Image"`
  - the newsletter input has no label
  - the theme toggle's `aria-label="Theme"` ([CNavBar.vue:62](app/components/CNavBar.vue#L62)) doesn't say which theme is on or what pressing it does
  - package titles are `<div class="font-semibold">`, not headings, so the grid can't be navigated by heading
- **`rel=` appears 0 times in `app/`** — `target="_blank"` links lack `rel="noopener"`.
- **No `prefers-reduced-motion` handling anywhere**, despite DESIGN.md mandating it.

## 8. The signature component is commented out — P1 · DONE ✅

**Command:** `/impeccable polish` · **Target:** [index.vue:74-105](app/pages/index.vue#L74-L105)

The `pip install compas` pill — which DESIGN.md calls *"The signature component… the site's one piece of interaction that is also a piece of evidence: it shows how little it takes to start"* — exists only as a 32-line HTML comment, shipping ~2.7 KB of dead markup in every homepage response. When restored it also needs its `gray-*` classes moved to slate, and `hidden sm:flex` reconsidered — it is currently hidden on mobile entirely.

Cheapest single win in this document. Sits on the homepage that item 2 already opens.

**Status — 2026-10-03.** Why it was commented out: `676037d` ("revert home to default", 2025-12-16) moved the hero back to Nuxt UI's default title and description props, and the pill went with the custom slot block, so this was collateral damage, not a decision against the pill. It is back in the hero's `#links` slot between "Get Started" and "Documentation", matching the 44px button height. It is visible on mobile, stacked. The copy button is the shared `CCopyButton` (icon-only mode), and copying was verified against the clipboard. The default title and description stay as they are. The dead commented-out block and its unused `copy()` are gone.

## 9. Homepage hero bypasses the image pipeline — P2 · DONE ✅

*Carried from the pre-critique backlog; still accurate.*

**Evidence.** [index.vue:107](app/pages/index.vue#L107) uses a plain `<img src="assets/images/compas_hero.png">`. It resolves to `_nuxt/assets/images/compas_hero.png` and ships the raw file — **391 KB**, unresized, one format, no responsive variants. It is the largest asset on the most important page and the first thing a visitor downloads.

Related: `@nuxt/image`'s `format: ["avif", "webp"]` only takes effect through `<NuxtPicture>`. `<NuxtImg>` serves the source format unless told otherwise per use. Confirmed against a live render — IPX does serve both (`f_avif` → `image/avif`, `f_webp` → `image/webp`), so the delivery layer works and the components simply have to opt in. The critique corroborated this: every rendered `_ipx/` URL carries only `q_80`, no format modifier.

**Fix.** Replace the plain `<img>` with `<NuxtPicture>` so the hero negotiates AVIF → WebP → source, add `sizes` for the responsive set, and mark it `preload` / `fetchpriority="high"` since it is the LCP element. Then audit every other `<img>` and `<NuxtImg>` on the site for the same opt-in — `index.vue` uses 5 raw `<img>` against 23 `<NuxtImg>` elsewhere. Give it a real `alt` while there. *(The audit checked dark mode: the hero PNG is transparent, so it does not show a white box on the dark hero.)*

Same audit, same pipeline gap: the seven board portraits ([association.vue:114-119](app/pages/association.vue#L114-L119)) are 800×800 sources (1.1 MB total) rendered into 128px slots with no `width`, `height` or `sizes`. The full-size image is fetched and layout shifts while it loads.

**Done when.** The hero requests an `/_ipx/` URL, returns `image/avif` to a supporting browser, and the largest hero variant is well under 100 KB.

## 10. Raster logos used where vector already exists — P2 · DONE ✅

**Status — 2026-10-03, partial.** The homepage call site is done: "Made with COMPAS" uses the new `CCompasMark.vue`, an inline SVG of the outline mark (from `compas_icon_white_sm.svg`) filled with `currentColor`. The nav and footer still load PNGs and can reuse it.

**Status — 2026-10-03, done.** The footer uses `CCompasMark`. The nav uses the new `CCompasLogo.vue`, the full lockup (outline mark and spaced wordmark) taken from `compas_white.svg` and filled with `currentColor` (`text-primary`). It reads in both themes, so no per-theme file swap is needed. The nav mark changes from the filled disc to the outline style used everywhere else. Nothing references a raster logo any more, and the four PNGs are deleted (`compas_default.png`, `compas_logo_blue.png`, `compas_icon.png`, `compas_icon_white.png`). The SVG masters stay.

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

*Carried from the pre-critique backlog. Note: item 2 keeps the sponsor tiers but drops their placeholder logos. This becomes critical-path when item 2's logo wall (fix step 6) or the Association roster's institution logos are built.*

**Evidence.** Five of fifteen partners ship EPS or PDF vector alongside their raster: BRG, ETH, ITA, NCCR, VUB. The other ten are raster-only. Nothing can read the vector today — ImageMagick delegates EPS/PDF to Ghostscript, which is not installed, so `npm run optimize:media` fails on them by design with an explicit install instruction.

**Fix.** Two separate steps, and the distinction matters:

- `brew install ghostscript` lets ImageMagick **rasterize** EPS/PDF at high quality. Enough to feed the normal AVIF/WebP path.
- Producing true **SVG** needs a vector converter — `inkscape`, `pdf2svg`, or `mutool`. None is installed. Only this preserves the logo as vector, which is what a logo wall actually wants.

Decide which of the five are worth true vector conversion; run the rest through the raster path. The remaining ten raster-only partners already convert cleanly (the full set went 1.6 MB → 579 KB, 64% smaller).

**Done when.** Every partner mark renders crisply on the logo wall in both themes, with vector used wherever an original exists.

## 12. Cleanup and copy — P3 · DONE ✅

- **`CIndexHeader.vue` is dead code** — zero references repo-wide. It also encodes a One Signal violation (`text-primary` on a non-link `h1`); do not resurrect as-is.
- **`working_groups.groups`** in `content/association.yml` define no `members` key, so the Members block at `association.vue:110-128` is unreachable.
- **`association.yml:5-6`** defines `hero.title` / `hero.description` but the page binds `page.title` / `page.description` — a maintainer editing hero copy sees no effect. This breaks Product Principle 5.
- Association hero headline reads "Community" while the nav item reads "Association" — click target and landing label disagree.
- `index.vue:254` typo: description ends with `ecosystem/`.
- `content/branding.yml` carries the slogan and mission; neither appears on any surface.
- Commented-out `UPageCard` blocks at `association.vue:168-172` and `:201` leak HTML comments into shipped markup.
- `association.yml:17` says "core extensions". PRODUCT.md's terminology is "core add-ons". -> PRODUCT.md is wrong.
- Institutions list: "Concrete Structures and Bridge Design" has no institution after it. "Zürich" and "Zurich" are mixed. Design++ uses a long form while the others follow "(ETH Zurich)". -> "Zürich" everywhere.
- The individual members list includes two organisations: "Fab Foundation Poland" and "Svelte & Partners". Confirm the category.
- Member names use `truncate` ([association.vue:247](app/pages/association.vue#L247)) with no `title`, so long names are cut with no way to read them.
- `social.yml` labels the X account "Twitter".
- The Working Groups copy repeats each group's topic badges verbatim in its description, and uses "Compas Core" in mixed case.

**Status — 2026-09-30.** `CIndexHeader.vue` deleted. The unreachable working-group Members block and its schema key are gone. The hero now binds `hero.title` / `hero.description` / `hero.links`, headline reads "Association", and the legal purpose statement moved to `mission.description` under "Our Mission"; top-level `description` is a one-line SEO/share text. Typo fixed. `branding.yml` `slogan` / `mission` removed along with their schema keys (unused, and generic copy that PRODUCT.md would not sign off). The commented-out `UPageCard` blocks were already gone. PRODUCT.md terminology now says "core extensions". Institutions all follow "Unit (Institution)" with "Zürich"; the footer address too. Member names carry a `title`. `social.yml` says "X" with the X icon. Working-group descriptions no longer repeat their badges; "COMPAS core library", "GitHub Actions". **Open for the maintainers:** whether "Fab Foundation Poland" and "Svelte & Partners" belong under institutions; the hero title "Become a member" duplicates its button label.

## 13. News reads as ten copies of one card — P1 DONE ✅

**Command:** `/impeccable clarify` (copy, script) + `/impeccable typeset` (post measure) · **Target:** `app/pages/news/`, `app/composables/useNews.ts`, `scripts/generate-release-img.mjs`

**Evidence.** The release pipeline has run: `content/news/` now holds 10 release posts (2.9.0 → 2.15.1) and no events or announcements.

- **All 10 descriptions read "New Release X.Y.Z"**, so the card text restates the title.
- **Every card image is the same blue-gradient tile.** DESIGN.md bans gradients containing blue.
- **Every card carries the same "Release" badge.** A badge on 100% of cards carries no information, the same failure as the Founding badge in item 1.
- **9 of 10 posts end with an empty `### Removed` heading.** 2.14.1 also has an empty `### Added`.
- **Post prose has no measure.** [news/[...slug].vue:76-81](app/pages/news/[...slug].vue#L76-L81) lets body text run to the 95rem container width. This breaks the Wide Bench Rule and DESIGN.md's 65–75ch body measure.
- **Dates can show the wrong day.** [useNews.ts:17](app/composables/useNews.ts#L17) parses `"2025-02-04"` as UTC midnight and formats it in local time. Visitors west of UTC see Feb 3, and server and client output can differ (hydration mismatch).
- **Card images use the post title as `alt`**, directly above the same title in a heading, so screen readers announce it twice.
- **The empty state is addressed to maintainers:** *"Add markdown files in content/news to populate this page."*
- The index sets no `useSeoMeta` (see item 7).

**Fix.**

- Have `generate-release-img.mjs` write a real one-line summary from the release body and drop empty changelog sections.
- Constrain the post body to a prose measure.
- Pass `timeZone: "UTC"` in `formatNewsDate`.
- Set `alt=""` on card images.
- Rewrite the empty state for visitors.
- Once other post types exist, show the type badge only when it distinguishes cards.

**Status — 2026-09-23, `/impeccable clarify`.** Done: the generator writes the first changelog entry plus a count of the rest as `description` and drops empty `###` sections, and all 10 posts were regenerated through it. The body holds `max-w-prose`, dates format in UTC, card and hero images use `alt=""`, the empty state speaks to visitors and links to GitHub releases, and the type badge shows only when post types differ. `/impeccable typeset` then moved metadata below titles (no eyebrow), put card descriptions on the 16px body floor, marked dates up as `<time>` with tabular figures, hid the author when every post shares it, set the post lede at weight 300 inside the prose measure, and let long identifiers in release notes wrap. `/impeccable polish` (rendered light/dark, 1440 and 390) fixed the generator escaping `<`/`>` inside code spans (`numpy&gt;=2` on 2.9.0/2.9.1); it now escapes prose only. The console hydration mismatch comes from `CNavBar` on every page, not from news. Final: descriptions are now a change count ("6 changes.") and each post ends with a link to its GitHub release; the gradient tile is kept as a documented DESIGN.md exception. `useSeoMeta` moves to item 7; non-release posts are editorial work for the maintainers.

**Content — question for the maintainers:** the news section needs events and announcements beside the releases. Candidates: Developer Day 2025 (the banner exists), the General Assembly, the Association's founding, the membership launch.

**Done when.** Two adjacent cards never share a description. Post prose holds a readable measure. Dates match the frontmatter in every timezone. No empty changelog heading renders.

## 14. Security hardening — P2

**Command:** `/impeccable harden`

- **`?group=` is reflected into trusted-looking copy.** [association.vue:37-40](app/pages/association.vue#L37-L40) prints any query string as *"You picked the … working group"* directly above the signup form. `{{ }}` escapes it, so there is no XSS. But `?group=…pay your invoice to IBAN…` renders attacker text in the Association's voice at the point of payment. Fix: accept the value only when it matches a name in `page.working_groups.groups`.
- **Unused `v-html`.** [association.vue:74-81](app/pages/association.vue#L74-L81) renders `page.about.description` with `v-html`. `about` exists in neither the schema nor the content. Delete the block rather than leave an HTML-injection path waiting for a key to be added.
- **The staging path is public.** The hash `baseURL` in [nuxt.config.ts:42](nuxt.config.ts#L42) looks like a private staging URL, but it is committed and `public/robots.txt` allows all crawling. If the staging deploy must stay private, protect it at the host, not by obscurity. CLAUDE.md also asks not to hardcode deployment-specific values.

**Done when.** No query parameter reaches rendered copy without an allow-list check. `v-html` appears nowhere in `app/`. The production deploy sends a CSP.

**Status — 2026-09-30, `/impeccable harden`.** `?group=` now renders only when it exactly matches a `working_groups.groups[].name`. Anything else shows no notice. The dead `page.about` block and its `v-html` are deleted, and `v-html` no longer appears in `app/`. `baseURL` stays in `nuxt.config.ts`, because a person runs the build and an env var would be one more step to forget. It now carries a comment saying the path is public, not secret: GitHub Pages sites are public, so a random path is not access control. **CSP, partly done.** GitHub Pages cannot send headers, so a `<meta http-equiv>` CSP ships from `nuxt.config.ts` with `object-src 'none'; base-uri 'self'; upgrade-insecure-requests`, directives that cannot break anything. **Open:** a `script-src`/`connect-src` allow-list. It needs `'unsafe-inline'` (Nuxt, color-mode and the MailerLite loader run inline), `'wasm-unsafe-eval'` (Nuxt Content's client-side SQLite), and MailerLite's origins. Test it in the browser once the signup form is live. `frame-ancestors` is ignored in a meta tag, so clickjacking protection is unavailable on GitHub Pages.

## 15. Font and payload weight — P2 · DONE ✅

**Command:** `/impeccable optimize` · **Target:** `nuxt.config.ts`, `app/composables/useNews.ts`

- **Two font modules are installed**: `@nuxt/fonts` and `@nuxtjs/google-fonts` ([nuxt.config.ts:6](nuxt.config.ts#L6)). The latter requests **11 weights** (Roboto 100–900, Roboto Mono 100–700, [nuxt.config.ts:33-39](nuxt.config.ts#L33-L39)), but DESIGN.md uses about four (Roboto 300/400/500, Roboto Mono 400/700). Keep one module and only the weights in use.
- **The news index loads every post body.** `useNewsList` does `.all()` with no `.select()` ([useNews.ts:2](app/composables/useNews.ts#L2)), so every changelog ships in the `/news` payload. Select only the card fields. This complements the existing `ponytail:` note in [news/index.vue:19-22](app/pages/news/index.vue#L19-L22).

**Done when.** One font module, only the weights in use, and the `/news` payload carries no post bodies.

## 16. Lazily load `news` page as you scroll down · DONE ✅

- Currently, all news items in the grid load at once
- Instead, load them lazily, because otherwise we pull a huge payload of data at once
- Load new news tiles with a small animation

**Status — 2026-09-23, `/impeccable shape`.** The payload premise didn't hold. The query already selects card fields only (item 15), and on this static site a client-side `.limit()/.skip()` would download the full news dump, bodies included. So we kept the one query and made the DOM and images lazy instead. An `IntersectionObserver` (400px margin) on the "Load more" row reveals the next 12 tiles, and the button stays for keyboard and no-JS use. From the second batch on, tiles fade in (200ms, opacity only, 40ms stagger) through native `@starting-style` (`starting:`), with no fade under `motion-reduce`. **Not yet checked in a rendered page.** With 10 posts it doesn't show up until there are more than 13.


## 17. Aesthetic feedback: softer dark mode, magenta highlight — P1 · DONE ✅

**Command:** `/impeccable colorize` · **Target:** `app/assets/css/main.css`, `app/app.config.ts`, `nuxt.config.ts`, `DESIGN.md`

**Feedback (2026-11-04):** a bit less contrast in the white-on-blacks, and add a magenta/pink accent. Maintainer rulings: magenta is a *highlight*, not an action; I propose the hex; the contrast fix targets dark-mode text.

**Status — 2026-11-04.**
- **COMPAS Magenta**, hue 350: `oklch(55% 0.21 350)` / `#C22182` in light, `oklch(72% 0.17 350)` / `#F072B3` in dark. Full 50–950 ramp in `main.css`, registered as Nuxt UI's `accent` colour (`nuxt.config.ts` `ui.theme.colors`, `app.config.ts` `ui.colors`). Badge text passes AA on its own 10% tint in both themes (4.7:1, 5.8:1), unlike blue badge text (3.7:1 on white).
- **Where it appears:** news type badges (index, featured, post header), "Founding" badges (currently hidden, because every listed member is founding), and the text-selection highlight. Working-group topic tags stay blue.
- **Dark mode:** highlighted ink → `slate-100`, Graphite → `slate-200` (was pure white), and the sunken ground (footer, hero/CTA gradient end) → new `void` token `oklch(17.5% 0.04 265)` instead of `slate-950`. Light mode is unchanged.
- **DESIGN.md:** One Signal Rule → **Two Signal Rule** (blue acts, magenta highlights, never on controls, links, headings or regions). The Colors, Badges and Do/Don't sections are updated. `.impeccable/design.json` is now stale; refresh it with `/impeccable document`.
- **Round 2 — 2026-11-04, after "I don't see the pink anywhere":** magenta now also marks package tier names (stack bands, package-page tier line), releases from the last 30 days (a dot and the version in the stack, a "New" badge on the package page), the place · year under projects (homepage and pathway photos), and the organisation under testimonials. The "Submit your project" and "Already using COMPAS?" buttons were suggested too, but they stay blue: they are actions.
- **Follow-up, not done:** the blue "News"/section eyebrows above hero titles are neither actions nor links. They break the Two Signal Rule, and the craft floor bans eyebrows. Remove them in a later pass rather than recolouring them.


## 18. Sponsorship enquiry form — P1 · DONE ✅

"Become a sponsor" linked to GitHub Sponsors; the maintainers want a contact form instead. It now opens a modal: [CSponsorEnquiry.vue](app/components/CSponsorEnquiry.vue) in a `UModal` over a blurred page. Esc or the close button cancels, focus starts in Name and returns to the trigger on close. The form takes name, organisation, email, tier (the open tiers or "Not sure yet") and an optional message, and posts the same way the membership signup does.

**MailerLite, created 2026-11-04:** group **Sponsor enquiries** (`203242366772971249`), embedded form **Sponsor enquiry (website)** (`203242371593274944`), and custom fields `sponsor_tier` and `message`. **Verified end to end:** a test enquiry stored name, company, `sponsor_tier` and `message` in the group. The test subscriber was then deleted. Fields the form's builder doesn't define *are* stored, which also settles the `workgroup` question for the membership form.

**To do in the MailerLite dashboard:**
- ~~Turn double opt-in off for this form.~~ **Done 2026-11-04.** A second test enquiry arrived as **active**, with tier and message stored. The test subscriber was then deleted.
- Optionally, add an automation that emails the board when someone joins the group.

**Newsletter (footer), verified 2026-11-04:** [CNewsletterSignup.vue](app/components/CNewsletterSignup.vue) posts to "Subscribe to the newsletter" (`153208783338735128`). A test signup through the real footer form landed as an active subscriber, source "webform", in **Newsletter subscribers**. There is no double opt-in, so it is immediate. The test subscriber was then deleted.

## 19. Pathway index on /packages: "too many lines" (Tom) — DONE ✅

Three alternatives to the ruled list were compared (quiet index, chips, photo tiles). **Option C, chips, was chosen on 2026-11-04.** The goals are flat `bg-elevated` chips with no borders, wrapping after "I want to", with "Or browse all packages" as a text link below. The other variants and the temporary `?pv=` switch are removed.

---

## Not yet triaged

Named in PRODUCT.md as in-scope work, not yet assessed by any critique pass:

- **Mission Control** (`https://compas.dev/mission-control`) — a separate Vite SPA with its own design language (Space Grotesk, JetBrains Mono, teal `#1fb6c9`) that must be brought into the site. PRODUCT.md calls it *"the single richest piece of 'this project is alive and maintained' proof the project owns"* — and it is currently **not linked from the nav, the homepage, the footer, or any reviewed surface**. Integrating it means reconciling two design languages, not adding a nav link. Worth its own `/impeccable shape` pass.
- **The documentation set** — scaffolded but largely unwritten. 10 content files are frontmatter-only with zero body; `content/docs/1.overview/1.introduction.md` has four headings and no prose under any of them. PRODUCT.md notes this is a known gap the maintainers are filling, not a design constraint.
- **The two cleared testimonials** (Mattis Koh / Mesh.ch, Jelle Feringa / Terrestrial) appear on no surface. They are confirmed for publication and are the only attributed third-party proof the project has. *Now slotted into item 2 (fix step 6).*
