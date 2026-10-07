---
target: homepage (app/pages/index.vue)
total_score: 19
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 4
target_identity: "file:/Users/gcasas/eth/projects/compas-dev/compas.dev/app/pages/index.vue"
target_fingerprint: "sha256:0cd36f16e46e73a0d002c81ce2fd6a706ca63167aa4bf50e2ceecff6ce46f1dd"
target_path: /Users/gcasas/eth/projects/compas-dev/compas.dev/app/pages/index.vue
timestamp: 2026-10-03T14-13-23Z
slug: app-pages-index-vue
---
Method: dual-agent (A: design review · B: detector + browser evidence)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | "Forum" renders as the active nav item on the homepage (verified); the newsletter submit silently does nothing |
| 2 | Match System / Real World | 3 | Real projects, places, labs; feature copy leans on jargon ("breps", "volumetric meshes", "data classes") |
| 3 | User Control and Freedom | 3 | Skip link and clear nav; external project links give no cue |
| 4 | Consistency and Standards | 2 | Blue spread across ~17 elements; feature titles sans vs card titles mono; three focus-ring styles |
| 5 | Error Prevention | 2 | Newsletter accepts an address and discards it |
| 6 | Recognition Rather Than Recall | 3 | Clear labels; install command visible and copyable |
| 7 | Flexibility and Efficiency | n/a | Persuade surface; the copy pill is the only accelerator it needs |
| 8 | Aesthetic and Minimalist Design | 2 | Generic Features and Support grids; dead whitespace bands; two empty sponsor tiers end the page |
| 9 | Error Recovery | 2 | Copy failure is honest; newsletter has no success or error state |
| 10 | Help and Documentation | n/a | Docs live elsewhere; the page only has to route to them |
| **Total** | | **19/32** | **Acceptable (59%)** |

## Design Specificity Verdict

LLM assessment: about half authored. The hero render, the 18-mark mask logo wall, the Made with COMPAS gallery, the real Blender/JupyterLite captures, the install pill and the uppercase mono voice could only be COMPAS. The Features eyebrow and six-icon grid, the four-icon Support list, the tiered Sponsors block and the "Made Simple" headline are a stock Nuxt UI landing template with COMPAS words in it, and they frame the proof on both sides.

