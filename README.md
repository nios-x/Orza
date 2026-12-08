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

**orza** is the component library of [Rwaft](https://rwaft.live). It is a set of dark-first, animated React components and landing-page blocks that you install straight into your codebase through the shadcn CLI. There is no runtime package to update and nothing to fight: once a component lands in your project, it is your code.

## Why orza

- **You own the code.** Components are plain `.tsx` files in your repo, built on React, Tailwind CSS v4 and Motion. Change anything.
- **Motion with a purpose.** Hover glows, cursor trails and morphing text, each tuned with spring physics and each with a built-in reduced-motion fallback.
- **Ready for AI agents.** Every component has a **Copy prompt** button, and the repo ships a [`DESIGN.md`](./DESIGN.md), so Claude Code, Cursor or any other agent can build screens that match the system.
- **Made for Rwaft.** The Logbook family (deploy status, build logs, domain cards) is the same UI that runs the Rwaft dashboard.
- **Calm by default.** A monochrome palette, hairline borders and one orange **Flare** accent for the thing that matters most.

## Quick start

**Requirements:** React 18 or 19, Tailwind CSS v4, and a project set up with shadcn (Next.js, Vite, Remix and Astro all work).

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

The CLI copies the component into `components/ui/` and installs its dependencies (usually `motion`, `clsx` and `tailwind-merge`).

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
| 01 | **Hull** (primitives) | Button, Input, Select, Checkbox, Switch, Badge, Kbd, Tooltip | **Sonar Button**: a ring ripples out from the click point |
| 02 | **Rigging** (layout & navigation) | Navbar, Dock, Sidebar, Tabs, Bento Grid | **Compass**: a `⌘K` command palette |
| 03 | **Current** (motion & text) | Tide Text, Flip Text, Marquee, Reveal, Number Ticker | **Wake Trail**: a fading trail behind the cursor |
| 04 | **Deck** (landing-page blocks) | Hero, Features, Pricing, Testimonials, CTA, Footer | **Horizon Hero**: grid lines with slow light rays |
| 05 | **Signal** (feedback) | Toast, Progress, Skeleton, Empty State | **Beacon**: a pulsing live-status dot |
| 06 | **Logbook** (Rwaft-native) | Deploy Status, Build Log, Domain Card, Env Table | **Live Build Log**: a streaming terminal with auto-scroll |

Browse all of them, with live previews that play on hover, at **[orza.rwaft.live](https://orza.rwaft.live)**.

## Theming

orza reads its colours from CSS variables, so every component follows your theme automatically. Add the tokens to your global CSS (Tailwind CSS v4):

```css
@import "tailwindcss";

@theme {
  --color-background: #050505;
  --color-surface: #0a0a0b;
  --color-surface-raised: #111113;
  --color-surface-overlay: #18181b;
  --color-border: #1f1f23;
  --color-border-strong: #2e2e33;
  --color-primary: #ededed;
  --color-on-primary: #050505;
  --color-secondary: #a1a1aa;
  --color-tertiary: #808089;
  --color-flare: #ff5b1f;
  --color-on-flare: #0a0a0a;

  --font-sans: "Geist", "Inter", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
  --font-serif: "Instrument Serif", Georgia, serif;

  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 20px;
}

/* light theme */
.light {
  --color-background: #ffffff;
  --color-surface: #fafafa;
  --color-surface-raised: #f4f4f5;
  --color-border: #e4e4e7;
  --color-primary: #0a0a0a;
  --color-on-primary: #fafafa;
  --color-secondary: #52525b;
  --color-tertiary: #71717a;
  --color-flare: #c2410c;
}
```

**Already ran `shadcn init`?** Its theme block uses some of the same names (`background`, `primary`, `secondary`, `border`). Replace those values with the ones above. If you also use shadcn's stock components, check their secondary buttons, because orza uses `secondary` for muted text.

**Want a different accent?** Change `--color-flare` and `--color-on-flare`. Keep the pair at a contrast of at least 4.5:1.

**Fonts:** Geist Sans and Geist Mono come from the `geist` npm package. Instrument Serif is on Google Fonts.

The full system (colour roles, type scale, spacing, elevation, motion timings and component rules) is in **[DESIGN.md](./DESIGN.md)**.

## Using orza with AI agents

orza is built to be read by coding agents as well as by people.

- **DESIGN.md:** keep it in your repo root. It follows the open [DESIGN.md format](https://github.com/google-labs-code/design.md), so agents get the exact tokens and the reasons behind them.
- **Copy prompt:** every component page has a button that copies a ready-made prompt. Paste it into Claude Code, Cursor or another agent, and it adds the component to your project using your theme.
- **Registry JSON:** every component is also available as raw JSON at `https://orza.rwaft.live/r/<name>.json`, which any tool can read.

## Project structure

```
orza/
├── app/                    # docs site (Next.js) → orza.rwaft.live
├── registry/
│   └── orza/
│       ├── hull/           # 01 primitives
│       ├── rigging/        # 02 layout & navigation
│       ├── current/        # 03 motion & text
│       ├── deck/           # 04 landing-page blocks
│       ├── signal/         # 05 feedback
│       └── logbook/        # 06 Rwaft-native
├── public/r/               # generated registry JSON (do not edit)
├── registry.json           # registry index
├── DESIGN.md               # design system, for people and agents
└── README.md
```

## Local development

```bash
git clone https://github.com/nios-x/orza.git
cd orza
pnpm install
pnpm dev               # docs site on http://localhost:3000
pnpm registry:build    # runs `shadcn build`, writes public/r/*.json
```

### Adding a component

1. Create the component in the right family folder, for example `registry/orza/current/tide-text.tsx`.
2. Add an entry for it to `registry.json` with its name, type, dependencies and files.
3. Run `pnpm registry:build` to generate `public/r/tide-text.json`.
4. Add a docs page with a live demo, the install command and a Copy prompt.
5. Check it against [DESIGN.md](./DESIGN.md):
   - uses tokens only, with no hard-coded colours;
   - has hover, focus-visible, active and disabled states;
   - works with the keyboard alone;
   - has a reduced-motion fallback;
   - looks right in both dark and light themes.

## Roadmap

- [ ] Hull primitives
- [ ] Compass `⌘K` command palette
- [ ] Docs site with live previews that play on hover
- [ ] Copy prompt on every component
- [ ] orza MCP server for coding agents
- [ ] Logbook components running inside the Rwaft dashboard
- [ ] Light theme polish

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
