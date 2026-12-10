import Link from "next/link"
import type { ReactNode } from "react"

import { HeroStage } from "@/components/site/home/hero-stage"
import { LibraryIndex } from "@/components/site/home/library-index"
import { Checks, OwnTheCode } from "@/components/site/home/own-the-code"
import { ShaderTuner } from "@/components/site/home/shader-tuner"
import { Wordmark } from "@/components/site/home/wordmark"
import { SiteHeader } from "@/components/site/site-header"
import { componentDocs, docsByFamily } from "@/lib/docs/components"
import { installCommand } from "@/lib/docs/prompt"
import { site } from "@/lib/docs/site"
import { cn } from "@/lib/orza-utils"
import { CTA } from "@/registry/orza/components/blocks/cta"
import { Footer } from "@/registry/orza/components/blocks/footer"
import { Button } from "@/registry/orza/ui/button"

// The homepage is the library at work: every control, effect and block on it
// is the component you would install.

/** What the index sends to the browser: names and one demo each, not the docs. */
const indexFamilies = docsByFamily().map(({ family, docs }) => ({
  slug: family.slug,
  name: family.name,
  summary: family.summary,
  entries: docs.map((doc) => ({
    slug: doc.slug,
    name: doc.name,
    kind: doc.kind,
    tile: doc.tile,
    demo: doc.demos[0].slug,
    description: doc.description,
    command: installCommand(doc),
  })),
}))

/** A section on the same container as Navbar. Split puts the heading beside the content. */
function Section({
  id,
  title,
  lead,
  split = false,
  children,
}: {
  id: string
  title: string
  lead: string
  split?: boolean
  children: ReactNode
}) {
  return (
    <section aria-labelledby={id} className="pt-20 sm:pt-32">
      <div
        className={cn(
          "mx-auto grid max-w-page gap-10 px-4 sm:px-6",
          split ? "lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16" : "sm:gap-14"
        )}
      >
        <div className="flex flex-col gap-4">
          <h2 id={id} className={cn("max-w-3xl text-headline-md text-balance text-primary sm:text-headline-lg", !split && "lg:text-display-lg")}>
            {title}
          </h2>
          <p className="max-w-[58ch] text-body-lg text-secondary">{lead}</p>
        </div>
        {/* min-w-0: wide content scrolls inside its own box. */}
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <div className="mx-auto grid max-w-page gap-x-16 gap-y-6 px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
          <h1 className="text-headline-lg text-balance text-primary sm:text-display-lg lg:text-display-xl">
            React components with the motion worked out
          </h1>
          <div className="flex flex-col gap-6 lg:pb-2">
            <p className="max-w-[52ch] text-body-lg text-secondary">
              {componentDocs.length} pieces for Tailwind CSS, from buttons to shader backdrops and whole page sections. Add
              them with the shadcn CLI, and the source is yours to change.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/components">Browse components</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/docs">Read the docs</Link>
              </Button>
            </div>
          </div>
        </div>

        <HeroStage />

        <Section
          id="library-title"
          title={`${componentDocs.length} pieces, and each installs on its own`}
          lead="Six families, from buttons and inputs to whole landing pages and deploy screens. Every name opens its demo, props and code."
        >
          <LibraryIndex families={indexFamilies} initial="pricing" />
        </Section>

        <Section
          id="tuner-title"
          title="Tune the effect, then copy the code"
          lead="The shaders are components with props, not video files. They stop drawing when they leave the screen and hold still for anyone who prefers reduced motion."
        >
          <ShaderTuner />
        </Section>

        <Section
          id="own-title"
          title="It lands in your repo as a file"
          lead="There is no orza package to update or work around. You get readable TypeScript, built on Radix UI and Motion, and you change what you like."
        >
          <OwnTheCode />
        </Section>

        <Section
          id="checks-title"
          split
          title="Tested on every change"
          lead="CI runs these on every pull request. The tests are in the repo, so you can check."
        >
          <Checks />
        </Section>

        <div className="pt-20 sm:pt-32">
          <CTA
            title="Start with one component"
            description="Add the @orza registry to components.json once, then install anything by name."
            command="npx shadcn@latest add @orza/silk"
            actions={
              <>
                <Button size="lg" asChild>
                  <Link href="/docs#installation">Set up the registry</Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <a href={site.github}>View on GitHub</a>
                </Button>
              </>
            }
          />
        </div>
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
