import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"

import { NavLink } from "@/components/site/nav-link"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { site } from "@/lib/docs/site"

const links = [
  { href: "/docs", label: "Docs" },
  { href: "/components", label: "Components" },
]

const linkClass =
  "inline-flex h-8 items-center rounded-md px-3 text-label-md text-secondary transition-colors hover:text-primary data-active:text-primary"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-page items-center gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="rounded-sm text-title-md text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
        >
          orza
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          {links.map((link) => (
            <NavLink key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <a
            href={site.github}
            className="inline-flex h-8 items-center gap-1 rounded-md px-3 text-label-md text-secondary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
          >
            GitHub
            <ArrowUpRightIcon aria-hidden className="size-4" strokeWidth={1.5} />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
