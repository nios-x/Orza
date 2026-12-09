import { LayoutTemplateIcon, MousePointerClickIcon, SearchIcon, WavesIcon, type LucideIcon } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { CommandBox } from "@/components/site/home/command-box"
import { Device, Stage } from "@/components/site/home/stage"
import { componentDocs, familyDocs } from "@/lib/docs/components"
import { families, getFamily } from "@/lib/docs/families"
import type { FamilySlug } from "@/lib/docs/types"
import { Badge } from "@/registry/orza/ui/badge"
import { Beacon } from "@/registry/orza/ui/beacon"
import { Button } from "@/registry/orza/ui/button"
import { Kbd } from "@/registry/orza/ui/kbd"
import { Progress } from "@/registry/orza/ui/progress"
import { Switch } from "@/registry/orza/ui/switch"

type Path = {
  title: string
  subtitle: string
  icon: LucideIcon
  families: [FamilySlug, FamilySlug]
  stage: ReactNode
}

const paths: Path[] = [
  {
    title: "Controls",
    subtitle: "Things you press and type into",
    icon: MousePointerClickIcon,
    families: ["hull", "rigging"],
    stage: (
      <Device className="w-[300px]">
        <div className="flex h-9 items-center gap-2 rounded-md bg-surface px-3 text-body-sm text-tertiary shadow-hairline">
          <SearchIcon className="size-4" strokeWidth={1.5} />
          <span className="flex-1">Search components</span>
          <Kbd>⌘K</Kbd>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm">Deploy</Button>
          <Button size="sm" variant="secondary">
            Preview
          </Button>
          <Badge variant="flare" className="ml-auto">
            New
          </Badge>
        </div>
        <div className="flex items-center justify-between rounded-md bg-surface px-3 py-2.5 shadow-hairline">
          <span className="text-label-sm text-primary">Preview deploys</span>
          <Switch defaultChecked tabIndex={-1} />
        </div>
      </Device>
    ),
  },
  {
    title: "Motion",
    subtitle: "Effects and live status",
    icon: WavesIcon,
    families: ["current", "signal"],
    stage: (
      <Device className="w-[300px]">
        <p className="text-headline-sm text-primary">
          Ship it <em className="text-iris pr-[0.08em] font-serif font-normal">calmly</em>
        </p>
        <ul className="flex flex-col gap-2 font-mono text-mono-md">
          <li className="flex items-center justify-between">
            <span className="text-secondary">feat/pricing</span>
            <Beacon status="live">Building</Beacon>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-secondary">main</span>
            <Beacon status="success">Ready</Beacon>
          </li>
        </ul>
        <Progress value={64} variant="flare" label="Uploading build output" showValue />
      </Device>
    ),
  },
  {
    title: "Pages",
    subtitle: "Landing blocks and deploy UI",
    icon: LayoutTemplateIcon,
    families: ["deck", "logbook"],
    stage: (
      <Device className="w-[300px] items-center text-center">
        <p className="font-mono text-eyebrow text-tertiary uppercase">01 / Deploy</p>
        <p className="font-display text-title-md font-normal text-primary">Ship every branch</p>
        <div className="h-px w-full bg-[linear-gradient(to_right,transparent,var(--iris-1),var(--iris-2),var(--iris-3),transparent)]" />
        <pre className="w-full rounded-md bg-surface p-3 text-left font-mono text-mono-md text-secondary shadow-hairline">
          <span className="text-tertiary">03 </span>Compiled in 2.1s{"\n"}
          <span className="text-tertiary">04 </span>
          <span className="text-success">Ready</span> orza.rwaft.live
        </pre>
      </Device>
    ),
  },
]

/**
 * Library map: the six families as three paths, each with a live
 * composition of real orza components and links into both families.
 */
export function LibraryMap() {
  return (
    <section aria-labelledby="library-title" className="border-t border-border px-4 sm:px-6">
      <div className="mx-auto max-w-page border-x border-dashed border-border">
        <div className="flex flex-col gap-10 px-4 pt-16 pb-12 sm:px-12 sm:pt-24 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-xl flex-col gap-4">
            <p className="font-mono text-eyebrow text-tertiary uppercase">Library map</p>
            <h2 id="library-title" className="font-display text-headline-md font-normal text-primary sm:text-headline-lg">
              Build with orza.
            </h2>
            <p className="font-mono text-mono-md text-secondary">
              Six families in three paths: controls you press, motion you feel, and pages you ship. Every piece installs
              with one command and lands in your repo as code you own.
            </p>
          </div>
          <div className="flex w-full max-w-md flex-col gap-2">
            <CommandBox command="npx shadcn@latest add @orza/[component]" />
            <dl className="grid grid-cols-3 overflow-hidden rounded-lg bg-surface-overlay shadow-hairline">
              {[
                [String(componentDocs.length), "Components"],
                [String(families.length).padStart(2, "0"), "Families"],
                ["CLI", "Ready"],
              ].map(([value, label], index) => (
                <div key={label} className={index > 0 ? "border-l border-border px-4 py-3" : "px-4 py-3"}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-title-md font-normal text-primary tabular-nums">{value}</dd>
                  <dd aria-hidden className="text-label-sm text-tertiary">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="grid border-t border-border lg:grid-cols-3">
          {paths.map((path, index) => (
            <article
              key={path.title}
              aria-labelledby={`path-${path.title}`}
              className="flex min-w-0 flex-col gap-4 border-border p-4 not-first:border-t sm:p-5 lg:not-first:border-t-0 lg:not-first:border-l"
            >
              <header className="flex items-start gap-3">
                <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-md text-secondary shadow-hairline">
                  <path.icon className="size-4" strokeWidth={1.5} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 id={`path-${path.title}`} className="font-display text-label-md font-normal text-primary">
                    {path.title}
                  </h3>
                  <p className="text-label-sm text-tertiary">{path.subtitle}</p>
                </div>
                <span className="font-mono text-eyebrow text-tertiary tabular-nums">
                  {String(index + 1).padStart(2, "0")}/{String(paths.length).padStart(2, "0")}
                </span>
              </header>
              <Stage className="h-72">{path.stage}</Stage>
              <div className="grid grid-cols-2 gap-3">
                {path.families.map((slug) => {
                  const family = getFamily(slug)
                  const docs = familyDocs(slug)
                  return (
                    <Link
                      key={slug}
                      href={`/components#family-${slug}`}
                      className="group flex flex-col gap-1 rounded-lg bg-surface-overlay p-3 shadow-hairline transition-shadow duration-150 hover:shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
                    >
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-label-sm font-normal text-primary">{family.name}</span>
                        <span className="font-mono text-eyebrow text-tertiary tabular-nums">{family.number}</span>
                      </span>
                      <span className="truncate text-label-sm text-tertiary">
                        {docs.length} items · {docs.slice(0, 3).map((doc) => doc.name).join(", ")}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
