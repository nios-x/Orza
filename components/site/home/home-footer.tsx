import Link from "next/link"

import { VisitorCount } from "@/components/site/visitor-count"
import { site } from "@/lib/docs/site"
import { Sail } from "@/registry/orza/ui/sail"

const links = [
  { label: "Components", href: "/components" },
  { label: "Installation", href: "/docs#installation" },
  { label: "GitHub", href: site.github },
  { label: "Changelog", href: `${site.github}/blob/main/CHANGELOG.md` },
  { label: "Rwaft", href: site.rwaft },
]

/** The links in one line, then the name on the foot of the sail. */
export function HomeFooter() {
  return (
    <footer className="dark bg-background text-primary">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-1 px-(--gutter) pt-10 pb-7">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 font-medium">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex min-h-11 items-center rounded-sm decoration-2 underline-offset-5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-1 text-secondary sm:ml-auto">
          <VisitorCount />
          <p>Italian: to turn a boat toward the wind. MIT licensed, built by {site.author}.</p>
        </div>
      </div>
      <div aria-hidden className="relative isolate aspect-[18/7] w-full overflow-hidden">
        <Sail text="orza" className="font-sail font-extrabold tracking-[-0.045em] font-stretch-expanded" />
      </div>
    </footer>
  )
}
