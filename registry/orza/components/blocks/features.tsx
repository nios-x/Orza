import { GaugeIcon, GitBranchIcon, ScrollTextIcon, UndoIcon, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Beacon } from "@/registry/orza/ui/beacon"
import { BentoCell, BentoCellDescription, BentoCellEyebrow, BentoCellTitle, BentoCellVisual, BentoGrid } from "@/registry/orza/ui/bento-grid"
import { Button } from "@/registry/orza/ui/button"
import { NumberTicker } from "@/registry/orza/ui/number-ticker"
import { Reveal } from "@/registry/orza/ui/reveal"
import { DeckHeader, DeckSection } from "@/registry/orza/components/blocks/deck-section"

export type Feature = {
  icon: LucideIcon
  eyebrow?: string
  title: string
  description: string
  span: 4 | 6 | 8 | 12
  /** Make the cell ink, plain or in an edge of liquid metal. One per grid. */
  tone?: "plain" | "ink" | "metal"
  visual?: ReactNode
}

const sample: Feature[] = [
  {
    icon: GitBranchIcon,
    title: "A URL for every branch",
    description: "Every push gets its own deployment, so reviews happen on the real thing.",
    span: 8,
    visual: (
      <ul className="flex w-full max-w-sm flex-col gap-3 font-mono text-mono-md">
        <li className="flex items-center justify-between gap-4">
          <span className="text-secondary">feat/pricing</span>
          <Beacon status="live">Building</Beacon>
        </li>
        <li className="flex items-center justify-between gap-4">
          <span className="text-secondary">fix/nav-blur</span>
          <Beacon status="success">Ready</Beacon>
        </li>
        <li className="flex items-center justify-between gap-4">
          <span className="text-secondary">main</span>
          <Beacon status="success">Production</Beacon>
        </li>
      </ul>
    ),
  },
  {
    icon: UndoIcon,
    title: "Undo in one click",
    description: "Every deployment stays warm, so going back takes a second.",
    span: 4,
    visual: (
      <Button variant="flare">
        <UndoIcon aria-hidden strokeWidth={2} />
        Roll back
      </Button>
    ),
  },
  {
    icon: GaugeIcon,
    title: "Builds in seconds",
    description: "Cached installs and incremental builds keep the loop short.",
    span: 4,
    visual: (
      <p className="text-display-lg text-primary">
        <NumberTicker value={41} />
        <span className="text-headline-sm text-tertiary">s</span>
      </p>
    ),
  },
  {
    icon: ScrollTextIcon,
    title: "Logs that say what broke",
    description: "Build output streams live and points at the failing step.",
    span: 8,
    tone: "metal",
    visual: (
      <pre className="w-full max-w-md overflow-hidden rounded-lg bg-surface p-4 text-left font-mono text-mono-md text-secondary shadow-hairline">
        <span className="text-tertiary">03 </span>Installing dependencies{"\n"}
        <span className="text-tertiary">04 </span>Compiled in 2.1s{"\n"}
        <span className="text-tertiary">05 </span>
        <span className="text-success">Ready</span> orza.rwaft.live
      </pre>
    ),
  },
]

/**
 * Features as a bento grid: a heading, then cells that span
 * 4 or 8 columns, each with a small live visual made from orza parts.
 * Replace the sample content with your own.
 */
export function Features({
  eyebrow,
  title = "Everything between push and production",
  description = "Preview URLs, instant rollbacks and logs that read like sentences.",
  features = sample,
}: {
  eyebrow?: ReactNode
  title?: ReactNode
  description?: ReactNode
  features?: Feature[]
}) {
  return (
    <DeckSection>
      <DeckHeader eyebrow={eyebrow} title={title} description={description} />
      <Reveal className="mt-12">
        <BentoGrid>
          {features.map((feature) => (
            <BentoCell key={feature.title} span={feature.span} tone={feature.tone}>
              {/* Visuals are illustrations: inert and hidden from assistive tech. */}
              {feature.visual ? (
                <BentoCellVisual aria-hidden inert>
                  {feature.visual}
                </BentoCellVisual>
              ) : null}
              <feature.icon aria-hidden className="size-5 text-sail-text" strokeWidth={2} />
              {feature.eyebrow ? <BentoCellEyebrow>{feature.eyebrow}</BentoCellEyebrow> : null}
              <BentoCellTitle>{feature.title}</BentoCellTitle>
              <BentoCellDescription>{feature.description}</BentoCellDescription>
            </BentoCell>
          ))}
        </BentoGrid>
      </Reveal>
    </DeckSection>
  )
}
