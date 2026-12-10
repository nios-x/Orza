import Link from "next/link"

import { CopyButton } from "@/components/site/copy-button"
import { docsByFamily } from "@/lib/docs/components"
import { installCommand } from "@/lib/docs/prompt"

/** Every component by family, one line each: the name opens its page, the icon copies its command. */
export function NameIndex() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-6">
      {docsByFamily().map(({ family, docs }) => (
        <section key={family.slug} aria-labelledby={`index-${family.slug}`}>
          <h3 id={`index-${family.slug}`} className="text-title-md text-primary">
            <Link
              href={`/components#family-${family.slug}`}
              className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            >
              {family.name}
            </Link>
          </h3>
          <p className="text-body-sm text-tertiary">{family.summary}</p>
          <ul className="mt-4 border-t border-border pt-2">
            {docs.map((doc) => (
              <li key={doc.slug} className="group/name flex min-h-8 items-center justify-between">
                <Link
                  href={`/components/${doc.slug}`}
                  className="min-w-0 truncate rounded-sm py-1 text-body-md text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
                >
                  {doc.name}
                </Link>
                <CopyButton
                  value={installCommand(doc)}
                  label={`Copy install command for ${doc.name}`}
                  className="transition-opacity group-hover/name:opacity-100 focus-visible:opacity-100 [@media(hover:hover)]:opacity-0"
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
