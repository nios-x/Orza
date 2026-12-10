import Link from "next/link"

import { Mark } from "@/components/site/mark"
import { SiteCompass } from "@/components/site/site-compass"
import { compassFamilies } from "@/components/site/site-header"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { site } from "@/lib/docs/site"

const link =
  "flex min-h-11 items-center rounded-sm font-semibold decoration-2 underline-offset-5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"

/** The site header as it is on the sail: the same links and tools, in ink on the cloth. */
export function HomeHeader() {
  return (
    <header className="flex flex-wrap items-center gap-x-7 py-3.5">
      <Link
        href="/"
        className="flex min-h-11 items-center gap-2.5 rounded-sm font-sail text-[22px] font-extrabold tracking-[-0.03em] font-stretch-expanded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
      >
        <Mark className="size-6" />
        orza
      </Link>
      <div className="ml-auto flex items-center gap-1 sm:order-last sm:ml-0">
        <SiteCompass
          families={compassFamilies()}
          triggerClassName="size-11 w-11 justify-center bg-transparent px-0 text-primary shadow-none hover:bg-flare-muted hover:text-primary hover:shadow-none [&>kbd]:hidden [&>span]:sr-only [&>svg]:size-4.5"
        />
        <ThemeToggle className="size-11 text-primary not-disabled:hover:bg-flare-muted [&_svg]:size-4.5" />
      </div>
      <nav aria-label="Main" className="flex gap-7 max-sm:w-full sm:ml-auto">
        <Link href="/components" className={link}>
          Components
        </Link>
        <Link href="/docs" className={link}>
          Docs
        </Link>
        <a href={site.github} className={link}>
          GitHub
        </a>
      </nav>
    </header>
  )
}
