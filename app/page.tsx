import { ArrowRightIcon, SparklesIcon } from "lucide-react"
import Link from "next/link"

import { PreviewTile } from "@/components/docs/preview-tile"
import { CommandBox } from "@/components/site/home/command-box"
import { LibraryMap } from "@/components/site/home/library-map"
import { WhyOrza } from "@/components/site/home/why-orza"
import { SiteHeader } from "@/components/site/site-header"
import { componentDocs, getComponentDoc } from "@/lib/docs/components"
import { site } from "@/lib/docs/site"
import type { ComponentDoc } from "@/lib/docs/types"
import { CTA } from "@/registry/orza/components/blocks/cta"
import { DeckHeader, DeckSection } from "@/registry/orza/components/blocks/deck-section"
import { Footer } from "@/registry/orza/components/blocks/footer"
import {
  HorizonHero,
  HorizonHeroActions,
  HorizonHeroDescription,
  HorizonHeroTitle,
} from "@/registry/orza/components/blocks/horizon-hero"
import { Bioluminescence } from "@/registry/orza/ui/bioluminescence"
import { Button } from "@/registry/orza/ui/button"
import { QuicksilverButton } from "@/registry/orza/ui/quicksilver-button"
import { TideText } from "@/registry/orza/ui/tide-text"

// The homepage is built only from orza: the Navbar and Compass in the header,
// then Deck blocks, shader components and orza parts all the way down.

/** Effects worth hovering: the shaders first, then the signatures. */
const tiles = ["quicksilver-button", "ripple-text", "bioluminescence", "compass", "build-log", "wake-trail"]
  .map((slug) => getComponentDoc(slug))
  .filter((doc): doc is ComponentDoc => Boolean(doc))

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <HorizonHero backdrop={<Bioluminescence className="opacity-80 [.dark_&]:opacity-55" />}>
          <Link
            href="/components/quicksilver-button"
            className="inline-flex items-center gap-2 rounded-full bg-surface-overlay py-1 pr-3 pl-1 text-label-sm text-secondary shadow-[0_0_0_1px_var(--border),0_1px_2px_var(--shadow-ambient)] transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
          >
            <span className="rounded-full bg-flare px-2 py-0.5 text-on-flare">New</span>
            Shader components
            <ArrowRightIcon aria-hidden className="size-3.5" strokeWidth={1.5} />
          </Link>
          <HorizonHeroTitle>
            Components that steer into the{" "}
            <TideText words={["current", "tide", "wind"]} className="font-serif font-normal text-iris italic pr-[0.08em]" />
          </HorizonHeroTitle>
          <HorizonHeroDescription className="font-mono text-mono-md">
            Monochrome, motion-first React components, shader effects and landing-page blocks for Rwaft. Install with the
            shadcn CLI; the code is yours.
          </HorizonHeroDescription>
          <HorizonHeroActions>
            <QuicksilverButton href="/components" size="lg" icon={<SparklesIcon aria-hidden strokeWidth={1.5} />}>
              Browse components
            </QuicksilverButton>
            <Button variant="ghost" size="lg" asChild>
              <Link href="/docs">
                Read the docs
                <ArrowRightIcon aria-hidden strokeWidth={1.5} />
              </Link>
            </Button>
          </HorizonHeroActions>
          <CommandBox command="npx shadcn@latest add @orza/quicksilver-button" className="mt-2 w-full max-w-lg" />
        </HorizonHero>

        <LibraryMap />

        <WhyOrza />

        <DeckSection aria-labelledby="signatures-title">
          <DeckHeader
            eyebrow="Signatures"
            title={<span id="signatures-title">Hover to play</span>}
            description="Every tile is the real component, loaded when it scrolls into view. Copy prompt hands it to your coding agent."
          />
          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {tiles.map((doc) => (
              <PreviewTile key={doc.slug} doc={doc} />
            ))}
          </div>
        </DeckSection>

        <CTA
          eyebrow="Install"
          title={
            <>
              Add it, then <em className="font-serif font-normal">own</em> it.
            </>
          }
          description={`${componentDocs.length} components and blocks. Add the @orza registry to components.json once, then install anything by name.`}
          command="npx shadcn@latest add @orza/horizon-hero"
          actions={
            <>
              <Button size="lg" asChild>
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
