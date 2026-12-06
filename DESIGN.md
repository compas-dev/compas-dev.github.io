---
name: COMPAS
description: The open source Python framework for computation in Architecture, Engineering and Construction.
colors:
  compas-blue: "#0092D2"
  graphite: "#294552"
  compas-magenta: "oklch(55% 0.21 350)"
  compas-magenta-dark: "oklch(72% 0.17 350)"
  paper: "#ffffff"
  surface-sunken: "oklch(96.8% 0.007 247.896)"
  border-hairline: "oklch(92.9% 0.013 255.508)"
  muted-ink: "oklch(55.4% 0.046 257.417)"
  body-ink: "oklch(37.2% 0.044 257.287)"
  deep-ink: "oklch(20.8% 0.042 265.755)"
  void: "oklch(17.5% 0.04 265)"
typography:
  display:
    fontFamily: "'Roboto Mono', monospace"
    fontSize: "clamp(3rem, 6vw, 4.5rem)"
    fontWeight: 700
    lineHeight: "1"
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Roboto Mono', monospace"
    fontSize: "clamp(1.875rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: "1.1"
    letterSpacing: "-0.025em"
  subhead:
    fontFamily: "'Roboto Mono', monospace"
    fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)"
    fontWeight: 700
    lineHeight: "1.25"
    letterSpacing: "normal"
  title:
    fontFamily: "'Roboto Mono', monospace"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: "1.5"
    letterSpacing: "normal"
  body:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.75"
    letterSpacing: "normal"
  lede:
    fontFamily: "Roboto, sans-serif"
    fontSize: "clamp(1.125rem, 2vw, 1.25rem)"
    fontWeight: 300
    lineHeight: "2rem"
    letterSpacing: "normal"
  label:
    fontFamily: "Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25rem"
    letterSpacing: "normal"
  code:
    fontFamily: "'Roboto Mono', monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.5"
    letterSpacing: "normal"
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
spacing:
  hairline: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.compas-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  button-primary-hover:
    backgroundColor: "rgb(0 146 210 / 0.75)"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
  button-primary-xl:
    backgroundColor: "{colors.compas-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.compas-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  button-ghost-hover:
    backgroundColor: "rgb(0 146 210 / 0.1)"
    textColor: "{colors.compas-blue}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.body-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  badge-subtle:
    backgroundColor: "rgb(0 146 210 / 0.1)"
    textColor: "{colors.compas-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-highlight:
    backgroundColor: "color-mix(in oklch, {colors.compas-magenta} 10%, transparent)"
    textColor: "{colors.compas-magenta}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.body-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
---

# Design System: COMPAS

## Overview

**Creative North Star: "The Open Workshop"**

COMPAS is a workshop with the doors open. The proof is lying on the bench: real vaults, real robots, real timber, real version numbers, real people with names and faces. The design's job is not to argue that the framework is credible — it is to get out of the way of evidence that already is. Where a startup landing page would reach for an illustration, this site reaches for a photograph of something that was actually built. Where it would reach for a statistic, it reaches for a repository.

The surface is plain on purpose. Flat tonal blocks, hairline rules, one blue that acts and one magenta that highlights, and monospace headings set in uppercase give the page the register of a technical document — but the workshop is a warm place, not a sterile one. Components respond when touched: colors shift, edges are rounded enough to feel handled rather than stamped. The severity lives in the layout; the warmth lives in the interactions and in the imagery.

The system carries two moods in one skin, and the split is deliberate. Long-form reading — docs, news, package records — stays quiet, dense, and unornamented. Moments that show the work — heroes, project galleries, member walls — get air, scale, and full-bleed imagery. The same tokens serve both; only the spacing and the image budget change.

**Key Characteristics:**

- Uppercase monospace headings against a humanist sans body — a document that knows it is about machines
- Two signal colours with separate jobs: blue for action, magenta for highlight. Neither is decoration
- Flat at rest, tactile on interaction: no shadow does what a color change can do
- Photography of real built work carries the emotional load; the interface stays neutral
- Adaptive secondary: the structural ink inverts between themes instead of dimming
- Wide measure (95rem / 1520px) — the workshop has a big bench

## Colors

A cool neutral slate ground carrying three colours: one saturated blue that means "act or follow this", one magenta that means "this is new or notable", and one deep desaturated ink that carries structure.

### Primary

