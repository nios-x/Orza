import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { PreviewTile } from "@/components/docs/preview-tile"
import { SiteHeader } from "@/components/site/site-header"
import { componentDocs, familyDocs, getComponentDoc } from "@/lib/docs/components"
import { families } from "@/lib/docs/families"
import { site } from "@/lib/docs/site"
import type { ComponentDoc, FamilySlug } from "@/lib/docs/types"
import { CTA } from "@/registry/orza/components/blocks/cta"
import { DeckHeader, DeckSection } from "@/registry/orza/components/blocks/deck-section"
import { Footer } from "@/registry/orza/components/blocks/footer"
import {
  HorizonHero,
  HorizonHeroActions,
  HorizonHeroDescription,
  HorizonHeroEyebrow,
  HorizonHeroTitle,
} from "@/registry/orza/components/blocks/horizon-hero"
import {
  BentoCell,
  BentoCellDescription,
  BentoCellEyebrow,
  BentoCellTitle,
  BentoGrid,
} from "@/registry/orza/ui/bento-grid"
import { Button } from "@/registry/orza/ui/button"
import { Reveal } from "@/registry/orza/ui/reveal"
import { TideText } from "@/registry/orza/ui/tide-text"

// The homepage is built only from orza: the Navbar and Compass in the
// header, then Deck blocks and orza components all the way down.

const signatures: Record<FamilySlug, string> = {
  hull: "Sonar Button",
  rigging: "Compass",
  current: "Wake Trail",
  deck: "Horizon Hero",
  signal: "Beacon",
  logbook: "Live Build Log",
}

/** What a family will hold before its components are documented. */
const planned: Partial<Record<FamilySlug, string>> = {
  logbook: "Deploy Status, Live Build Log, Domain Card, Env Table",
}

/** Bento spans for the six families, two cells to a row. */
const spans = [8, 4, 4, 8, 6, 6] as const

/** One live tile per family signature (the hero is Deck's), plus Spotlight Card. */
const tiles = ["sonar-button", "compass", "wake-trail", "beacon", "build-log", "spotlight-card"]
  .map((slug) => getComponentDoc(slug))
  .filter((doc): doc is ComponentDoc => Boolean(doc))

const install = "npx shadcn@latest add @orza/horizon-hero"

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <HorizonHero>
          <HorizonHeroEyebrow>The Rwaft component library</HorizonHeroEyebrow>
          <HorizonHeroTitle>
            Components that steer into the{" "}
            <TideText words={["current", "tide", "wind"]} className="font-serif font-normal text-iris italic pr-[0.08em]" />
          </HorizonHeroTitle>
          <HorizonHeroDescription>
            Monochrome, motion-first React components and landing-page blocks. Install them with the shadcn CLI, then
            own the code.
          </HorizonHeroDescription>
          <HorizonHeroActions>
            <Button variant="flare" size="lg" asChild>
              <Link href="/components">Browse components</Link>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <Link href="/docs">
                Read the docs
                <ArrowRightIcon aria-hidden strokeWidth={1.5} />
              </Link>
            </Button>
          </HorizonHeroActions>
          <p className="font-mono text-eyebrow text-tertiary uppercase">
            {componentDocs.length} components and blocks · MIT
          </p>
        </HorizonHero>

        <DeckSection aria-labelledby="library-title">
          <DeckHeader
            eyebrow="01 / Library"
            title={<span id="library-title">Six families, one grid</span>}
            description="From a button to a whole landing page. Each family has a signature piece that only orza has."
          />
          <Reveal className="mt-12">
            <BentoGrid>
              {families.map((family, index) => {
                const docs = familyDocs(family.slug)
                return (
                  <BentoCell key={family.slug} span={spans[index]} asChild>
                    <Link href={`/components#family-${family.slug}`}>
                      <BentoCellEyebrow className="tabular-nums">
                        {family.number} / {String(families.length).padStart(2, "0")}
                      </BentoCellEyebrow>
                      <BentoCellTitle>
                        {family.name} <span className="text-tertiary">· {family.summary}</span>
                      </BentoCellTitle>
                      <BentoCellDescription>
                        {docs.length > 0 ? docs.map((doc) => doc.name).join(", ") : planned[family.slug]}
                      </BentoCellDescription>
                      <p className="mt-auto flex flex-wrap justify-between gap-x-4 gap-y-1 pt-4 text-body-sm text-tertiary">
                        <span>
                          Signature: <span className="text-secondary">{signatures[family.slug]}</span>
                        </span>
                        <span className="tabular-nums">{docs.length > 0 ? `${docs.length} items` : "Coming in v1.0"}</span>
                      </p>
                    </Link>
                  </BentoCell>
                )
              })}
            </BentoGrid>
          </Reveal>
        </DeckSection>

        <DeckSection aria-labelledby="signatures-title">
          <DeckHeader
            eyebrow="02 / Signatures"
            title={<span id="signatures-title">Hover to play</span>}
            description="Every tile is the real component. Copy prompt hands it to your coding agent; the other button copies its install command."
          />
          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {tiles.map((doc) => (
              <PreviewTile key={doc.slug} doc={doc} />
            ))}
          </div>
        </DeckSection>

        <CTA
          eyebrow="03 / Install"
          title={
            <>
              Add it, then <em className="font-serif font-normal">own</em> it.
            </>
          }
          description="Add the @orza registry to components.json once. After that, every component and block installs by name."
          command={install}
          actions={
            <>
              <Button variant="primary" size="lg" asChild>
                <Link href="/docs#installation">Set up the registry</Link>
              </Button>
              <Button variant="ghost" size="lg" asChild>
                <a href={site.github}>View on GitHub</a>
              </Button>
            </>
          }
        />
      </main>

      <Footer
        status="Registry online"
        note={`MIT licensed. Built by ${site.author}.`}
        columns={[
          {
            title: "Library",
            links: [
              { label: "Components", href: "/components" },
              { label: "Blocks", href: "/components#family-deck" },
              { label: "Docs", href: "/docs" },
              { label: "Changelog", href: `${site.github}/blob/main/CHANGELOG.md` },
            ],
          },
          {
            title: "Docs",
            links: [
              { label: "Installation", href: "/docs#installation" },
              { label: "Theming", href: "/docs#theming" },
              { label: "For agents", href: "/docs#agents" },
            ],
          },
          {
            title: "Elsewhere",
            links: [
              { label: "GitHub", href: site.github },
              { label: "Rwaft", href: site.rwaft },
            ],
          },
        ]}
      />
    </>
  )
}
