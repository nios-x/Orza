"use client"

import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import { DemoStage, type DemoSummary } from "@/components/docs/demo-stage"
import { CommandBox } from "@/components/site/home/command-box"
import { cn } from "@/lib/orza-utils"

export type IndexEntry = DemoSummary & { description: string; command: string }
export type IndexFamily = { slug: string; name: string; summary: string; entries: IndexEntry[] }

/** Wait this long before swapping the preview, so a pointer passing over names does not load each one. */
const SETTLE_MS = 90
/** The preview's inner width: the 420px column less 24px padding on each side. */
const STAGE_WIDTH = 372

/**
 * Every component by name, with one live preview that follows the pointer and
 * keyboard focus. Each name links to its page, so without a hovering pointer
 * (or under lg, where the preview is hidden) it is a plain index.
 */
export function LibraryIndex({ families, initial }: { families: IndexFamily[]; initial: string }) {
  const [active, setActive] = useState(initial)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const entry = families.flatMap((family) => family.entries).find((item) => item.slug === active)
  const show = (slug: string) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setActive(slug), SETTLE_MS)
  }

  return (
    <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_420px]">
      <div className="border-b border-border">
        {families.map((family) => (
          <section
            key={family.slug}
            aria-labelledby={`index-${family.slug}`}
            className="grid gap-x-8 gap-y-3 border-t border-border py-6 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
          >
            <div className="flex items-baseline gap-3 sm:flex-col sm:gap-0.5 sm:pt-1">
              <h3 id={`index-${family.slug}`} className="text-label-md text-primary">
                <Link
                  href={`/components#family-${family.slug}`}
                  className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
                >
                  {family.name}
                </Link>
              </h3>
              <p className="text-body-sm text-tertiary">{family.summary}</p>
            </div>
            <ul className="group/names -mx-2 flex flex-wrap">
              {family.entries.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/components/${item.slug}`}
                    onPointerEnter={() => show(item.slug)}
                    onPointerLeave={() => clearTimeout(timer.current)}
                    onFocus={() => show(item.slug)}
                    className={cn(
                      "block rounded-md px-2 py-1 text-title-md font-medium whitespace-nowrap text-primary transition-colors duration-150 ease-standard sm:text-headline-sm",
                      "group-hover/names:not-hover:text-tertiary",
                      "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare"
                    )}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {entry ? (
        <aside aria-label="Preview" className="max-lg:hidden">
          <div className="sticky top-24 flex flex-col gap-4">
            <div
              key={entry.slug}
              inert
              data-slot="tile-stage"
              className={cn(
                "flex h-85 items-center justify-center overflow-hidden rounded-xl bg-surface shadow-hairline motion-safe:animate-fade-in",
                entry.kind === "block" ? "items-stretch" : "p-6"
              )}
            >
              <DemoStage doc={entry} width={STAGE_WIDTH} />
            </div>
            <div className="flex flex-col gap-2 px-1">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-title-md text-primary">{entry.name}</p>
                <Link
                  href={`/components/${entry.slug}`}
                  tabIndex={-1}
                  aria-hidden
                  className="inline-flex items-center gap-1.5 text-label-sm text-secondary transition-colors hover:text-primary"
                >
                  Open
                  <ArrowRightIcon className="size-3.5" strokeWidth={1.5} />
                </Link>
              </div>
              <p className="line-clamp-3 min-h-15 text-body-sm text-secondary">{entry.description}</p>
            </div>
            <CommandBox command={entry.command} label={`Copy install command for ${entry.name}`} />
          </div>
        </aside>
      ) : null}
    </div>
  )
}
