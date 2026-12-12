import { cn } from "@/lib/orza-utils"
import type { ReactNode } from "react"

import { Marquee } from "@/registry/orza/ui/marquee"
import { DeckHeader, DeckSection } from "@/registry/orza/components/blocks/deck-section"

export type Testimonial = { quote: string; name: string; role: string }

const sample: Testimonial[] = [
  { quote: "Deploys went from a ritual to a non-event.", name: "Asha Rao", role: "Platform lead, Halyard" },
  { quote: "Preview links settled every design review we had.", name: "Tomás Vidal", role: "Design engineer, Keelson" },
  { quote: "Rollback is one click, so we ship on Fridays now.", name: "Mei Lin", role: "Infra, Bowline" },
  { quote: "The build log tells us which step broke and why.", name: "Jonas Berg", role: "Web, Tiller" },
  { quote: "We moved twelve sites over in an afternoon.", name: "Priya Nair", role: "CTO, Mainsail" },
  { quote: "Our dashboard finally looks like the product.", name: "Leo Hart", role: "Founder, Leeward" },
]

/** One card in three is ink, so the rail has a rhythm. */
function Card({ quote, name, role, filled }: Testimonial & { filled?: boolean }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
  return (
    <figure
      className={cn(
        "flex w-80 shrink-0 flex-col justify-between gap-6 rounded-lg p-5",
        filled ? "dark bg-background text-primary" : "bg-surface-overlay shadow-hairline"
      )}
    >
      <blockquote className="text-title-md text-balance text-primary">{quote}</blockquote>
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden
          className={cn("flex size-9 items-center justify-center rounded-sm text-label-sm", filled ? "bg-surface-overlay text-sail" : "bg-primary text-sail-inverse")}
        >
          {initials}
        </span>
        <span className="flex flex-col">
          <span className="text-label-sm text-primary">{name}</span>
          <span className="text-body-sm text-tertiary">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

/**
 * Two rails of quotes moving in opposite directions, pausing on hover.
 * With reduced motion they stop and scroll by hand. The sample quotes are
 * placeholders: use real ones from real people.
 */
export function Testimonials({
  eyebrow,
  title = "Teams that stopped thinking about deploys",
  testimonials = sample,
}: {
  eyebrow?: ReactNode
  title?: ReactNode
  testimonials?: Testimonial[]
}) {
  // Both rails carry every quote, the second starting halfway, so each
  // track is wider than the page. Screen readers hear the first rail only.
  const half = Math.ceil(testimonials.length / 2)
  const rotated = [...testimonials.slice(half), ...testimonials.slice(0, half)]
  return (
    <DeckSection className="px-0 sm:px-0">
      <DeckHeader eyebrow={eyebrow} title={title} className="px-4 sm:px-6" />
      <div className="mt-12 flex flex-col gap-4">
        <Marquee fade={false} aria-label="Testimonials" gap="1rem">
          {testimonials.map((item, index) => (
            <Card key={item.name} {...item} filled={index % 3 === 1} />
          ))}
        </Marquee>
        <Marquee fade={false} aria-hidden gap="1rem" direction="right">
          {rotated.map((item, index) => (
            <Card key={item.name} {...item} filled={index % 3 === 1} />
          ))}
        </Marquee>
      </div>
    </DeckSection>
  )
}
