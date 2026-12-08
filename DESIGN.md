---
version: alpha
name: Orza
description: "Orza is the component library of the Rwaft platform, served at orza.rwaft.live. Dark-first and monochrome, with one signal-flare accent and motion that has a purpose. Draws on Vercel Geist, Vengeance UI, 21st.dev and Framer."
colors:
  background: "#050505"
  surface: "#0A0A0B"
  surface-raised: "#111113"
  surface-overlay: "#18181B"
  border: "#1F1F23"
  border-strong: "#2E2E33"
  primary: "#EDEDED"
  on-primary: "#050505"
  secondary: "#A1A1AA"
  tertiary: "#808089"
  flare: "#FF5B1F"
  flare-hover: "#FF7A47"
  flare-muted: "#FF5B1F1F"
  on-flare: "#0A0A0A"
  info: "#3B9EFF"
  success: "#2BD67B"
  warning: "#FFB224"
  danger: "#FF4D5E"
  light:
    background: "#FFFFFF"
    surface: "#FAFAFA"
    surface-raised: "#F4F4F5"
    surface-overlay: "#FFFFFF"
    border: "#E4E4E7"
    border-strong: "#D4D4D8"
    primary: "#0A0A0A"
    on-primary: "#FAFAFA"
    secondary: "#52525B"
    tertiary: "#71717A"
    flare: "#C2410C"
    flare-muted: "#C2410C14"
typography:
  display-xl:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 72px
    fontWeight: 600
    lineHeight: 72px
    letterSpacing: -3.6px
  display-lg:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 60px
    letterSpacing: -2.52px
  display-serif:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 72px
    letterSpacing: -1.44px
  headline-lg:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -1.6px
  headline-md:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -1.12px
  headline-sm:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.72px
  title-md:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.36px
  body-lg:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  body-md:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  body-sm:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
  label-md:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  label-sm:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  mono-md:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
  eyebrow:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.88px
rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 10px
  lg: 14px
  xl: 20px
  full: 9999px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 24px
  "8": 32px
  "10": 40px
  "12": 48px
  "16": 64px
  "24": 96px
  "32": 128px
motion:
  hover:
    duration: 150ms
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  press:
    duration: 100ms
    timingFunction: ease-out
  state-change:
    duration: 200ms
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  enter:
    duration: 240ms
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
  exit:
    duration: 160ms
    timingFunction: "cubic-bezier(0.4, 0, 1, 1)"
  reveal:
    duration: 700ms
    delay: 60ms
    timingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
  marquee:
    duration: 40000ms
    timingFunction: linear
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: 36px
  button-primary-hover:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: 36px
  button-secondary-hover:
    backgroundColor: "{colors.surface-overlay}"
    textColor: "{colors.primary}"
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.secondary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: 36px
  button-ghost-hover:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.primary}"
  button-flare:
    backgroundColor: "{colors.flare}"
    textColor: "{colors.on-flare}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: 36px
  button-flare-hover:
    backgroundColor: "{colors.flare-hover}"
    textColor: "{colors.on-flare}"
  button-sm:
    typography: "{typography.label-sm}"
    padding: "0 12px"
    height: 32px
  button-lg:
    typography: "{typography.label-md}"
    rounded: "{rounded.lg}"
    padding: "0 20px"
    height: 44px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: 36px
  input-focus:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.primary}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-hover:
    backgroundColor: "{colors.surface-raised}"
  preview-tile:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.xl}"
    padding: 0px
    height: 280px
  badge:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  badge-flare:
    backgroundColor: "{colors.flare-muted}"
    textColor: "{colors.flare}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  kbd:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.secondary}"
    typography: "{typography.mono-md}"
    rounded: "{rounded.xs}"
    padding: "0 6px"
    height: 20px
  tooltip:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  code-block:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.mono-md}"
    rounded: "{rounded.lg}"
    padding: 16px
  navbar:
    backgroundColor: "{colors.background}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-md}"
    height: 56px
  command-palette:
    backgroundColor: "{colors.surface-overlay}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    width: 640px
  toast:
    backgroundColor: "{colors.surface-overlay}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
    width: 356px
---

# Orza Design System

> **orza** — Italian: to turn a boat toward the wind. Spanish: the centreboard that keeps it on course.
> A component library that moves with intent and stays on course.

## Overview

Orza is the UI kit of **Rwaft** and lives at `orza.rwaft.live`. It is dark-first, monochrome and calm by default. Motion and a single orange **Flare** accent are used only where they help someone understand what is happening.

Every component is copy-paste React + Tailwind CSS v4 + Motion, shipped through a shadcn-compatible registry. You own the code once it lands in your repo.

