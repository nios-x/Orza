"use client"

import { BookOpenIcon, ComponentIcon, LayoutGridIcon } from "lucide-react"
import { useRouter } from "next/navigation"

import { cn } from "@/lib/orza-utils"
import { Kbd } from "@/registry/orza/ui/kbd"
import {
  Compass,
  CompassContent,
  CompassEmpty,
  CompassFooter,
  CompassGroup,
  CompassInput,
  CompassItem,
  CompassItemHint,
  CompassList,
  CompassTrigger,
} from "@/registry/orza/ui/compass"

export type CompassEntry = { slug: string; name: string; tags: string[]; signature?: boolean }
export type CompassFamily = { slug: string; heading: string; name: string; entries: CompassEntry[] }

/** The site's ⌘K palette: pages, then every component grouped by family. */
export function SiteCompass({ families, triggerClassName }: { families: CompassFamily[]; triggerClassName?: string }) {
  const router = useRouter()

  return (
    <Compass>
      {/* Icon only under sm: the shortcut hides and the label stays for screen readers. */}
      <CompassTrigger
        className={cn("max-sm:w-9 max-sm:justify-center max-sm:px-0 max-sm:[&>kbd]:hidden max-sm:[&>span]:sr-only", triggerClassName)}
      >
        Search components
      </CompassTrigger>
      <CompassContent label="Search orza">
        <CompassInput placeholder="Search components and pages" />
        <CompassList>
          <CompassEmpty>No components match. Try another word.</CompassEmpty>
          <CompassGroup heading="Pages">
            <CompassItem value="Introduction" keywords={["docs", "install", "theme"]} onSelect={() => router.push("/docs")}>
              <BookOpenIcon aria-hidden strokeWidth={1.5} />
              Introduction
            </CompassItem>
            <CompassItem value="All components" keywords={["gallery"]} onSelect={() => router.push("/components")}>
              <LayoutGridIcon aria-hidden strokeWidth={1.5} />
              All components
            </CompassItem>
          </CompassGroup>
          {families.map((family) => (
            <CompassGroup key={family.slug} heading={family.heading}>
              {family.entries.map((entry) => (
                <CompassItem
                  key={entry.slug}
                  value={entry.name}
                  keywords={[family.name, ...entry.tags]}
                  onSelect={() => router.push(`/components/${entry.slug}`)}
                >
                  <ComponentIcon aria-hidden strokeWidth={1.5} />
                  {entry.name}
                  {entry.signature ? <CompassItemHint>Signature</CompassItemHint> : null}
                </CompassItem>
              ))}
            </CompassGroup>
          ))}
        </CompassList>
        <CompassFooter>
          <span>
            <Kbd>↑↓</Kbd>move
          </span>
          <span>
            <Kbd>↵</Kbd>open
          </span>
          <span>
            <Kbd>esc</Kbd>close
          </span>
        </CompassFooter>
      </CompassContent>
    </Compass>
  )
}