- **COMPAS Blue** (`#0092D2`): The brand's own blue, the color of the compass mark. It appears on primary buttons, links, active navigation, focus rings, selected filter chips, and badge fills at 10% opacity. It is the only saturated color in the system, which is precisely what gives it authority. It does not tint backgrounds, it does not appear in gradients, and it never carries body text. The one exception is the generated release artwork (`scripts/generate-release-img.mjs`): a diagonal `#0092D2` → `#003a54` gradient behind the white wordmark. It is an image, not UI chrome, and it appears only as news card and post hero art.

### Secondary

- **Graphite** (`#294552`): A deep, desaturated blue-slate that reads as pencil rather than as color. It carries the wordmark, structural headings, and any element that needs weight without signal. It is theme-adaptive by design: it is `#294552` in the light theme and `slate-200` in the dark theme (never pure white, which glares on the dark ground), so it always reads as "the structural ink of the page" rather than as a fixed hue. Treat it as a role, not a swatch.

### Highlight

- **COMPAS Magenta** (`oklch(55% 0.21 350)`, `#C22182`; `oklch(72% 0.17 350)`, `#F072B3`, in dark): Hue 350, about 115° from COMPAS Blue, so the two read as a pair rather than as neighbours. Nuxt UI exposes it as `color="accent"` (`text-accent`, `bg-accent/10`), which resolves to magenta-600 in light and magenta-400 in dark. Both pass AA as badge text on their own 10% tint (4.7:1 and 5.8:1). It marks what is new or notable, and identifying metadata:
  - news type badges, "Founding" markers and "New" release badges;
  - the dot and version on a package released in the last 30 days, measured from the Mission Control snapshot;
  - tier names: the package-stack band labels and the tier line on a package page;
  - the place · year line under each project, and the organisation under each testimonial;
  - the text-selection highlight.

  It is never a button, a link, a focus ring, a content heading, or a background wash. The stack's tier names are the one heading exception, because they work as labels for the chips beside them.

### Neutral

The neutral ramp is Tailwind's `slate` — cool, faintly blue, sympathetic to both brand colors.

- **Paper** (`#ffffff`): Default page and card background in the light theme.
- **Surface Sunken** (`slate-100`): The footer ground and the fill behind copyable snippets; the only tonal recession in the system.
- **Border Hairline** (`slate-200`): Every rule, divider, card edge, and list separator.
- **Muted Ink** (`slate-500`): Secondary text — descriptions, metadata, footer links, captions.
- **Body Ink** (`slate-700`): Default body text in the light theme.
- **Deep Ink** (`slate-900`): Highlighted text and headings in the light theme; the page ground in the dark theme.
- **Void** (`oklch(17.5% 0.04 265)`, token `void`): The footer ground and the end stop of hero/CTA gradients in the dark theme. It sits between `slate-900` and `slate-950`, so the dark theme recedes without reaching near-black.
- **Dark text:** highlighted ink is `slate-100`, not white; body stays `slate-200`. Pure white text does not appear in the dark theme.

### Named Rules

**The Two Signal Rule.** COMPAS Blue marks the next action and nothing else. If a screen has more than one blue thing competing for the eye, one of them is decoration and must be removed. Blue is never a background wash, never a gradient stop, and never applied to a heading that is not itself a link. COMPAS Magenta marks what is new or notable and is never clickable on its own merit: if a magenta thing invites a click, it should be blue. The two never share an element, and magenta stays small: a badge, a marker, never a region.

**The Adaptive Ink Rule.** Graphite is a role, not a hex. Anything given `text-secondary` must remain legible when it flips to `slate-200` in the dark theme. Never place Graphite on a mid-tone fill that works in only one theme.

**The Cool Ground Rule.** All neutrals come from `slate`. Never introduce a warm gray, a pure `#000`, or an off-white paper tone; the cool cast is what keeps the blue from looking cheap.

## Typography

**Display Font:** Roboto Mono (monospace fallback)
**Body Font:** Roboto (sans-serif fallback)
**Label/Mono Font:** Roboto Mono — the display and code face are the same family

**Character:** A monospace display face set uppercase against a neutral humanist sans. The pairing reads as technical documentation rather than marketing: headings look typed, bodies look written. Roboto Mono's even rhythm makes uppercase settings legible at large sizes where most typefaces would turn into a wall, and its fixed advance gives headings a faint drafting-table cadence. Roboto carries every running text, at light weights in ledes and regular in body.

### Hierarchy

