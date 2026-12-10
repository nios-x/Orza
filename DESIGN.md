---
version: alpha
name: Orza
description: "Orza is the component library of the Rwaft platform, served at orza.rwaft.live. Light-first and monochrome: ink on paper, one shader backdrop for colour, and motion that has a purpose. Draws on Vercel Geist, 21st.dev and Framer."
colors:
  background: "#FFFFFF"
  surface: "#FAFAFA"
  surface-raised: "#F4F4F5"
  surface-overlay: "#FFFFFF"
  border: "#E7E7EA"
  border-strong: "#D4D4D8"
  primary: "#09090B"
  on-primary: "#FAFAFA"
  secondary: "#52525B"
  tertiary: "#6B6B74"
  flare: "#09090B"
  flare-hover: "#27272A"
  flare-muted: "#09090B0F"
  on-flare: "#FAFAFA"
  iris-1: "#F25C05"
  iris-2: "#FF8A00"
  iris-3: "#FFB800"
  iris-4: "#FFD257"
  silk-1: "#140A00"
  silk-2: "#FF6D00"
  silk-3: "#FFC300"
  silk-4: "#FFF1B8"
  aurora-1: "#020604"
  aurora-2: "#0B7A24"
  aurora-3: "#00A6FF"
  aurora-4: "#C8F6FF"
  sail: "#FF5417"
  on-sail: "#0E0A08"
  info: "#0063D1"
  success: "#007339"
  warning: "#A35200"
  danger: "#BF1029"
  dark:
    background: "#050505"
    surface: "#0A0A0B"
    surface-raised: "#111113"
    surface-overlay: "#18181B"
    border: "#1F1F23"
    border-strong: "#2E2E33"
    primary: "#EDEDED"
    on-primary: "#050505"
    secondary: "#A1A1AA"
    tertiary: "#8A8A93"
    flare: "#EDEDED"
    flare-muted: "#EDEDED14"
    iris-1: "#FF7A1A"
    iris-2: "#FF9D2E"
    iris-3: "#FFC933"
    iris-4: "#FFE49A"
typography:
  display-xl:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 76px
    fontWeight: 560
    lineHeight: 76px
    letterSpacing: -3.04px
  display-lg:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 52px
    fontWeight: 560
    lineHeight: 56px
    letterSpacing: -1.95px
  display-serif:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 72px
    letterSpacing: -1.44px
  headline-lg:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 38px
    fontWeight: 570
    lineHeight: 44px
    letterSpacing: -1.3px
  headline-md:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 28px
    fontWeight: 580
    lineHeight: 34px
    letterSpacing: -0.84px
  headline-sm:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 580
    lineHeight: 28px
    letterSpacing: -0.5px
  title-md:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 550
    lineHeight: 26px
    letterSpacing: -0.26px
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

Orza is the UI kit of **Rwaft** and lives at `orza.rwaft.live`. It is light-first, monochrome and calm by default: ink on paper, with a full dark theme. Colour appears as status, as one **shader backdrop** per view (Sail, Silk or Aurora), and as a small **ember** on live signals that picks up the silk's orange and gold.

Every component is copy-paste React + Tailwind CSS v4 + Motion, shipped through a shadcn-compatible registry. You own the code once it lands in your repo.

**The feel in one line:** one install command printed on a sail, and real, working controls laid out under it.

### What we borrowed, and from whom

| Source | What Orza takes |
| --- | --- |
| **Vercel / Geist** | Restraint. Monochrome palette, Geist Sans + Geist Mono, borders drawn as 1px shadows instead of solid lines. |
| **Vengeance UI** | Interactions as the show: shader effects, cursor trails, morphing text. Registry install with one command. |
| **21st.dev** | The browsing experience: `⌘K` everywhere, live previews that play on hover, a **Copy prompt** button for AI agents, credit to the author on every component. The Silk and Aurora shaders started as recipes from its Shader Builder. |
| **Framer** | Motion polish. Spring physics, big confident headlines, and the product itself used as the hero image. |

### Principles

1. **Ink and paper, one backdrop.** Grey does the work. Flare (the ink) marks the single most important action; a shader backdrop brings the colour, once per view.
2. **Lines, not boxes.** Structure comes from alignment, space and 1px hairlines, not heavy fills, nested cards or drop shadows.
3. **Show it working.** A page about orza uses orza: real controls, wired together, not pictures of them.
4. **Motion explains.** Every animation answers "what changed?" or "what can I do?". If it answers neither, remove it.
5. **Own the code.** No runtime package to fight. Components are files in your project.
6. **Agent-ready.** This file, the registry JSON and the Copy prompt button let any coding agent build on-brand.

## Colors

