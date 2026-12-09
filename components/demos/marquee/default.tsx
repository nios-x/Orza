import { Marquee } from "@/registry/orza/ui/marquee"

const crews = ["Halyard", "Keelson", "Bowline", "Tiller", "Mainsail", "Leeward", "Starboard", "Foredeck"]

export default function MarqueeDefault() {
  return (
    <div className="flex w-full flex-col gap-4">
      <p className="text-center font-mono text-eyebrow text-tertiary uppercase">Shipping on orza</p>
      <Marquee aria-label="Teams shipping on orza" gap="3rem">
        {crews.map((name) => (
          <span key={name} className="text-headline-sm whitespace-nowrap text-secondary">
            {name}
          </span>
        ))}
      </Marquee>
    </div>
  )
}