**The feel in one line:** a black stage, crisp grid lines, white type and one orange flare on the water.

### What we borrowed, and from whom

| Source | What Orza takes |
| --- | --- |
| **Vercel / Geist** | Restraint. Monochrome palette, Geist Sans + Geist Mono, visible grid lines, borders drawn as 1px shadows instead of solid lines. |
| **Vengeance UI** | A near-black stage (`#050505`) where interactions are the show: hover glows, cursor trails, morphing text. Numbered "library map" families (`01 / 06`). Registry install with one command. |
| **21st.dev** | The browsing experience: `⌘K` everywhere, live previews that play on hover, a **Copy prompt** button for AI agents, credit to the author on every component. |
| **Framer** | Motion polish. Spring physics, big confident headlines, and the product itself used as the hero image. |

### Principles

1. **Monochrome first, one flare.** Grey does the work. Flare marks the single most important thing on screen.
2. **Lines, not boxes.** Structure comes from 1px hairlines and the grid, not heavy fills or drop shadows.
3. **Motion explains.** Every animation answers "what changed?" or "what can I do?". If it answers neither, remove it.
4. **Own the code.** No runtime package to fight. Components are files in your project.
5. **Agent-ready.** This file, the registry JSON and the Copy prompt button let any coding agent build on-brand.

## Colors

The palette is near-black neutrals plus one accent. Dark is the default theme; the `light` group mirrors each role.

- **Background `#050505`**: the stage. Never pure `#000`, which looks flat on OLED screens and makes the grid lines harsh.
- **Surface `#0A0A0B` → Raised `#111113` → Overlay `#18181B`**: three steps of lift. Cards sit on surface, hovered cards and inputs go to raised, and menus, dialogs and the command palette use overlay.
- **Border `#1F1F23` / Border-strong `#2E2E33`**: hairlines. Use border by default and border-strong for hover and active outlines.
- **Primary `#EDEDED`**: headings, body text and the primary button fill. Off-white, never `#FFF`, except for the hover state of the primary button.
- **Secondary `#A1A1AA`**: supporting copy, nav links, icons at rest. Contrast on background is about 7.9:1.
- **Tertiary `#808089`**: metadata, timestamps, placeholders, eyebrows. Contrast on background is about 5.2:1, so it still passes AA for body text.
- **Flare `#FF5B1F`**: the signal flare. Use it for the main CTA on a page, the focus ring, live/active status, selection highlight and the one highlighted word in a hero. Contrast on background is about 6.6:1. Text on a Flare fill is always `on-flare` (near-black), never white, because white on Flare only reaches about 3:1.
- **Flare-muted `#FF5B1F1F`**: the 12% tint behind flare badges, selected rows and glows.
- **Status**: info `#3B9EFF`, success `#2BD67B`, warning `#FFB224`, danger `#FF4D5E`. Use them for state only (deploy succeeded, build failed), never for decoration.

**Light theme:** white background, zinc greys. Flare darkens to `#C2410C` so it keeps about 5:1 contrast on white.

**Rule of one:** count the Flare elements on a screen. If there are more than two, demote the extras to primary or secondary.

## Typography

- **Geist Sans** for everything a user reads. **Geist Mono** for code, keys, numbers that line up, and eyebrows. Both are free under the SIL Open Font License; install with the `geist` npm package.
- **Instrument Serif (italic)** is the accent face. It is used for one word inside a display headline at most, for example "Ship it *calmly*." Never for body text or UI.
- Headlines are tight: letter-spacing goes from -5% at `display-xl` to -2% at `title-md`. Body text uses normal tracking.
- **Eyebrow** (`Geist Mono 11px`, uppercase, +0.08em) sits above every section heading and carries the family number: `01 / HULL`.
- Use tabular numbers (`font-variant-numeric: tabular-nums`) for any figure that updates live: build times, counters, prices.
- Keep body text 60–75 characters wide. Never set body text below 13px.

| Token | Use |
| --- | --- |
| `display-xl` | Landing-page hero, one per page |
| `display-lg` | Section openers on marketing pages |
| `headline-lg/md/sm` | Page titles, docs headings, card titles |
| `title-md` | Dialog titles, component names in the gallery |
| `body-lg/md/sm` | Paragraphs, descriptions, table cells |
| `label-md/sm` | Buttons, tabs, form labels, badges |
| `mono-md` | Code, install commands, keyboard keys |
| `eyebrow` | Section numbers, category tags, status labels |

## Layout

