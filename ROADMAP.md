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

- [x] Horizon Hero: visible grid lines with slow light rays.
  Note: the rays rise in once and then hold still. An earlier `drift` option swayed them forever, which DESIGN.md rules out for anything that is not live, so it was removed.
- [x] Features (bento), Pricing, Testimonials, CTA, Footer, published as `registry:block` items.
  Note: blocks install to `components/blocks` (each file sets a `target`), with Deck Section as the shared band. Registry files must not use `asChild` in JSX: the shadcn CLI rewrites it to `render` in Base UI projects. ESLint now enforces this. Block previews render the real page in a 1280px frame scaled to fit.
- [x] orza.rwaft.live homepage: hero, numbered library map (`01 / 06`), live preview tiles, install command.
  Note: Horizon Hero with Tide Text, the library map on Bento Grid, one tile per family signature, then the CTA (install command) and Footer blocks. Site glue (header, tiles) is itself built from orza components.
- [x] Light-theme pass over every component built so far.
  Note: fixes from the pass: light Flare badge text steps down to `flare-hover` for AA contrast on surfaces, Horizon Hero rays drop to 5% in light, Flip Text kept its word spaces (a bug in both themes), and wide demos got container queries and tile scaling. axe checks every demo and page in both themes.
- [ ] Lighthouse mobile performance score of 90 or more on the homepage.
  BLOCKED: needs the deployed site. Locally (`next start`, simulated mobile) the homepage scores 79–90 between runs, and accessibility, best practices and SEO score 100. On loopback every script runs before first paint, so Lighthouse counts all of it toward LCP (3.6s simulated, 0.4s real). /docs, which loads the same framework and header, scores 82–85, so this is the site-wide baseline (React, Next, the `cn` merger, Compass) rather than the homepage. Done so far: gallery tiles load demo code only when they mount, and the hero no longer loops. Run PageSpeed Insights on orza.rwaft.live after deploy; if it is under 90, lazy-load Compass's cmdk palette next.

**Gate:** the homepage uses no code outside orza, and v0.5 is tagged.

GATE MET, NOT PASSED: the homepage is built only from orza, and v0.5.0 is tagged. It is not marked passed while the Lighthouse item is BLOCKED.

## Phase 5 · Logbook and Rwaft (weeks 11–12, Feb 22–Mar 7)

Build the deploy UI that only orza has, and run it inside Rwaft for real.

- [x] Deploy Status: queued, building, ready and error states, with Beacon for live builds.
  Note: also canceled. The timer reads the clock only after hydration, so prerendered pages match.
- [x] Live Build Log: streams lines over SSE or WebSocket, colours ANSI output, auto-scrolls until the user scrolls up.
  Note: `useLogStream` handles both transports; the demo streams from this site's `/api/build-log`. ANSI dim maps to the tertiary token rather than opacity, to keep AA contrast.
- [x] Domain Card: DNS records to add, verification status, copy buttons.
- [x] Env Table: masked values, reveal on click, copy, add and delete rows.
- [ ] Replace the matching screens in the Rwaft dashboard with these components.
  BLOCKED: the Rwaft dashboard is a separate codebase and deploy that this repo cannot reach. Install with `npx shadcn@latest add @orza/deploy-status @orza/build-log @orza/domain-card @orza/env-table` there.

**Gate:** the Rwaft dashboard runs the Logbook components in production.

BLOCKED: waits on the Rwaft dashboard item above.

## Phase 6 · Agent-ready and launch (weeks 13–14, Mar 8–21)

Make orza easy for AI coding tools to use, get it into the shadcn directory, and launch v1.0.

- [x] Copy prompt on every component, generated from its registry JSON plus the matching DESIGN.md rules.
  Note: prompts are built from each component's docs entry plus DESIGN.md rules. `tests/agents.spec.ts` checks every entry against its registry item, and that every installable item has a prompt.
- [x] An `llms.txt` at orza.rwaft.live listing every component with its install command.
  Note: generated at build time from the same docs data, at `/llms.txt`.
- [ ] Submit `@orza` to the shadcn registry directory: add it to `apps/v4/registry/directory.json`, run `pnpm validate:registries`, open a PR to `shadcn-ui/ui` ([how to add a registry](https://ui.shadcn.com/docs/registry/registry-index)). Once accepted, `@orza/...` installs work with no `components.json` setup.
  BLOCKED: opening the PR needs you, and review fetches the live registry, so deploy first. The entry is ready in `launch/shadcn-directory-entry.json`, with the steps in `launch/README.md`. The registry already meets the listed requirements (flat, schema-valid, no `content` in the index).
- [x] Stretch: an orza MCP server with list, search and get-component tools.
  Note: Streamable HTTP at `/mcp`, stateless, no install: `claude mcp add --transport http orza https://orza.rwaft.live/mcp`. `get_component` returns the Copy prompt plus the source files.
- [ ] Launch: a 30-second demo video, a "how I built orza" post, and posts on X, LinkedIn, Peerlist, dev.to and r/reactjs.
  BLOCKED: posting needs your accounts, and the site should be live first.
- [x] Tag v1.0.0 and publish a changelog.
  Note: `CHANGELOG.md`, linked from the homepage footer.

**Gate:** v1.0 is live and the directory PR is open.

BLOCKED: the code for v1.0 is tagged, but going live needs the deploy and the PR needs you (see `launch/README.md`).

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
