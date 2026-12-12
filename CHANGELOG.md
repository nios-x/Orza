# Changelog

All notable changes to orza. Versions follow [semantic versioning](https://semver.org).

## Unreleased

### New components

- **Dialog** and **Sheet**: a centred task in a cool edge of metal, and a panel that slides in from any edge. Both trap focus, sit over a blurred scrim and fade with reduced motion.
- **Popover** and **Dropdown Menu**: overlay panels. A menu's current row is solid ink with an orange icon; checks, radio choices, shortcuts, submenus and a danger item.
- **Field** (and **Label**): ties a label, help text and an error to one control, with aria-describedby, aria-invalid and required set for you.
- **Textarea**, which grows with its text through CSS field-sizing; **Radio Group**, as dots or cards; **Segmented**, an ink key that slides to the chosen option.
- **Accordion**, whose panels fade in and never animate height; **Alert**, with a status shape and edge; **Avatar** and **AvatarGroup**; **Separator**; **Table**, with tabular numeric columns and row selection.
- **Button** has a `danger` variant.

- **Silk** and **Aurora**: full-bleed WebGL backdrops, from recipes made in the 21st.dev Shader Builder. Colours, scale, intensity, speed and grain are props, and changes to speed ease in, so a backdrop can follow state.
- **Sail**: a WebGL backdrop of spinnaker cloth with your text printed on it. The print bends with the folds, a new one wipes on with a gust, the pointer pushes the cloth, and `wind` is in knots. Its ink stays readable on every fold, so text can sit straight on it.
- **Slider**: one value or a range, with a label row and a `format` function for units.

### Quicksilver

- **Quicksilver** is orza's new material: liquid metal that any component can wear as a thin edge (`ring`) or a small fill. It is cool chrome with a sliver of orange, and `heat` makes it molten. Every one on a page shares a single WebGL context. Quicksilver Button, where it started, is now built on it.
- Orange is heat: it shows where something is on, live, chosen or under the pointer. Switch, Slider, Progress, Dock, Compass, Spotlight Card, the flare Button and Badge, Empty State, Bento Grid and the Logbook components all wear the metal. CSS gradients and glows are gone.
- New tokens: `--sail`, `--on-sail`, `--sail-text`, `--sail-inverse` and `--sail-muted`.
- **Beacon** has a shape for every status, like the marks at sea, so it reads without colour; live is a molten bead. New `solid` pill and `lg` size.
- **Live Build Log** is ink in both themes. Its edge is molten while lines arrive, cools when the build is done and stays hot in red when it fails.
- **Deploy Status** has a course along its bottom edge that shows how far the deploy has got, with metal running through the part being built.
- **Domain Card**: click a name or value to copy it.
- **Env Table**: values are sealed under bars of metal, and pasting a `.env` file into Key adds every line. `parseEnv` is exported.
- **Wake Trail** is a drop of mercury. `size` replaces `fade`. **Ripple Text** sends rings of metal through the letters, from the pointer and from a press. **Bioluminescence** is drawn in fine threads of light. New `gap` and `speed`.
- **Horizon Hero** is a molten sun and a small boat, in place of light rays. **Pricing**'s featured plan and **CTA** are ink with a metal edge.
- **Spotlight Card** takes `lit`, and `asChild` works again. **Bento Cell** and the features in **Features** take `tone`, **Reveal** takes `sheet`, **Marquee** takes `mark`. A **Toast** shows the time it has left.

### Changed

- A new homepage. The install command is printed on a sail, and choosing a component changes the word on the cloth. Below it, real components at work, wired together: Deploy runs the build log, the slider sets the wind in the sail, and an open Compass finds any name. Then every component by name, and the one-time registry setup.
- `useShader` takes a `texture`: a picture drawn with the 2D canvas, for shaders that print text or an image.
- Shader components mix in a new `colors` palette over about a second, as they already did with `speed`. With reduced motion it changes at once.
- Headings are set in Geist, not Michroma. The type tokens carry the weight and tracking, so `font-display` no longer needs `font-normal`.
- New `silk` and `aurora` tokens hold the shader palettes.
- Deck blocks lose the dashed guides, crosshairs and numbered eyebrows, and line up with Navbar. `eyebrow` is optional. Footer takes `status={null}`.

### Removed

- The `iris` tokens and the `text-iris` and `bg-iris` utilities. Use `bg-sail` with `text-on-sail`, or `text-sail-text`. Custom shaders get `u_sail` in place of `u_iris1` to `u_iris4`.

### Docs

- Component pages have CLI and Manual install tabs. Manual lists the npm packages, the tokens, the helpers, what the component builds on and its source, all read from registry.json.
- New pages: **Theming** (every token in both themes), **Blocks**, and a branded 404. The site has a sitemap, robots rules and an Open Graph image, and the docs have a skip link.
- README and the docs now require React 19, which the components need for `ref` as a prop. The repo has its MIT LICENSE.

### Fixes

- Font tokens fall back to the family names. Before, a project without `--font-geist-sans` (any Vite app) lost the whole font-family and showed the browser's serif.
- A range Slider names each thumb ("Price, minimum" and "Price, maximum"), with `thumbLabels` to override.
- Navbar's mobile menu returns focus to its toggle on Escape, and closes past md.
- Quicksilver Button with `href` is a real link: button props no longer spread onto it, and a disabled link cannot navigate.
- Tide Text tells screen readers the word it settles on, not the first.
- DESIGN.md's primary hover no longer has a white fill under white text, and lists the tokens that ship.
- The `hello` placeholder is gone from the public registry.
- Shader components drew nothing under React Strict Mode, so every one of them fell back to CSS in `next dev`. A context is now released a tick after unmount and reclaimed if React mounts the canvas again.
- Shaders start again after the browser takes their WebGL context away and gives it back.
- Shaders lower their resolution when frames run long, so a slow GPU gets a softer picture and not a stutter.
- Shaders read any CSS colour, including `oklch()`.
- Live Build Log wraps long lines between words.

## 1.0.0 (2026-12-09)

### Logbook: Rwaft-native components

- **Live Build Log**, Logbook's signature piece: streams a build over Server-Sent Events or a WebSocket (`useLogStream`), colours ANSI output with orza's tokens, and follows new lines until you scroll up.
- **Deploy Status**: queued, building, ready, error and canceled, with a live Beacon and a running timer.
- **Domain Card**: DNS records to add, verification status and copy buttons.
- **Env Table**: masked values, reveal one at a time, copy, add and delete rows.

### Agent-ready

- `llms.txt` lists every component with its install command.
- An MCP server at `/mcp` with `list_components`, `search_components` and `get_component`.
- Copy prompt on every page, now for blocks and Logbook too.

### Fixes

- Flip Text keeps the spaces between words.
- Light theme: Flare badges and Horizon Hero rays keep AA contrast.

## 0.5.0 (2026-12-09)

### Rigging, Current, Deck and Signal

- **Rigging**: Navbar, Tabs, Dock, Sidebar, Bento Grid and Compass, the `⌘K` command palette.
- **Current**: Tide Text, Flip Text, Marquee, Reveal, Number Ticker, Wake Trail and Spotlight Card. Each one has a reduced-motion version and stays smooth at 4× CPU throttling.
- **Deck** blocks, installed to `components/blocks`: Horizon Hero, Features, Pricing, Testimonials, CTA, Footer and Deck Section.
- **Signal**: Toast, Progress, Skeleton, Empty State and Beacon.
- A new homepage built only from orza, and gallery tiles that load and play on hover.

## 0.1.0 (2026-12-09)

### Hull

- Button, Input, Select, Checkbox, Switch, Badge, Kbd, Tooltip and Sonar Button.
- Theme tokens from DESIGN.md, dark and light, installed with every item.
- Docs with live previews, install commands, props tables and Copy prompt.