The palette is neutral ink and paper, plus status colours, an ember for live signals and two shader palettes. Light is the default theme; the `dark` class on `<html>` switches to dark (shadcn's convention), and the `dark` group mirrors each role.

- **Background `#FFFFFF`**: the paper. **Surface `#FAFAFA` → Raised `#F4F4F5` → Overlay `#FFFFFF`**: stages and wells sit on surface, hovered rows go to raised, and menus, dialogs and cards on a stage use overlay (white with a hairline and a soft shadow).
- **Border `#E7E7EA` / Border-strong `#D4D4D8`**: hairlines. Border by default, border-strong for hover and active outlines.
- **Primary `#09090B`**: headings, body text and the primary button fill. **Secondary `#52525B`** for supporting copy, **Tertiary `#6B6B74`** for metadata and eyebrows (about 5:1 on surface, so it passes AA).
- **Flare (ink) `#09090B`**: the signal. The main action, the focus ring and the selection. It is the same ink as primary; what makes the flare button the signal is its ember edge and glow. Text on Flare is `on-flare`.
- **Flare-muted**: ink at 6% for selected rows and soft tints.
- **Iris (the ember) `#F25C05` · `#FF8A00` · `#FFB800` · `#FFD257`**: orange to pale gold, for small live signals: the live Beacon, the flare Progress, Wake Trail, `shadow-glow` and the flare button's edge. Never body text, never a fill behind text.
- **Silk `#140A00` · `#FF6D00` · `#FFC300` · `#FFF1B8`** and **Aurora `#020604` · `#0B7A24` · `#00A6FF` · `#C8F6FF`**: the shader palettes, shadow to highlight, the same in both themes. Every shader takes `colors`, as token names or CSS colours.
- **Status**: info `#0063D1`, success `#007339`, warning `#A35200`, danger `#BF1029` on paper (lighter on ink). State only: deploy succeeded, build failed.

**Dark theme:** near-black stage `#050505`, off-white ink `#EDEDED`, a brighter ember so live signals glow.

**Rule of one:** one flare action and one shader backdrop per view. If there are more, demote the extra actions to primary or secondary, and drop the extra backdrop.

**On a backdrop:** text and controls sit on an opaque surface (`surface-overlay` with `shadow-overlay`), never straight on the shader. Its light and dark areas move, so no text colour is safe on it. **Sail is the exception:** its shadows stop early on purpose, so `on-sail` ink keeps 4.5:1 on every fold.

## Typography

- **Geist Sans** for headings and everything a user reads. Display sizes are set tight (-4% at `display-xl`, easing to -2% by `headline-sm`) at weights 560 to 580, which the size tokens carry: don't add a weight class. `font-display` is its own token, so a project can give headings another face in one place.
- **Geist Mono** for code, commands, file names, keys and numbers that line up. Not for paragraphs: mono body copy is slower to read and says "technical" without saying anything.
- **Instrument Serif (italic)** stays available as `font-serif` for one accent word in a project's own headline. orza's blocks and homepage don't use it.
- Let the heading open a section. An **eyebrow** (Geist Mono 11px, uppercase, +0.08em) is for labels that carry information, such as a family tag in the docs, not a kicker above every heading.
- Use tabular numbers for any figure that updates live: build times, counters, prices.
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
| `eyebrow` | Family tags in the docs, group headings in menus |

## Layout

- **Base unit 4px.** All spacing comes from the `spacing` scale. Common gaps inside components are 8, 12 and 16px; gaps between sections are 96px (`24`) on desktop and 64px (`16`) on mobile.
- **Container** max width 1200px with 24px sides inside it (16px under 640px). Navbar, sections, blocks and the footer all use it, so their edges line up down the page.
- **12-column grid** with 24px gutters. Alignment shows the grid; don't draw it with dashed guides or crosshairs. Horizon Hero is the exception: its faint grid is the piece.
- **Full-bleed bands:** a shader backdrop runs to both edges of the window with square corners, and its content sits in the container.
- **Bento grids** for feature sections: cells span 4, 6 or 8 columns and share a 1px gap that shows the border colour, so the grid reads as one cut sheet.
- **Component gallery:** 3 columns on desktop, 2 on tablet, 1 on mobile. Each item is a `preview-tile` with the component name, author and tags underneath.
- **Breakpoints:** sm 640px, md 768px, lg 1024px, xl 1280px.
- **Navbar** is 56px tall, sticky, with a backdrop blur of 12px over `background` at 70% opacity and a hairline underneath once the page scrolls.

### The homepage

The homepage has its own cloth. It re-sets orza's tokens on `.home` (app/globals.css), so the components on it follow, and everything else keeps ink on paper.

- **The sail is the first screen.** The install command is the headline, and its last word, the component, is printed on the cloth as large as fits. Nothing sits on a card: nav, copy and buttons are ink on the sail.
- **Panels, edge to edge.** Below it, real components at work in flat panels with square corners and no gaps, borders or shadows between them: pitch, sail, dacron, fog and ensign yellow. Each panel ends with its name and a Copy button. Wire them together: Deploy runs the log, the slider sets the wind.
- **Type:** Archivo for lettering, wide (125%) and 800 for the print, 700 for headings. Geist stays for everything inside a component. Archivo is for this page only.
- **Colours:** pitch `#0E0A08`, dacron `#F2F4F1`, fog `#D5DDD9`, ensign `#FFC21F`. In the dark theme dacron and pitch swap; the coloured panels stay as they are and always carry ink.

## Elevation & Depth

Depth comes from hairlines and light, not big shadows. Borders are drawn as 1px shadows so they never shift layout.

| Level | Used for | `box-shadow` |
| --- | --- | --- |
| 0 — Flat | Page sections, table rows | none |
| 1 — Hairline | Cards, inputs, tiles | `0 0 0 1px #1F1F23` |
| 2 — Raised | Hovered cards, dropdowns | `0 0 0 1px #2E2E33, 0 8px 24px -8px rgb(0 0 0 / 0.6)` |
| 3 — Overlay | Dialogs, command palette, toasts | `0 0 0 1px #2E2E33, 0 24px 64px -16px rgb(0 0 0 / 0.7)` |
| Glow | The hovered flare action, live status | ember: an orange edge with gold light, from the iris tokens |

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
- **Shaders:** WebGL effects run one fragment shader through `lib/orza-gl.ts`. They render only while on screen and the tab is visible, cap the pixel ratio and the total pixel count, read colours from tokens, mix in a new palette or speed over about a second, recover from a lost context, draw one still frame (or a CSS fallback) with reduced motion, and keep working text in the DOM for screen readers.

## Voice & Content Strategy

- The brand name is always lowercase: **orza**. The platform is **Rwaft**.
- Sentence case for all UI: "Copy prompt", not "Copy Prompt".
- Buttons start with a verb: Deploy, Copy, Install, Preview. Two words at most.
- Short, direct and technical. No exclamation marks, no "Oops!", no emoji in UI.
- **Nautical names are for families and signature effects only**: Hull, Rigging, Current, Deck, Signal, Logbook; Wake Trail, Tide Text, Sonar, Compass. Basic primitives keep plain names (Button, Input, Tabs) so nobody has to guess.
- Headings say what the section shows, in plain words. No numbered kickers.
- Claim only what the repo can show. Don't print a status, a number or a customer that nothing checks.
- Error messages say what happened and what to do: "Build failed at step 3. Check the log." not "Something went wrong."
- Every component page credits its author and links to the source.

## Components

Components are organised into six families. Each family has one **signature piece** that shows off what Orza can do.

| # | Family | Contents | Signature piece |
| --- | --- | --- | --- |
| 01 | **Hull** (primitives) | Button, Input, Select, Checkbox, Switch, Slider, Badge, Kbd, Tooltip, Quicksilver Button (liquid-chrome shader) | **Sonar Button**: a ring ripples out from the click point |
| 02 | **Rigging** (layout & navigation) | Navbar, Dock, Sidebar, Tabs, Bento Grid | **Compass**: the `⌘K` command palette |
| 03 | **Current** (motion & text) | Tide Text, Flip Text, Marquee, Reveal, Number Ticker, Ripple Text, Silk, Aurora, Sail and Bioluminescence (WebGL shaders) | **Wake Trail**: a fading trail behind the cursor |
| 04 | **Deck** (landing-page blocks) | Hero, Features, Pricing, Testimonials, CTA, Footer | **Horizon Hero**: grid lines plus slow light rays |
| 05 | **Signal** (feedback) | Toast, Progress, Skeleton, Empty State | **Beacon**: a pulsing live-status dot |
| 06 | **Logbook** (Rwaft-native) | Deploy Status, Build Log, Domain Card, Env Table | **Live Build Log**: a streaming terminal with auto-scroll |

**States every interactive component must have:** default, hover, focus-visible, active/pressed, disabled, and loading where it applies.

- **Focus-visible:** 2px ink outline (the flare token) with a 2px offset. Never remove focus styles.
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
- Draw structure with alignment, space and 1px hairlines.
- Write the reduced-motion version of an effect at the same time as the effect.
- Give every component a live preview, an install command and a Copy prompt.
- Test every component in both the dark and light themes.

**Don't**

- Don't use pure black `#000` or pure white `#FFF` for large areas.
- Don't put gradients on text or behind it. Colour is for shader backdrops and small live signals.
- Don't set text or controls straight on a shader, except ink on Sail.
- Don't make buttons into pills, and don't give full-width sections rounded corners.
- Don't loop an animation forever unless it shows something live, such as Beacon, a marquee or a build in progress.
- Don't put white text on a Flare fill.
- Don't stack heavy drop shadows. If you need more depth, go up one elevation level.
