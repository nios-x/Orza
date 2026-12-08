import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { GridRow } from "@/components/site/grid";
import { Hello } from "@/registry/orza/ui/hello";

const installCommand = "npx shadcn@latest add @orza/hello";

const registryConfig = `{
  "registries": {
    "@orza": "https://orza.rwaft.live/r/{name}.json"
  }
}`;

const families = [
  {
    name: "Hull",
    contents: "Button, Input, Select, Checkbox, Switch, Badge, Kbd, Tooltip",
    signature: "Sonar Button",
    release: "v0.1",
  },
  {
    name: "Rigging",
    contents: "Navbar, Dock, Sidebar, Tabs, Bento Grid",
    signature: "Compass",
    release: "v0.5",
  },
  {
    name: "Current",
    contents: "Tide Text, Flip Text, Marquee, Reveal, Number Ticker",
    signature: "Wake Trail",
    release: "v0.5",
  },
  {
    name: "Deck",
    contents: "Hero, Features, Pricing, Testimonials, CTA, Footer",
    signature: "Horizon Hero",
    release: "v0.5",
  },
  {
    name: "Signal",
    contents: "Toast, Progress, Skeleton, Empty State",
    signature: "Beacon",
    release: "v0.5",
  },
  {
    name: "Logbook",
    contents: "Deploy Status, Build Log, Domain Card, Env Table",
    signature: "Live Build Log",
    release: "v1.0",
  },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-eyebrow text-tertiary uppercase">{children}</p>
  );
}

export default function Home() {
  return (
    <>
      <header className="px-4 sm:px-6">
        <div className="mx-auto flex h-14 max-w-page items-center justify-between border-x border-dashed border-border px-4 sm:px-6">
          <span className="text-title-md text-primary">orza</span>
          <nav aria-label="External" className="flex items-center gap-1">
            <a
              href="https://github.com/nios-x/orza"
              className="inline-flex h-8 items-center gap-1 rounded-md px-3 text-label-sm text-secondary transition-colors hover:bg-surface-raised hover:text-primary"
            >
              GitHub
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
            </a>
            <a
              href="https://rwaft.live"
              className="inline-flex h-8 items-center gap-1 rounded-md px-3 text-label-sm text-secondary transition-colors hover:bg-surface-raised hover:text-primary"
            >
              Rwaft
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <GridRow className="grid gap-12 px-4 py-16 sm:px-12 sm:py-24 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <Eyebrow>00 / Foundations</Eyebrow>
            <h1 className="mt-6 text-headline-lg text-primary sm:text-display-lg lg:text-display-xl">
              Components that steer into the{" "}
              <em className="font-serif font-normal tracking-tight text-flare">
                wind.
              </em>
            </h1>
            <p className="mt-6 max-w-[60ch] text-body-lg text-secondary">
              orza is the component library of Rwaft: dark-first React
              components and landing-page blocks that install with the shadcn
              CLI. Once a component lands in your project, it is your code.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:pt-10">
            <figure>
              <div className="flex h-70 items-center justify-center rounded-xl bg-background shadow-hairline">
                <Hello />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="text-title-md text-primary">Hello</span>
                <span className="text-body-sm text-tertiary">
                  Pipeline check, not a real component
                </span>
              </figcaption>
            </figure>
          </div>
        </GridRow>

        <GridRow className="grid gap-6 px-4 py-16 sm:px-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Install</Eyebrow>
            <h2 className="mt-4 text-headline-sm text-primary">
              One command per component
            </h2>
            <p className="mt-3 text-body-md text-secondary">
              Add the orza registry to <code className="font-mono text-mono-md text-primary">components.json</code>,
              then add components by name. The CLI copies the source into your
              project and installs what it needs.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-8">
            <div className="flex items-center gap-2 rounded-lg bg-surface py-2 pr-2 pl-4 shadow-hairline">
              <span aria-hidden className="font-mono text-mono-md text-tertiary">
                $
              </span>
              <code className="min-w-0 flex-1 overflow-x-auto font-mono text-mono-md whitespace-nowrap text-primary">
                {installCommand}
              </code>
              <CopyButton value={installCommand} label="Copy install command" />
            </div>

            <div className="relative rounded-lg bg-surface shadow-hairline">
              <div className="flex items-center justify-between border-b border-border py-2 pr-2 pl-4">
                <span className="font-mono text-eyebrow text-tertiary uppercase">
                  components.json
                </span>
                <CopyButton value={registryConfig} label="Copy registry config" />
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-mono-md text-primary">
                <code>{registryConfig}</code>
              </pre>
            </div>
          </div>
        </GridRow>

        <GridRow className="px-4 py-16 sm:px-12">
          <Eyebrow>Library map</Eyebrow>
          <h2 className="mt-4 text-headline-sm text-primary">Six families</h2>

          <ol className="mt-8 grid gap-px overflow-hidden rounded-lg bg-border shadow-hairline sm:grid-cols-2 lg:grid-cols-3">
            {families.map((family, index) => (
              <li key={family.name} className="flex flex-col gap-3 bg-background p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-eyebrow text-tertiary uppercase tabular-nums">
                    {String(index + 1).padStart(2, "0")} / {String(families.length).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-surface-raised px-2 py-0.5 text-label-sm text-secondary">
                    {family.release}
                  </span>
                </div>
                <h3 className="text-title-md text-primary">{family.name}</h3>
                <p className="text-body-sm text-secondary">{family.contents}</p>
                <p className="mt-auto text-body-sm text-tertiary">
                  Signature: <span className="text-secondary">{family.signature}</span>
                </p>
              </li>
            ))}
          </ol>
        </GridRow>
      </main>

      <footer className="border-t border-border px-4 sm:px-6">
        <div className="mx-auto flex max-w-page flex-col gap-2 border-x border-dashed border-border px-4 py-8 sm:flex-row sm:justify-between sm:px-12">
          <p className="text-body-sm text-tertiary">
            orza is the component library of Rwaft. MIT licensed.
          </p>
          <p className="font-mono text-eyebrow text-tertiary uppercase">
            Phase 0 · Foundations
          </p>
        </div>
      </footer>
    </>
  );
}
