import { Marquee } from "@/registry/orza/ui/marquee"

const crews = ["Halyard", "Keelson", "Bowline", "Tiller", "Mainsail", "Leeward", "Starboard", "Foredeck"]

export default function MarqueeDefault() {
  return (
    <div className="flex w-full flex-col gap-4">
      <p className="text-center text-label-md text-secondary">Shipping on orza</p>
      <Marquee aria-label="Teams shipping on orza" gap="2.5rem" mark>
        {crews.map((name) => (
          <span key={name} className="text-headline-md whitespace-nowrap text-primary">
            {name}
          </span>
        ))}
      </Marquee>
    </div>
  )
}