- **Display** (700, `3rem` → `4.5rem`, line-height 1, tracking tight, **uppercase**): Page heroes only. One per page.
- **Headline** (700, `1.875rem` → `3rem`, line-height 1.1, tracking tight, **uppercase**): Section titles.
- **Subhead** (700, `1.25rem` → `1.5rem`, line-height 1.25, **uppercase**, utility `text-subhead`): Subsection headings inside a section, such as roster groups. It closes the step between Headline and Title, so the ramp runs 72 → 48 → 24 → 18 → 16 with no gap wider than 2:1.
- **Title** (700, `1.125rem`, **uppercase**): Card titles, tier names, working-group names. Uppercase applies to every `h1`–`h6`, so small headings are shouty by default — use a non-heading element when a label should stay calm.
- **Lede** (300, `1.125rem` → `1.25rem`, line-height 2rem): Hero and section descriptions. Light weight is what keeps a large paragraph from competing with the heading above it.
- **Body** (400, `1rem`, line-height 1.75): Running text, docs prose, news articles. Hold to 65–75ch.
- **Label** (500, `0.875rem`): Buttons, navigation, badges, form fields.
- **Code** (400, `0.875rem`): Install commands, package names, inline identifiers. Rendered through Shiki in content blocks: `github-light` in the light theme, `github-dark` in the dark theme.

### Named Rules

**The Uppercase Is Structural Rule.** Every `h1`–`h6` is uppercase Roboto Mono at 700. This is a global rule in `main.css`, not a per-component choice. It means heading level is a typographic commitment, not just a semantic one — never reach for `h4` to get a small bold line. Use a `div` or `p` with label typography instead.

**The Two Voices Rule.** Monospace announces, sans explains. Never set running prose in Roboto Mono, and never set a section heading in Roboto. A code snippet is the one place the two meet, and there the mono is content, not voice.

**The Light Lede Rule.** Descriptions under a display or headline are weight 300. Bumping them to 400 collapses the hierarchy and makes the section read as two competing headings.

## Layout

A wide, centered single-column rhythm. The container is **95rem (1520px)** — deliberately wider than Nuxt UI's 80rem default, set via `--ui-container`, which gives project photography and package grids room to breathe on large displays. Text blocks do not use the full width; long-form prose is constrained to a readable measure inside it.

The vertical rhythm is section-based rather than grid-based. Sections stack with generous padding and are separated by full-bleed hairline rules; the rule, not the whitespace, is what marks a boundary. The spacing scale is Tailwind's 4px base, and the steps that do real work are 8, 12, 16, 24, 32, 48, and 64px. Card grids are 1 column on mobile, 2 at `sm`, 3 at `lg`. The sticky header is 64px (`--ui-header-height`).

Breakpoints are Tailwind defaults: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. Navigation collapses to a slide-over body panel below `sm`. Display type steps down from 4.5rem to 3rem at the same breakpoint, which is the single largest responsive change in the system — heroes are designed at both sizes, not scaled between them.

### Named Rules

**The Hairline Boundary Rule.** Sections are separated by a 1px `slate-200` rule, not by a background change. Tonal recession is reserved for the footer and copyable snippets; if every section has its own tint, the page becomes a stack of unrelated boxes.

**The Wide Bench Rule.** The 95rem container exists for evidence — photography, logo walls, package grids. Prose never fills it. If a text block is running to the full container width, it is missing a measure constraint.

## Elevation & Depth

**This system is flat.** There is no shadow vocabulary and none should be invented. Depth is expressed through three mechanisms only: hairline borders, tonal background recession (`slate-100` in light, `slate-950` in dark), and two soft vertical background gradients on hero and CTA sections (`slate-50` → white in light, `slate-900` → `slate-950` in dark). That gradient is the softest edge in the entire system and is confined to those two section types.

Shadows are permitted only as a response to state on genuinely floating surfaces — dropdown menus, popovers, modal overlays — where the browser and Nuxt UI provide them. Nothing that sits in the page flow lifts off it.

### Named Rules

**The Flat-At-Rest Rule.** No element in document flow carries a shadow at rest. Cards, sections, images, and buttons are defined by their edges and fills. If a card needs to feel separated, give it a border, not a shadow.

**The Warmth Without Lift Rule.** Tactility is the job of color and motion, not elevation. A control acknowledges the cursor by shifting its fill (solid buttons to 75% opacity, ghost buttons to a 10% blue wash) over a 150ms color transition. It does not rise, glow, or scale. The one sanctioned exception is imagery: project photographs scale to 105% over 300ms inside a fixed frame, because the photograph is the content and deserves the emphasis.

