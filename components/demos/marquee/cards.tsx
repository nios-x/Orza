import { cn } from "@/lib/orza-utils"
import { Marquee } from "@/registry/orza/ui/marquee"

const notes = [
  { quote: "Deploys went from a ritual to a non-event.", who: "Platform team, Halyard" },
  { quote: "Preview links settled every design review.", who: "Design, Keelson" },
  { quote: "Rollback is one click, so we ship on Fridays.", who: "Infra, Bowline" },
  { quote: "The build log tells us where it broke.", who: "Web, Tiller" },
]

export default function MarqueeCards() {
  return (
    <Marquee fade={false} direction="right" duration={60} gap="1rem" aria-label="What teams say">
      {notes.map((note, index) => (
        <figure
          key={note.who}
          className={cn("flex w-64 shrink-0 flex-col gap-3 rounded-lg p-4", index % 2 ? "dark bg-background text-primary" : "bg-surface-overlay shadow-hairline")}
        >
          <blockquote className="text-body-sm text-primary">{note.quote}</blockquote>
          <figcaption className="text-body-sm text-tertiary">{note.who}</figcaption>
        </figure>
      ))}
    </Marquee>
  )
}
