import { Button } from "@/registry/orza/ui/button"
import { SpotlightCard } from "@/registry/orza/ui/spotlight-card"

export default function SpotlightCardDefault() {
  return (
    <div className="@container w-full max-w-xl">
      <div className="grid gap-4 @md:grid-cols-2">
        <SpotlightCard className="flex flex-col gap-3">
          <span className="text-title-md text-primary">Hobby</span>
          <span className="text-headline-lg text-primary tabular-nums">$0</span>
          <span className="text-body-sm text-secondary">One project, preview URLs, community support.</span>
          <Button variant="secondary" size="sm" className="mt-2 w-fit">
            Start free
          </Button>
        </SpotlightCard>
        <SpotlightCard className="flex flex-col gap-3">
          <span className="text-title-md text-primary">Pro</span>
          <span className="text-headline-lg text-primary tabular-nums">$20</span>
          <span className="text-body-sm text-secondary">Unlimited projects, custom domains, build logs kept 30 days.</span>
          <Button size="sm" className="mt-2 w-fit">
            Upgrade
          </Button>
        </SpotlightCard>
      </div>
    </div>
  )
}
