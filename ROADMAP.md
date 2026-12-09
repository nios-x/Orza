# orza build roadmap

Dec 9, 2026 · @Soumya

## Goal and scope

orza v1.0 ships on Mar 21, 2027: 37 components and blocks in six families, live at orza.rwaft.live and installable with one shadcn command. The plan runs 14 weeks from Dec 14, 2026 at a part-time pace of about 10–12 hours a week. With more hours, the phases get shorter but keep the same order.

- **In v1.0:** the six families (Hull, Rigging, Current, Deck, Signal, Logbook), the docs site with live previews, a Copy prompt on every component, and a listing in the shadcn registry directory.
- **Not in v1.0:** Vue or Svelte ports, a Figma kit, community publishing, paid components.
- **Releases:** v0.1 after Phase 1 (Hull primitives), v0.5 after Phase 4 (everything a landing page needs), v1.0 after Phase 6.

## Milestones at a glance

&#91;embedded content: orza roadmap · 7 phases, 3 releases\]

Each phase ends with the gate written in its section below. v0.1, v0.5 and v1.0 ship at the ends of Phases 1, 4 and 6.

## Phase 0 · Foundations (week 1, Dec 14–20)

Prove the whole pipeline with one throwaway component before building any real ones. If install works on day 7, every later phase is just adding files.