## Shapes

Small, consistent radii on a 4px base (`--ui-radius: 0.25rem`), scaling `xs` 2px, `sm` 4px, `md` 6px, `lg` 8px, `xl` 12px, `2xl` 16px, `3xl` 24px. Buttons, inputs, and badges take `md` (6px); cards and image frames take `lg` (8px). Nothing in the system is a pill, and nothing is a hard square — 6px is the house corner, soft enough to feel handled, tight enough to stay technical.

Borders are 1px and always `slate-200` / `slate-800`. Images are clipped to `lg` and cropped to a fixed frame with `object-cover` so a gallery stays on a grid regardless of source aspect ratio. Icons are line-weight, 16–24px, drawn from Heroicons with Lucide and Simple Icons for supplementary and brand marks.

Imagery ships in modern formats: AVIF with a WebP fallback for stills, AV1/WebM with an H.264/MP4 fallback and an AVIF poster for motion. Delivery variants are negotiated by `@nuxt/image` (AVIF → WebP → source); sources are pre-optimized by `npm run optimize:media`. Brand and partner marks are SVG wherever a vector original exists, so they stay crisp at any size and invert cleanly between themes.

### Named Rules

**The House Corner Rule.** 6px on controls, 8px on containers. A radius outside the scale — a pill button, a perfect square, a 24px card — is a deliberate signal and needs a reason.

**The No-GIF Rule.** Animation is video, never GIF. A GIF cannot be quality-tuned, cannot be paused, ignores `prefers-reduced-motion`, and costs roughly fifty times its AV1 equivalent. Any animated source becomes `<video>` with a poster frame, `muted`, `playsinline`, and a reduced-motion guard that falls back to the poster.

**The Never-Inflate Rule.** A "modern format" that weighs more than the file it replaces is not an optimization. Flat marks in particular re-encode larger under photographic settings; when every candidate loses to the source, keep the source.

## Components

### Buttons

- **Shape:** House corner (`rounded-md`, 6px), medium label weight (500), `transition-colors`.
- **Primary (solid):** COMPAS Blue fill, white label. Padding `6px 10px` at default `md`; heroes use `xl` at `10px 14px`. This is the page's one signal — at most one per view.
- **Hover / Active:** Fill drops to 75% opacity. No lift, no shadow, no scale.
- **Ghost:** Transparent, blue label, hover fills with blue at 10%. The default for tertiary and in-card actions ("Join this group").
- **Neutral ghost:** Used for icon-only controls — theme toggle, social links in the footer.
- **Disabled:** 75% opacity, `cursor-not-allowed`.

### Badges

- **Style:** `subtle` variant — 10% fill, coloured label, 1px inset ring at 25%, `rounded-sm`.
- **Colour:** `accent` (magenta) for what is new or notable: news type badges, "Founding" markers on member and institution lists. Working-group topic tags remain `primary`.
- **Use:** Informational only; a badge is never a control.

### Cards / Containers

- **Corner Style:** `rounded-lg` (8px).
- **Background:** Paper in light, `slate-900` in dark.
- **Shadow Strategy:** None. See Elevation & Depth.
- **Border:** 1px hairline.
- **Internal Padding:** 24px.
- **Title:** Mono 700 at `1.125rem`, not uppercased, because card titles carry package identifiers; description in sans at `1rem`, muted ink. Set in `app.config.ts` for `pageCard` and `pageFeature`.

### Inputs / Fields

- **Style:** Paper fill, 1px hairline ring inset, `rounded-md`, label typography. Leading icons at 20px in muted ink.
- **Focus:** Ring shifts to COMPAS Blue at 2px inset. The focus ring is the only place blue appears without being clicked, and it must never be removed.
- **Pairing:** Inputs sit flush beside their submit button with an 8px gap (the footer newsletter form is canonical).

### Package Chips and the Trace