Deterministic scan: CLI `impeccable detect` on index.vue and all rendered components returns 0 findings. In-page detector (1440 and 390): real findings are low-contrast on the "Features" eyebrow (#0092d2 on white, 3.5:1, index.vue headline prop) and footer `text-muted` on slate-100 (4.3:1, CFooter.vue:11), plus a ~94ch caption line at 1440 (Use Anywhere figcaption). `overused-font` (Roboto) is factual but a brand choice. False positives: `bounce-easing`, `marquee` ×5 and `layout-transition` match unused Nuxt UI progress/carousel classes compiled into the stylesheet (nothing in app/ uses them, nothing runs). `image-hover-transform` ×8 is the photo hover DESIGN.md explicitly sanctions. No missing alt, no placeholders, no overflow, heading outline intact, no 4xx.

## Overall Impression

The evidence is now real and well presented, and it is the best thing on the page. The problem has moved from "no proof" to "proof framed by template": the strongest section sits ~2,800px down (≈4,900px on mobile), blue no longer means anything, and the page ends on two empty boxes and a form that discards input. The single biggest opportunity is the ending: turn it into the Association's real case (founded 2023, member-governed, CHF 10/100/1000, one Join action).

## What's Working

- Made with COMPAS gallery: real built work with place · year, lab and credit as readable text; stretched-link cards; 4:3 frames; the sanctioned photo hover with a reduced-motion guard.
- The logo wall: 18 brand palettes as one mask-filled ink that flips with the theme, optically sized, every mark labelled.
- Install pill + CCopyButton: in the hero row, 2s check swap, honest "Copy failed", aria-live announcement.

## Priority Issues

**[P1] Blue no longer signals anything (One Signal Rule).** Solid Get Started plus blue-tinted Documentation; "Forum" falsely active on the homepage (CNavBar.vue:25: the external URL and "/" both split to "", so isTreeActive is true, verified in the browser); blue "Features" eyebrow (also 3.5:1 contrast); ~11 blue section/feature icons; second solid CTA "Learn to use it in your workflow"; blue compass mark in the gallery title; third solid CTA "Become a sponsor". Fix: neutral outline Documentation; muted/Graphite icons and no eyebrow; ghost/text link for secondary CTAs; Graphite mark; skip active logic for external `to`. Command: /impeccable quieter.

**[P1] The page ends on absence, and the Association is invisible.** Newsletter is `@submit.prevent` with no handler (CFooter.vue:19-22); footer PACKAGES/ASSOCIATION/NEWS headings render over empty lists; dark-mode Subscribe is white-on-white with no visible label; nothing on the homepage mentions the Association, its founding, governance or the real CHF tiers; the last section shows two "No … sponsors yet" boxes and a GitHub Sponsors heart button. Note: the Founding/Gold/Silver sponsorship tiers were confirmed as real by the maintainers (PLAN.md item 2); the issue is that empty tiers are the closing image, not that the tiers exist. Fix: add a closing "Back the Association" section (founded 1 March 2023, Zurich, public benefit, three CHF tiers, one Join button), demote or fold sponsorship into it, wire or hide the newsletter, repair the footer. Commands: /impeccable shape, then /impeccable harden.

**[P1] The proof is buried behind generic content.** Order today: hero, logos, six-item Features grid (lede ~180ch at 1440), Use Anywhere, then the gallery. Fix: hero, logos, Made with COMPAS, testimonials, then a condensed "what it is" built on Create / Connect / Share (PRODUCT.md's agreed framework) merged with Use Anywhere; move the badge panel to the closing contribute area. Commands: /impeccable layout, /impeccable distill.

**[P1] Keyboard focus and header semantics.** Copy buttons (hero and badge panel) show no visible focus (ghost UButton on bg-muted); the header nests the logo NuxtLink inside UHeader's own title link, giving an invalid nested anchor, two tab stops and the accessible name "Nuxt UI" (verified; also the source of the long-standing hydration warning); project-card focus outline renders slate, not COMPAS Blue, and outlines only the title text. Fix: focus-visible ring on CCopyButton; use UHeader's title/`to` or `#left` slot instead of nesting; ring the card via :has(:focus-visible) in primary. Commands: /impeccable harden, /impeccable audit.

**[P2] Typography and measure drift.** Hero lede at weight 400 (Light Lede Rule); Features lede ~1,250px wide (65–75ch rule); pageFeature titles in Roboto, not mono 700; all six h2 identical so sections cannot be ranked; footer muted text 4.3:1. Fix: font-light on hero/section descriptions; max-w on section ledes; mono feature titles; footer text one step darker. Command: /impeccable typeset.

## Persona Red Flags

**Jordan (first-timer):** "Computation in AEC Made Simple" never says what you write or what it does; jargon in feature copy; Get Started and "Learn to use it in your workflow" both go to /docs/overview/installation beside a third Documentation path; no readable code on the page; Support items "Community Forum" and "Official Documentation" are not links.

**Riley (stress tester):** newsletter silently drops input; label-less dark Subscribe button; nested anchor named "Nuxt UI"; false-active Forum; invisible copy-button focus; footer headings over nothing; "Become a sponsor" opens a new tab without a cue.

**Casey (mobile, 390):** 12,050px page with proof starting ~40% down; logo-wall microtext (NCCR, BFH, UofT, Design++) unreadable at 0.7 scale; install pill wraps to its own line; badge snippets truncate to `[![made with COMPAS](h…`; Features lede is a ~10-line centred block.

**Association prospect (head of a firm's computational group):** no mention of the Association above the footer; no founding date, board, public-benefit status, tiers or Join; only funding ask is a GitHub Sponsors heart; two empty tiers signal thin backing; no maintenance signal (release, activity, Mission Control); empty ASSOCIATION footer column.

## Minor Observations

- Dark hero gradient ends at slate-950 while the page is slate-900: a visible seam above the logo wall.
- ~180px dead band under the hero actions at 1440.
- Terrestrial and Vaulted are symbol-only and unrecognisable at wall size; GKR's scattered letters read like a glitch; `title` tooltips help mouse users only.
- Support photo is vertically centred against a taller text column.
- "etc", "Plug in only what you need!", and the "Made Simple" claim.
- Uppercase headings turn HiLo and KnitCandela into HILO and KNITCANDELA.
- Jelle Feringa's quote ends by restating its first sentence (cleared verbatim, so trim only with his consent).

## Questions to Consider

- If the gallery is the best proof, why is the hero a render rather than Striatus or Semiramis as built?
- What would a visitor lose if the six-item Features grid were deleted?
- Should the page's last word be an empty Gold tier, or "Founded 2023, governed by its members, join from CHF 10"?
- Can "Made Simple" be defended to a PhD student who clicks Documentation and lands on scaffolded pages with empty headings?