- **Base unit 4px.** All spacing comes from the `spacing` scale. Common gaps inside components are 8, 12 and 16px; gaps between sections are 96px (`24`) on desktop and 64px (`16`) on mobile.
- **Container** max width 1200px, side padding 24px (16px under 640px).
- **12-column grid** with 24px gutters. Marketing pages show the grid on purpose: 1px dashed `border` lines run down the edges of the container, with a small `+` crosshair at each place a section line crosses them. This is the main decoration of the site.
- **Bento grids** for feature sections: cells span 4, 6 or 8 columns and share a 1px gap that shows the border colour, so the grid reads as one cut sheet.
- **Component gallery:** 3 columns on desktop, 2 on tablet, 1 on mobile. Each item is a `preview-tile` with the component name, author and tags underneath.
- **Breakpoints:** sm 640px, md 768px, lg 1024px, xl 1280px.
- **Navbar** is 56px tall, sticky, with a backdrop blur of 12px over `background` at 70% opacity and a hairline underneath once the page scrolls.

## Elevation & Depth

Depth comes from hairlines and light, not big shadows. Borders are drawn as 1px shadows so they never shift layout.

| Level | Used for | `box-shadow` |
| --- | --- | --- |
| 0 — Flat | Page sections, table rows | none |
| 1 — Hairline | Cards, inputs, tiles | `0 0 0 1px #1F1F23` |
| 2 — Raised | Hovered cards, dropdowns | `0 0 0 1px #2E2E33, 0 8px 24px -8px rgb(0 0 0 / 0.6)` |
| 3 — Overlay | Dialogs, command palette, toasts | `0 0 0 1px #2E2E33, 0 24px 64px -16px rgb(0 0 0 / 0.7)` |
| Glow | Focused Flare elements, live status | `0 0 0 1px rgb(255 91 31 / 0.4), 0 0 24px -4px rgb(255 91 31 / 0.45)` |

- Raised and overlay surfaces also get a top highlight: `inset 0 1px 0 rgb(255 255 255 / 0.06)`. This makes them look lit from above.
- **Spotlight:** cards can carry a radial gradient that follows the cursor: `radial-gradient(400px circle at var(--x) var(--y), rgb(255 255 255 / 0.06), transparent 40%)`. Use it on gallery tiles and pricing cards, never on forms.
- Backdrop blur only on the navbar and the command palette scrim (`background` at 60%, blur 8px).
- In the light theme, swap hairlines to `#E4E4E7` and lower shadow opacity by half.

## Shapes

- **Radius scale:** `xs` 4px for keys and tags, `sm` 6px for tooltips, `md` 10px for buttons and inputs, `lg` 14px for cards and code blocks, `xl` 20px for preview tiles, dialogs and the command palette.
- **Nested radius rule:** inner radius = outer radius − padding. A 20px tile with 8px padding holds a 12px inner element.
- `full` (pill) is only for badges, avatars, status dots and toggle tracks. Buttons are never pills.
- Full-width sections and the grid itself have no radius. Square edges keep the "cut sheet" look.
- Icons: Lucide, 16px in buttons and inputs, 20px in navigation, stroke width 1.5.

## Motion & Micro-interactions

Motion is part of the product, not decoration. Use `motion/react` (Motion, formerly Framer Motion) for anything beyond a simple CSS transition.

**Timing tokens** (see `motion` above):

- `hover` 150ms: colour, background and border changes.
- `press` 100ms: scale to 0.98 on press, back on release.
- `state-change` 200ms: toggles, tabs, accordion chevrons.
- `enter` 240ms / `exit` 160ms: menus, dialogs, toasts. Exits are always faster than entries.
- `reveal` 700ms with a 60ms stagger: on-scroll reveal of sections and bento cells. Moves 12px up and fades from 0 to 1. Runs once per element.
- `marquee` 40s per loop, linear: logo rails and testimonial rails. Pause on hover.

**Spring presets** for Motion:

```ts
export const spring = {
  snappy: { type: "spring", stiffness: 500, damping: 32 }, // toggles, dock icons, tabs underline
  soft:   { type: "spring", stiffness: 260, damping: 26 }, // cards, dialogs, layout changes
  float:  { type: "spring", stiffness: 120, damping: 18 }, // cursor-follow effects
}
```

**Rules:**

- Animate only `transform` and `opacity` (plus `filter: blur` for reveals). Never animate width, height, top or left.
- Hover lift is at most 2px. Hover scale is at most 1.02.
- Previews in the gallery play on hover and pause on mouse leave, like on 21st.dev. On touch devices they play once when scrolled into view.
- Signature effects (Wake Trail, Tide Text, Sonar, Spotlight) are opt-in components, never applied globally.
- **Reduced motion:** when `prefers-reduced-motion: reduce` is set, remove all transforms, stop marquees and trails, and keep only opacity fades of 150ms or less. Every motion component must handle this.

