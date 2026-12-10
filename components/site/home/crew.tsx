import Link from "next/link"

import type { HomeEntry } from "@/components/site/home/sail-state"

/** Every component by name, set as one block of type. Each name opens its page. */
export function Crew({ entries }: { entries: HomeEntry[] }) {
  return (
    <section
      id="all"
      aria-labelledby="all-title"
      className="px-(--gutter) py-[clamp(64px,7.5vw,108px)] font-sail text-[clamp(27px,4.1vw,59px)] leading-[1.16] font-bold tracking-[-0.035em]"
    >
      <h2 id="all-title" className="float-left mr-[0.5em] text-(--rust)">
        All {entries.length}
      </h2>
      <ul>
        {entries.map((entry) => (
          <li key={entry.slug} className="mr-[0.5em] inline-block">
            <Link
              href={`/components/${entry.slug}`}
              className="rounded-sm transition-colors duration-150 ease-standard hover:text-(--rust) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            >
              {entry.registry}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