- **Chip:** a package identifier as a link, in Roboto Mono at `0.875rem`, not uppercased, with the latest version in muted Roboto beside it. House corner, 1px hairline, no fill at rest; hover fills with the elevated surface. Archived packages get a dashed edge and a struck-through name. Chips are the unit of every package list, on the index and on package pages.
- **Stack band:** a tier is a hairline-ruled row, not a box: the tier name (uppercase mono, Graphite) and a one-line role in a 15rem column, the chips flowing beside it. Bands read from the core down, each building on the ones above it.
- **Pathway rail:** on the Packages page, the packages of a goal in the order they come into play: a vertical hairline rail with a small Graphite node per step, each step a chip with its one-line role beneath. Built projects that combined them sit beside it as photographs, so a list of identifiers is always paired with real work.
- **Trace:** pointing at or focusing a chip marks its links and dims the rest to 55%. What it builds on takes a COMPAS Blue edge, what builds on it a Graphite edge; the chip itself also gets the 10% blue fill. Labels stay in highlighted ink, because blue text on paper fails contrast at chip size. A readout above the stack names the links in words, so the colours are never the only carrier; it sticks under the header from `lg` up and scrolls away on smaller screens, where a tap opens the package page instead.

### Navigation

- **Header:** 64px tall, sticky, hairline bottom border, paper ground. Wordmark image left at 36px; menu and theme toggle right.
- **Items:** Label typography with a leading Heroicon. Default muted ink; hover to highlighted; **active is COMPAS Blue**. Active state resolves on the route's first path segment, so a nested docs page keeps its top-level item lit.
- **Mobile:** Below `sm` the menu collapses into the header's slide-over body panel, rendered vertically at full label size.
- **Footer:** Sunken ground, multi-column link lists, hairline separator above the copyright row, MIT license link with a dotted underline.

## Do's and Don'ts

### Do:

- **Do** keep COMPAS Blue (`#0092D2`) to a single signal per view — the primary action, the active nav item, or the focus ring.
- **Do** use COMPAS Magenta (`color="accent"`) only to mark something as new or notable, at badge or marker scale.
- **Do** set every heading in uppercase Roboto Mono at 700; it is a global rule, so pick heading levels for structure and reach for label typography when you want a small calm line.
- **Do** separate sections with a 1px hairline rule rather than a background change.
- **Do** express interaction through color and a 150ms `transition-colors`, and let photographs — and only photographs — scale on hover.
- **Do** use real photography of built COMPAS projects in every image slot, cropped to a fixed frame with `object-cover` and clipped to 8px.
- **Do** let the 95rem container serve evidence — galleries, logo walls, package grids — while prose stays at a 65–75ch measure inside it.
- **Do** treat Graphite as a theme-adaptive role that inverts to `slate-200` in dark, and verify both themes before calling a surface finished.
- **Do** run every new image and video through `npm run optimize:media` before it enters the repository — AVIF + WebP for stills, AV1/WebM + H.264/MP4 + AVIF poster for motion.
- **Do** give every `<video>` a poster frame, `muted`, `playsinline`, and a `prefers-reduced-motion` path that shows the poster instead of playing.

### Don't:

- **Don't** add shadows to anything in document flow. Cards and sections are defined by edges and fills, not by lift.
- **Don't** introduce a third accent colour, a gradient that contains blue or magenta (release artwork excepted, see COMPAS Blue), or a warm gray. The palette is one blue, one magenta, one graphite, and the cool slate ramp.
- **Don't** put magenta on a control, a link, a heading or a large surface, and don't use pure white text in the dark theme.
- **Don't** reproduce the abandoned Webflow build (`compas-6f6dce.webflow.io`). It is a confirmed anti-reference; its patterns carry no authority here.
- **Don't** reach for generic SaaS landing-page devices: gradient-mesh hero blobs, floating glass cards, fake dashboard mockups, purple-to-blue washes, or animated counters. COMPAS is not a startup pitch.
- **Don't** use stock photography. No Unsplash or Pexels imagery may stand in for real work, including as a placeholder in shipped code — an honest empty frame is better than a borrowed one.
- **Don't** let a page collapse into undesigned academic plainness either: walls of unbroken text, default list styling, and zero imagery are the opposite failure and equally out of bounds.
- **Don't** set running prose in Roboto Mono or section headings in Roboto.
- **Don't** remove the blue focus ring from any interactive element.
- **Don't** ship a GIF, an unoptimized PNG or JPEG, or a source-resolution MP4. There is a pipeline; use it.
- **Don't** rasterize a logo that has a vector original — BRG, ETH, ITA, NCCR and VUB all ship EPS/PDF that should become SVG.
- **Don't** use `UPageCard`'s spotlight effect without overriding `--spotlight-color`; it resolves to Nuxt UI's default green, which is the one place an off-brand color can still leak into the page.
