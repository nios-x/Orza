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

function Card({ quote, name, role }: Testimonial) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
  return (
    <figure className="flex w-72 shrink-0 flex-col gap-4 rounded-lg bg-surface p-5 shadow-hairline">
      <blockquote className="text-body-md text-primary">{quote}</blockquote>
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-8 items-center justify-center rounded-full bg-surface-raised font-mono text-eyebrow text-secondary shadow-hairline"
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
  eyebrow = "04 / Testimonials",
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
      <DeckHeader eyebrow={eyebrow} title={title} className="px-4 sm:px-12" />
      <div className="mt-12 flex flex-col gap-4">
        <Marquee aria-label="Testimonials" gap="1rem">
          {testimonials.map((item) => (
            <Card key={item.name} {...item} />
          ))}
        </Marquee>
        <Marquee aria-hidden gap="1rem" direction="right">
          {rotated.map((item) => (
            <Card key={item.name} {...item} />
          ))}
        </Marquee>
      </div>
    </DeckSection>
  )
}
