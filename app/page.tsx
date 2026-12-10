import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { CommandHero } from "@/components/site/home/command-hero"
import { NameIndex } from "@/components/site/home/name-index"
import { Setup } from "@/components/site/home/setup"
import { ShaderTuner } from "@/components/site/home/shader-tuner"
import { Wordmark } from "@/components/site/home/wordmark"
import { SiteHeader } from "@/components/site/site-header"
import { componentDocs } from "@/lib/docs/components"
import { site } from "@/lib/docs/site"
import { Footer } from "@/registry/orza/components/blocks/footer"

// The homepage is the install command. The hero runs it through every
// component, the index lists them, the tuner opens up the shaders, and the
// setup is the one step the command needs first.

/** What the hero sends to the browser: names and one demo each, not the docs. */
const heroEntries = componentDocs.map((doc) => ({
  slug: doc.slug,
  name: doc.name,
  registry: doc.registry,
  family: doc.family,
  kind: doc.kind,
  tile: doc.tile,
  demo: doc.demos[0].slug,
}))

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <CommandHero
          entries={heroEntries}
          title="React components with the motion worked out"
          lead={`${componentDocs.length} pieces for Tailwind CSS, from buttons to shader backdrops. One command puts the source in your repo.`}
        />

        <section aria-labelledby="index-title" className="mx-auto max-w-page px-4 pt-20 sm:px-6 sm:pt-32">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 sm:mb-14">
            <h2 id="index-title" className="text-headline-md text-primary sm:text-headline-lg">
              All {componentDocs.length}, by name
            </h2>
            <Link
              href="/components"
              className="inline-flex items-center gap-1.5 rounded-sm text-label-md text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            >
              See them all running
              <ArrowRightIcon aria-hidden className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
          <NameIndex />
        </section>

        <div className="pt-24 sm:pt-32">
          <ShaderTuner id="tuner-title" title="Tune the shader, then copy the code" />
        </div>

        <section aria-labelledby="setup-title" className="mx-auto max-w-page px-4 pt-24 pb-24 sm:px-6 sm:pt-32 sm:pb-32">
          <Setup />
        </section>
      </main>

      <Footer
        tagline="Italian: to turn a boat toward the wind."
        status={null}
        note={`MIT licensed. Built by ${site.author}.`}
        columns={[
          {
            title: "Library",
            links: [
              { label: "Components", href: "/components" },
              { label: "Blocks", href: "/components#family-deck" },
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
      <Wordmark />
    </>
  )
}
