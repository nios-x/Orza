import type { ReactNode } from "react"

import { Beacon } from "@/registry/orza/ui/beacon"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

export type FooterColumn = { title: string; links: { label: string; href: string }[] }

const sample: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Components", href: "#" },
      { label: "Blocks", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Docs",
    links: [
      { label: "Installation", href: "#" },
      { label: "Theming", href: "#" },
      { label: "For agents", href: "#" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub", href: "#" },
      { label: "Rwaft", href: "#" },
    ],
  },
]

const linkClass =
  "rounded-sm text-body-sm text-secondary decoration-sail decoration-2 underline-offset-4 transition-colors duration-150 ease-standard hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"

/**
 * The page footer: brand and status on the left, link columns on the right,
 * and a small line along the bottom.
 */
export function Footer({
  brand = "orza",
  tagline = "Components that move with intent and stay on course.",
  status = "All systems normal",
  columns = sample,
  note = "MIT licensed",
}: {
  brand?: ReactNode
  tagline?: ReactNode
  /** The Beacon's text. Pass null to leave the status out. */
  status?: string | null
  columns?: FooterColumn[]
  note?: ReactNode
}) {
  return (
    <footer data-slot="footer">
      <div aria-hidden className="relative h-0.5">
        <Quicksilver heat={0.3} size={90} flow={0.6} className="rounded-none" />
      </div>
      <div className="mx-auto grid max-w-page gap-12 px-4 py-16 sm:px-6 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-5">
          <p className="text-headline-sm text-primary">{brand}</p>
          <p className="max-w-xs text-body-sm text-secondary">{tagline}</p>
          {status ? (
            <Beacon status="success" className="mt-2">
              {status}
            </Beacon>
          ) : null}
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <p className="text-label-sm text-primary">{column.title}</p>
              <ul className="flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="mx-auto flex max-w-page flex-col gap-2 px-4 pb-8 sm:flex-row sm:justify-between sm:px-6">
        <p className="text-body-sm text-tertiary">{note}</p>
        <p className="text-body-sm text-tertiary">Built on Rwaft</p>
      </div>
    </footer>
  )
}
