# Changelog

All notable changes to orza. Versions follow [semantic versioning](https://semver.org).

## Unreleased

### New components

- **Silk** and **Aurora**: full-bleed WebGL backdrops, from recipes made in the 21st.dev Shader Builder. Colours, scale, intensity, speed and grain are props, and changes to speed ease in, so a backdrop can follow state.
- **Slider**: one value or a range, with a label row and a `format` function for units.

### Changed

- A new homepage, built around the install command. Its last word is a wheel of all 44 components: click a name, use the arrow keys or type one, and it comes up live on the shader above. Below it, an index with a copy button for every command, a tuner that writes the Aurora or Silk code you see, and the one-time registry setup.
- Shader components mix in a new `colors` palette over about a second, as they already did with `speed`. With reduced motion it changes at once.
- Headings are set in Geist, not Michroma. The type tokens carry the weight and tracking, so `font-display` no longer needs `font-normal`.
- The `iris` tokens are now an ember, orange to pale gold, in place of blue, violet and pink. New `silk` and `aurora` tokens hold the shader palettes.
- Deck blocks lose the dashed guides, crosshairs and numbered eyebrows, and line up with Navbar. `eyebrow` is optional. Footer takes `status={null}`.

### Removed

- The `text-iris` utility. orza no longer puts gradients on text.

### Fixes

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
