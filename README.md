<div align="center">

# orza

**Motion-first React components that steer into the wind.**
Copy them. Paste them. Own them.

[Website](https://orza.rwaft.live) · [Components](https://orza.rwaft.live/components) · [Blocks](https://orza.rwaft.live/blocks) · [DESIGN.md](./DESIGN.md) · [Rwaft](https://rwaft.live)

![React 19](https://img.shields.io/badge/React-19-050505?style=flat-square&logo=react&logoColor=EDEDED)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-050505?style=flat-square&logo=tailwindcss&logoColor=EDEDED)
![Motion](https://img.shields.io/badge/Motion-animations-050505?style=flat-square&logo=framer&logoColor=EDEDED)
![shadcn registry](https://img.shields.io/badge/shadcn-registry-050505?style=flat-square&logo=shadcnui&logoColor=EDEDED)
![License MIT](https://img.shields.io/badge/license-MIT-FF5B1F?style=flat-square)

</div>

---

> **orza** — Italian: to turn a boat toward the wind. Spanish: the centreboard that keeps it on course.

**orza** is the component library of [Rwaft](https://rwaft.live). It is a set of monochrome, light-first, animated React components and landing-page blocks that you install straight into your codebase through the shadcn CLI. There is no runtime package to update and nothing to fight: once a component lands in your project, it is your code.

<img width="3840" height="2160" alt="20261212_100641" src="https://github.com/user-attachments/assets/7248a67b-3dcb-44f9-bf71-be5242416314" />


## Why orza

- **You own the code.** Components are plain `.tsx` files in your repo, built on React, Tailwind CSS v4 and Motion. Change anything.
- **Motion with a purpose.** Ripples, cursor trails and morphing text, each tuned with spring physics and each with a built-in reduced-motion fallback.
- **Ready for AI agents.** Every component has a **Copy prompt** button, and the repo ships a [`DESIGN.md`](./DESIGN.md), so Claude Code, Cursor or any other agent can build screens that match the system.
- **Made for Rwaft.** The Logbook family (deploy status, build logs, domain cards) is the same UI that runs the Rwaft dashboard.
- **Quiet body, living edge.** Ink on paper, and a thin edge of [liquid metal](https://orza.rwaft.live/components/quicksilver) that turns orange where something is on, live or under the pointer. A shader backdrop, such as [Sail](https://orza.rwaft.live/components/sail) or [Silk](https://orza.rwaft.live/components/silk), can take the stage once per view.

## Quick start

**Requirements:** React 19, Tailwind CSS v4, and a project set up with shadcn (Next.js, Vite, React Router and Astro all work). orza components take `ref` as a plain prop, as React 19 allows, so in React 18 a ref would never reach the element.

**1. Set up shadcn** (skip this if your project already has a `components.json`):

```bash
npx shadcn@latest init
```

**2. Add the orza registry** to `components.json`:

```json
{
  "registries": {
    "@orza": "https://orza.rwaft.live/r/{name}.json"
  }
}
```

**3. Add a component:**

```bash
npx shadcn@latest add @orza/sonar-button
```

You can also skip step 2 and install from the full URL:

```bash
npx shadcn@latest add https://orza.rwaft.live/r/sonar-button.json
```

The CLI copies the component into `components/ui/` and installs its dependencies (such as `motion`, `radix-ui` and `cn`). Every component page also has a **Manual** tab with the packages, the files and their source, for projects that copy by hand.

## Usage

```tsx
import { SpotlightCard } from "@/components/ui/spotlight-card"
import { TideText } from "@/components/ui/tide-text"
import { SonarButton } from "@/components/ui/sonar-button"

export default function Hero() {
  return (
    <SpotlightCard className="p-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-tertiary">
        01 / Deploy
      </p>

      <h1 className="mt-4 text-5xl font-semibold tracking-tighter text-primary">
        Ship it <TideText words={["faster", "calmer", "today"]} />
      </h1>

      <SonarButton variant="flare" className="mt-8">
        Deploy now
      </SonarButton>
    </SpotlightCard>
  )
}
```

## Library map

| # | Family | What's inside | Signature piece |
| --- | --- | --- | --- |
| 01 | **Hull** (primitives) | Button, Input, Textarea, Field, Select, Slider, Checkbox, Radio Group, Switch, Segmented, Badge, Kbd, Tooltip, Avatar, Separator, Table, Quicksilver Button | **Sonar Button**: a ring ripples out from the click point |
| 02 | **Rigging** (layout & navigation) | Navbar, Dock, Sidebar, Tabs, Accordion, Popover, Dropdown Menu, Dialog, Sheet, Bento Grid | **Compass**: a `⌘K` command palette |
| 03 | **Current** (motion & text) | Tide Text, Flip Text, Marquee, Reveal, Number Ticker, Spotlight Card, and the shaders: Silk, Aurora, Sail, Bioluminescence, Ripple Text | **Quicksilver**: liquid metal for any component. **Wake Trail**: a drop of mercury behind the cursor |
| 04 | **Deck** (landing-page blocks) | Hero, Features, Pricing, Testimonials, CTA, Footer | **Horizon Hero**: grid lines with slow light rays |
| 05 | **Signal** (feedback) | Toast, Alert, Progress, Skeleton, Empty State | **Beacon**: a status mark with a shape for every state |
| 06 | **Logbook** (Rwaft-native) | Deploy Status, Build Log, Domain Card, Env Table | **Live Build Log**: a streaming terminal with auto-scroll |

Browse all of them, with live previews that play on hover, at **[orza.rwaft.live](https://orza.rwaft.live)**, and the landing-page sections on their own at **[/blocks](https://orza.rwaft.live/blocks)**.

## Theming

orza reads its colours, type scale, radius, shadows and easing curves from CSS variables. You don't paste them by hand: every orza component depends on `@orza/theme`, so the first `shadcn add @orza/...` writes the tokens into your global CSS. To add only the tokens:

```bash
npx shadcn@latest add @orza/theme
```

The theme is **light by default**. Add the `dark` class to `<html>`, or to any element, for the dark theme, as shadcn does:

```html
<html class="dark">
```

The raw values live in `:root` (light) and `.dark`, and `@theme inline` maps them to utilities such as `bg-surface`, `text-secondary`, `text-label-md`, `shadow-raised` and `ease-enter`. The source of truth is [`app/globals.css`](./app/globals.css); `pnpm registry:build` copies it into the theme item.

### Token names

Some orza names are the same as shadcn's default theme, but they mean different things:

| Name | orza | shadcn |
| --- | --- | --- |
| `primary` | Text ink and the primary button fill | Button fill, paired with `primary-foreground` |
| `secondary` | Muted grey text | Secondary button fill |
| `background`, `border` | orza's page and hairline | Your existing values |

What this means in a project that already ran `shadcn init`:

- **orza's values win** for `--background`, `--primary`, `--secondary` and `--border` in `:root`, so stock shadcn components that use them change colour. Check stock secondary buttons, because orza's `secondary` is a text colour.
- **Your `@theme` entries win** where both define one: `--radius-sm` to `--radius-xl` and `--font-sans`. orza components then use your radius scale instead of orza's (10px buttons, 14px cards, 20px tiles). To get orza's exact radii, set them in your `@theme inline` block: `--radius-sm: 6px; --radius-md: 10px; --radius-lg: 14px; --radius-xl: 20px;`.
- **The `.dark` class** is the same one shadcn uses, so one toggle switches both. orza's dark values win for the shared names.

A namespaced `--orza-*` prefix is under consideration before v1.0.

**Want a different accent?** Change `--sail` and `--on-sail` (what sits on it), and `--sail-text` and `--sail-muted` with their `.dark` versions. Keep `--on-sail` on `--sail`, and `--sail-text` on the page, at a contrast of at least 4.5:1. The shader backdrops take a `colors` prop, or change the `--silk-*` and `--aurora-*` tokens to recolour them everywhere.

**Fonts:** Geist Sans and Geist Mono come from the `geist` npm package (`--font-geist-sans`, `--font-geist-mono`). Without those variables the tokens fall back to the family names, so install the fonts or point `--font-sans` and `--font-mono` at your own. Headings use `--font-display`, which is Geist Sans unless you point it at another face.

**Class merging:** orza components import `cn` from `lib/orza-utils.ts`, which the CLI adds for you. It registers orza's token names, because a stock `cn` or `tailwind-merge` reads `text-label-md` as a colour and drops it next to `text-secondary`.

Every token, in both themes, is on the **[Theming](https://orza.rwaft.live/docs/theming)** page. The full system (colour roles, type scale, spacing, elevation, motion timings and component rules) is in **[DESIGN.md](./DESIGN.md)**.

## Using orza with AI agents

orza is built to be read by coding agents as well as by people.

- **DESIGN.md:** keep it in your repo root. It follows the open [DESIGN.md format](https://github.com/google-labs-code/design.md), so agents get the exact tokens and the reasons behind them.
- **Copy prompt:** every component page has a button that copies a ready-made prompt. Paste it into Claude Code, Cursor or another agent, and it adds the component to your project using your theme.
- **Registry JSON:** every component is also available as raw JSON at `https://orza.rwaft.live/r/<name>.json`, which any tool can read.

## Project structure

```
orza/
├── app/                      # docs site (Next.js) → orza.rwaft.live
│   ├── (docs)/               # /docs, /docs/theming, /components, /components/[slug], /blocks
│   ├── preview/              # bare demo pages for screenshot and axe tests
│   └── globals.css           # design tokens: the source of truth
├── registry/orza/ui/         # every component, as installed into projects
├── components/
│   ├── demos/<component>/    # one file per docs example (index.ts is generated)
│   ├── docs/                 # page template: preview tabs, props table, Copy prompt
│   └── site/                 # header, theme toggle, grid lines
├── lib/
│   ├── orza-utils.ts         # token-aware cn(), shipped with every component
│   └── docs/                 # component metadata, families, prompt builder
├── scripts/                  # theme sync, demo index, smoke test, screenshots
├── tests/                    # Playwright: screenshots, axe, keyboard
├── public/r/                 # generated registry JSON (do not edit)
├── registry.json             # registry index
└── DESIGN.md                 # design system, for people and agents
```

Components live in one `ui` folder because the shadcn CLI rewrites imports between components (`@/registry/orza/ui/button` → `@/components/ui/button`) only from that path. Families are recorded as registry `categories` and in `lib/docs/content`.

## Local development

```bash
git clone https://github.com/nios-x/orza.git
cd orza
pnpm install
cp .env.example .env.local     # optional: REDIS_URL for the homepage visitor count
pnpm dev                       # docs site on http://localhost:3000
pnpm registry:build            # syncs tokens, indexes demos, writes public/r/*.json
pnpm typecheck && pnpm lint
pnpm build && pnpm test:e2e    # Playwright: screenshots, axe, keyboard
pnpm test:smoke                # installs every item into fresh Next.js and Vite apps
pnpm test:screenshots:update   # regenerates Linux baselines in Docker
```

### Visitor count

The homepage footer shows how many browsers have opened the site. Each one is counted once, by a year-long cookie, in an Upstash Redis database (`lib/visitors.ts`, `app/api/visitors`). Set `REDIS_URL` (or `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`) in the deployment's environment. Without it, nothing is shown. Local runs read the count but never add to it.

### Adding a component

1. Write it in `registry/orza/ui/<name>.tsx`. Import `cn` from `@/lib/orza-utils` and other orza components from `@/registry/orza/ui/...`.
2. Add it to `registry.json`: type `registry:ui`, its npm `dependencies`, and `registryDependencies` of at least `@orza/theme` and `@orza/utils`.
3. Add demos in `components/demos/<name>/<demo>.tsx` and its metadata (demos, props, keyboard, Copy prompt rules) in `lib/docs/content/<family>.ts`.
4. Run `pnpm registry:build`, then `pnpm test:screenshots:update` for its baselines.
5. Check the definition of done in [ROADMAP.md](./ROADMAP.md): tokens only, every state, keyboard and axe, reduced motion, dark and light, smoke test, docs page, screenshots.

## Roadmap

- [x] Hull primitives, now with forms (Field, Textarea, Radio Group, Segmented) and data (Table, Avatar)
- [x] Overlays: Dialog, Sheet, Popover, Dropdown Menu
- [x] Compass `⌘K` command palette
- [x] Docs site with live previews that play on hover, manual install and a Theming page
- [x] Copy prompt on every component
- [x] orza MCP server for coding agents
- [x] Light theme polish
- [ ] Logbook components running inside the Rwaft dashboard
- [ ] orza.rwaft.live deployed and listed in the shadcn registry directory

The full plan, with what is blocked and why, is in [ROADMAP.md](./ROADMAP.md).

## Contributing

Pull requests are welcome. Open an issue first for a new component, so we can agree on its family, name and API. Please follow the checklist in [Adding a component](#adding-a-component).

## Inspiration

orza stands on the shoulders of
[Vercel's Geist](https://vercel.com/geist),
[shadcn/ui](https://ui.shadcn.com),
[21st.dev](https://21st.dev),
[Vengeance UI](https://www.vengenceui.com) and
[Framer](https://www.framer.com).
Thank you for raising the bar.

## License

[MIT](./LICENSE) © 2026 [Soumya Jaiswal](https://soumyajaiswal.me)

<div align="center">
<sub>Part of the <a href="https://rwaft.live">Rwaft</a> fleet.</sub>
</div>