- [x] Create the `nios-x/orza` repo: Next.js (App Router), TypeScript, Tailwind CSS v4, pnpm.
- [x] Run `shadcn init`; install `motion`, `geist`, `lucide-react`, `clsx`, `tailwind-merge`.
  - Note: shadcn 4.24 installs `cn` (shadcn's drop-in replacement for `clsx` + `tailwind-merge`), so orza uses `cn`. `lib/orza-utils.ts` registers orza's token names with it.
- [x] Move the DESIGN.md tokens into `app/globals.css` under `@theme`, dark by default with a `.light` class.
  - Note: DESIGN.md has no light values for primary hover, flare hover or text on Flare. Chosen for contrast: `#27272a`, `#9a3412`, `#fafafa` (near-black on `#C2410C` is only 3.8:1). Confirm or replace.
- [x] Add `registry.json` with a `hello` component and a `registry:build` script (`shadcn build`, which writes `public/r/*.json`).
- [ ] Deploy the site on Rwaft and point orza.rwaft.live at it.
  - BLOCKED: needs you. Deploying on Rwaft and pointing DNS at orza.rwaft.live need your Rwaft account. The build command is `pnpm build` (it runs `registry:build` first, which writes `public/r`).
- [x] Smoke test: in a fresh Next.js app, add the `@orza` registry to `components.json` and run `npx shadcn@latest add @orza/hello`.
  - Note: `pnpm test:smoke` scaffolds fresh Next.js (Base UI preset) and Vite (Radix preset) apps, installs every `@orza` item from a locally served `public/r`, and runs a production build of each.
- [x] GitHub Actions on every PR: typecheck, lint, registry build.
  - Note: `.github/workflows/ci.yml` also runs the smoke test and the Playwright suite in the Playwright Linux container.

**Gate:** a brand-new project installs `@orza/hello` from orza.rwaft.live with no manual steps.

BLOCKED: the install works with no manual steps against a locally served registry (`pnpm test:smoke`), but orza.rwaft.live is not deployed yet (item 5).

## Phase 1 · Hull primitives and docs shell (weeks 2–4, Dec 21–Jan 10)

Build the nine basic components and the docs page template they all share. This phase ends with release v0.1.

**Components**

- [x] Button: primary, secondary, ghost and flare variants; sm, md and lg sizes; loading state.
- [x] Input, Kbd, Badge.
- [x] Tooltip, Switch, Checkbox, Select (Radix underneath for keyboard and screen-reader support).
- [x] Sonar Button: a ring ripples out from the click point; no ripple with reduced motion.

**Docs shell**

- [x] Docs site with Fumadocs (or plain MDX).
  - Note: built as plain App Router pages driven by typed metadata in `lib/docs/` instead of MDX. The same metadata feeds the component pages, the gallery and the Copy prompt, so nothing is written twice.
- [x] Component page template: Preview and Code tabs, install command with a copy button, props table, a slot for Copy prompt.
- [x] Gallery page: a grid of preview tiles, three columns on desktop.
- [x] Playwright screenshot test per demo and an axe accessibility check in CI.

**Gate:** all nine Hull components meet the definition of done, and v0.1 is tagged.

GATE PASSED: typecheck, lint, registry build, smoke install into Next.js and Vite, 135 Playwright tests (axe in both themes, keyboard, reduced motion) and 50 Linux screenshot baselines all pass. Tagged `v0.1.0`.

## Phase 2 · Rigging and Signal (weeks 5–6, Jan 11–24)

Add navigation and feedback, then switch the docs site over to orza's own versions.

**Rigging**

- [x] Navbar: sticky, 56px, backdrop blur, hairline once the page scrolls.
- [x] Tabs with an animated underline (Motion `layoutId`).
- [x] Dock with magnifying icons, Sidebar, Bento Grid.
  - Note: the Dock magnifies with `scale` only (no layout shift), so it is the one exception to DESIGN.md's 1.02 hover-scale limit.
- [x] Compass: the `⌘K` command palette on `cmdk`, grouped by family, opening any component.

**Signal**

- [x] Toast, Progress, Skeleton, Empty State.
  - Note: highlighted rows in Compass and Select use a `primary/8` tint. `surface-raised` is darker than `surface-overlay` in the dark theme, so it read as a sunken row. DESIGN.md doesn't name a menu-highlight colour; confirm or replace.
- [x] Beacon: a pulsing live-status dot that stops pulsing with reduced motion.

**Gate:** the docs site runs on orza's own Navbar, Tabs and Compass.

GATE PASSED: the site header is orza Navbar plus Compass (⌘K / Ctrl K, grouped by family), the Preview/Code tabs are orza Tabs, and the docs sidebar uses orza Sidebar parts. 243 Playwright tests, 82 Linux screenshot baselines and the Next.js + Vite smoke install of all 21 items pass.

## Phase 3 · Current, the motion family (weeks 7–8, Jan 25–Feb 7)

Build the effects that make orza worth copying, and hold each one to a performance bar.

- [x] Tide Text (rotating words), Flip Text, Marquee, Reveal, Number Ticker.
- [x] Wake Trail: a fading trail behind the cursor.
- [x] Spotlight Card: a radial highlight that follows the cursor.
- [x] Gallery previews play on hover and pause on mouse leave; demos mount only when scrolled into view.
  Note: tiles pause through a `data-orza-paused` ancestor that every looping effect checks (CSS `animation-play-state` and JS timers). On touch screens a tile plays while it is in view.
- [x] Write the reduced-motion version in the same PR as each effect.
  Note: `usePrefersReducedMotion` in `lib/orza-motion.ts` keeps the server and client DOM identical, so the reduced version never causes a hydration mismatch. `tests/current.spec.ts` checks each fallback.

**Performance rule:** animate only `transform` and `opacity`. Test each effect with Chrome DevTools CPU throttling at 4×; it must stay smooth.

**Gate:** every Current component passes the throttle test and has a reduced-motion fallback.

GATE PASSED: `tests/perf.spec.ts` runs each effect at 4× CPU throttle. Every effect averages about 16.7ms a frame (limit 20ms, p95 limit 40ms) and writes only transform, opacity and filter (DESIGN.md allows `filter: blur` for reveals). Each effect has a reduced-motion test.

## Phase 4 · Deck blocks and the orza landing page (weeks 9–10, Feb 8–21)

Build full landing-page sections, then build orza's own homepage only from them. This phase ends with release v0.5.

- [ ] Horizon Hero: visible grid lines with slow light rays.
- [ ] Features (bento), Pricing, Testimonials, CTA, Footer, published as `registry:block` items.
- [ ] orza.rwaft.live homepage: hero, numbered library map (`01 / 06`), live preview tiles, install command.
- [ ] Light-theme pass over every component built so far.
- [ ] Lighthouse mobile performance score of 90 or more on the homepage.

**Gate:** the homepage uses no code outside orza, and v0.5 is tagged.

## Phase 5 · Logbook and Rwaft (weeks 11–12, Feb 22–Mar 7)

Build the deploy UI that only orza has, and run it inside Rwaft for real.

- [ ] Deploy Status: queued, building, ready and error states, with Beacon for live builds.
- [ ] Live Build Log: streams lines over SSE or WebSocket, colours ANSI output, auto-scrolls until the user scrolls up.
- [ ] Domain Card: DNS records to add, verification status, copy buttons.
- [ ] Env Table: masked values, reveal on click, copy, add and delete rows.
- [ ] Replace the matching screens in the Rwaft dashboard with these components.

**Gate:** the Rwaft dashboard runs the Logbook components in production.

## Phase 6 · Agent-ready and launch (weeks 13–14, Mar 8–21)

Make orza easy for AI coding tools to use, get it into the shadcn directory, and launch v1.0.

- [ ] Copy prompt on every component, generated from its registry JSON plus the matching DESIGN.md rules.
- [ ] An `llms.txt` at orza.rwaft.live listing every component with its install command.
- [ ] Submit `@orza` to the shadcn registry directory: add it to `apps/v4/registry/directory.json`, run `pnpm validate:registries`, open a PR to `shadcn-ui/ui` ([how to add a registry](https://ui.shadcn.com/docs/registry/registry-index)). Once accepted, `@orza/...` installs work with no `components.json` setup.
- [ ] Stretch: an orza MCP server with list, search and get-component tools.
- [ ] Launch: a 30-second demo video, a "how I built orza" post, and posts on X, LinkedIn, Peerlist, dev.to and r/reactjs.
- [ ] Tag v1.0.0 and publish a changelog.

**Gate:** v1.0 is live and the directory PR is open.

## Definition of done for every component

A component is merged only when all eight checks pass. Copy this list into the PR template.

1. Uses DESIGN.md tokens only, with no hex values in the file.
2. Has default, hover, focus-visible, active and disabled states, plus loading where it applies.
3. Works with the keyboard alone, and the axe check finds no violations.
4. Has a reduced-motion fallback.
5. Looks right in both dark and light themes.
6. Its registry item builds and installs into fresh Next.js and Vite apps (CI smoke test).
7. Has a docs page with a live preview, install command, props table and Copy prompt.
8. Has a Playwright screenshot for visual regression.

## Stack and tooling

One Next.js app serves both the docs and the registry, so there is a single thing to deploy.

| Area | Choice | Why |
| --- | --- | --- |
| Framework | Next.js (App Router), TypeScript | Docs site and registry JSON in one app |
| Styling | Tailwind CSS v4, tokens in `@theme` | Same tokens as DESIGN.md |
| Motion | `motion` (`motion/react`) | Springs, `layoutId`, gestures |
| Primitives | Radix UI | Accessible Tooltip, Select, Switch, Checkbox, Dialog |
| Command palette | `cmdk` | Powers Compass |
| Docs | Fumadocs (MDX) | Search, sidebar and MDX pages out of the box |
| Icons and fonts | Lucide; `geist` package; Instrument Serif | Match DESIGN.md |
| Distribution | shadcn registry: `registry.json` → `shadcn build` → `public/r` | One-command installs |
| Testing | Playwright, `@axe-core/playwright` | Visual regression, accessibility, install smoke tests |
| CI | GitHub Actions | Runs on every PR |
| Hosting | Rwaft, at orza.rwaft.live | Dogfoods your own platform |
| Package manager | pnpm | Fast installs, workspace-ready |

## Risks and what to cut

The biggest risk is time. If you fall more than a week behind, ship the 18-piece launch set below and move everything else to v1.1.

**Launch set (keep):** Button, Input, Badge, Kbd, Tooltip, Sonar Button, Navbar, Tabs, Compass, Toast, Beacon, Spotlight Card, Tide Text, Marquee, Wake Trail, Horizon Hero, Pricing, Live Build Log.

**Cut first:** MCP server, Dock, Sidebar, Flip Text, Number Ticker, Testimonials, Env Table, light-theme polish.

| Risk | Effect | Fix |
| --- | --- | --- |
| Effects drop frames on slower phones | Laggy demos hurt the brand | `transform`/`opacity` only; 4× CPU throttle test in Phase 3 |
| Token names clash with shadcn's default theme (`primary`, `secondary`) | Stock shadcn components look wrong next to orza | Document it now; consider an `--orza-*` prefix before v1.0 |
| orza.rwaft.live goes down | Installs fail; the directory marks the registry Degraded after 3 failed index checks in a row ([registry health](https://ui.shadcn.com/docs/registry/health)) | Uptime monitor; keep `registry.json` public on GitHub so `nios-x/orza/<item>` installs still work ([GitHub registries](https://ui.shadcn.com/docs/registry/registry-index)) |
| Scope creep | Launch keeps slipping | New component ideas go to a v1.1 list until launch |

## v1.1 ideas

- Sidebar: a collapsed, icon-only mode with a toggle.