## Voice & Content Strategy

- The brand name is always lowercase: **orza**. The platform is **Rwaft**.
- Sentence case for all UI: "Copy prompt", not "Copy Prompt".
- Buttons start with a verb: Deploy, Copy, Install, Preview. Two words at most.
- Short, direct and technical. No exclamation marks, no "Oops!", no emoji in UI.
- **Nautical names are for families and signature effects only**: Hull, Rigging, Current, Deck, Signal, Logbook; Wake Trail, Tide Text, Sonar, Compass. Basic primitives keep plain names (Button, Input, Tabs) so nobody has to guess.
- Every section opens with a mono eyebrow: `01 / HULL`, `02 / RIGGING`.
- Error messages say what happened and what to do: "Build failed at step 3. Check the log." not "Something went wrong."
- Every component page credits its author and links to the source.

## Components

Components are organised into six families. Each family has one **signature piece** that shows off what Orza can do.

| # | Family | Contents | Signature piece |
| --- | --- | --- | --- |
| 01 | **Hull** (primitives) | Button, Input, Select, Checkbox, Switch, Badge, Kbd, Tooltip | **Sonar Button**: a ring ripples out from the click point |
| 02 | **Rigging** (layout & navigation) | Navbar, Dock, Sidebar, Tabs, Bento Grid | **Compass**: the `⌘K` command palette |
| 03 | **Current** (motion & text) | Tide Text, Flip Text, Marquee, Reveal, Number Ticker | **Wake Trail**: a fading trail behind the cursor |
| 04 | **Deck** (landing-page blocks) | Hero, Features, Pricing, Testimonials, CTA, Footer | **Horizon Hero**: grid lines plus slow light rays |
| 05 | **Signal** (feedback) | Toast, Progress, Skeleton, Empty State | **Beacon**: a pulsing live-status dot |
| 06 | **Logbook** (Rwaft-native) | Deploy Status, Build Log, Domain Card, Env Table | **Live Build Log**: a streaming terminal with auto-scroll |

**States every interactive component must have:** default, hover, focus-visible, active/pressed, disabled, and loading where it applies.

- **Focus-visible:** 2px Flare outline with a 2px offset (`outline: 2px solid #FF5B1F; outline-offset: 2px`). Never remove focus styles.
- **Disabled:** 40% opacity, no hover effect, `cursor: not-allowed`.
- **Loading:** keep the button width fixed, swap the label for a 14px spinner, set `aria-busy="true"`.

**Buttons:** height 36px (sm 32px, lg 44px). Primary is the off-white fill, Secondary is the raised surface with a hairline, Ghost has no fill until hover, Flare is the one hero CTA per page. Icon buttons are square at the same heights.

**Inputs:** height 36px, surface fill, hairline border. On focus the fill goes to raised and the Flare ring appears. Labels sit above the field in `label-sm` secondary; help and error text sits below in `body-sm`.

**Preview tile:** a 280px stage on `background` with the live component centred. Underneath: name in `title-md`, author in `body-sm` tertiary, and two actions, **Copy prompt** and **Install**. On hover, the tile goes to level 2 elevation and its demo starts playing.

**Code block:** surface fill, `mono-md`, a copy button in the top-right corner that turns into a check for 1.5s after copying. The install command always comes first:

```bash
npx shadcn@latest add @orza/sonar-button
```

**Command palette (Compass):** opens with `⌘K` or `Ctrl K`, 640px wide, overlay elevation. Results are grouped by family with mono eyebrows, the arrow keys move the selection, and `↵` opens the component.

**Accessibility baseline:** built on Radix primitives where they exist, full keyboard support, visible focus, contrast of at least 4.5:1 for text, at least 3:1 for UI outlines, and respect for reduced motion.

## Do's and Don'ts

**Do**

- Use tokens for every colour, size, radius and duration. No hard-coded hex values in components.
- Keep Flare for one main action or highlight per view.
- Draw structure with 1px hairlines and the visible grid.
- Write the reduced-motion version of an effect at the same time as the effect.
- Give every component a live preview, an install command and a Copy prompt.
- Test every component in both the dark and light themes.

**Don't**

- Don't use pure black `#000` or pure white `#FFF` for large areas.
- Don't add gradients to text or buttons. The only gradients allowed are the cursor spotlight and the Horizon Hero light rays.
- Don't use more than one serif-italic word per headline.
- Don't make buttons into pills, and don't give full-width sections rounded corners.
- Don't loop an animation forever unless it shows something live, such as Beacon, a marquee or a build in progress.
- Don't put white text on a Flare fill.
- Don't stack heavy drop shadows. If you need more depth, go up one elevation level.
