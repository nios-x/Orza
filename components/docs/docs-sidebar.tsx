import { NavLink } from "@/components/site/nav-link"
import { docsByFamily } from "@/lib/docs/components"

const linkClass =
  "flex h-8 items-center justify-between rounded-md px-3 text-body-md text-secondary transition-colors hover:bg-surface-raised hover:text-primary data-active:bg-surface-raised data-active:text-primary"

export function DocsSidebar() {
  return (
    <nav aria-label="Docs" className="flex flex-col gap-6 py-8 pr-4">
      <div className="flex flex-col gap-1">
        <p className="px-3 pb-1 font-mono text-eyebrow text-tertiary uppercase">Get started</p>
        <NavLink href="/docs" exact className={linkClass}>
          Introduction
        </NavLink>
        <NavLink href="/components" exact className={linkClass}>
          All components
        </NavLink>
      </div>
      {docsByFamily().map(({ family, docs }) => (
        <div key={family.slug} className="flex flex-col gap-1">
          <p className="px-3 pb-1 font-mono text-eyebrow text-tertiary uppercase">
            {family.number} / {family.name}
          </p>
          {docs.map((doc) => (
            <NavLink key={doc.slug} href={`/components/${doc.slug}`} className={linkClass}>
              {doc.name}
              {doc.signature ? (
                <span className="flex items-center">
                  <span aria-hidden className="size-1.5 rounded-full bg-flare" />
                  <span className="sr-only">, signature piece</span>
                </span>
              ) : null}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}
