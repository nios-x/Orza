import { ArrowRightIcon } from "lucide-react"

import {
  HorizonHero,
  HorizonHeroActions,
  HorizonHeroDescription,
  HorizonHeroEyebrow,
  HorizonHeroTitle,
} from "@/registry/orza/components/blocks/horizon-hero"
import { Button } from "@/registry/orza/ui/button"
import { SonarButton } from "@/registry/orza/ui/sonar-button"
import { TideText } from "@/registry/orza/ui/tide-text"

export default function HorizonHeroDefault() {
  return (
    <HorizonHero>
      <HorizonHeroEyebrow>Deploy platform</HorizonHeroEyebrow>
      <HorizonHeroTitle>
        Ship it{" "}
        <TideText words={["calmly", "daily", "anywhere"]} className="font-serif font-normal text-iris italic pr-[0.08em]" />
      </HorizonHeroTitle>
      <HorizonHeroDescription>
        Push a branch and get a preview URL. Merge it and it is live. Roll back in one click.
      </HorizonHeroDescription>
      <HorizonHeroActions>
        <SonarButton variant="flare" size="lg">
          Start deploying
        </SonarButton>
        <Button variant="ghost" size="lg">
          Read the docs
          <ArrowRightIcon aria-hidden strokeWidth={1.5} />
        </Button>
      </HorizonHeroActions>
    </HorizonHero>
  )
}
