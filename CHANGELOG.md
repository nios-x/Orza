# Changelog

All notable changes to orza. Versions follow [semantic versioning](https://semver.org).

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
