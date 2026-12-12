import { Archivo } from "next/font/google"

import { JsonLd } from "@/components/site/json-ld"
import { Crew } from "@/components/site/home/crew"
import { HomeFooter } from "@/components/site/home/home-footer"
import { HomeHeader } from "@/components/site/home/home-header"
import { SailHero } from "@/components/site/home/sail-hero"
import { SailState, type HomeEntry } from "@/components/site/home/sail-state"
import { Setup } from "@/components/site/home/setup"
import { Workbench } from "@/components/site/home/workbench"
import { componentDocs } from "@/lib/docs/components"
import { getFamily } from "@/lib/docs/families"
import { cn } from "@/lib/orza-utils"
import { librarySchema, pageMetadata, siteDescription, siteTitle, websiteSchema } from "@/lib/seo"
import { Toaster } from "@/registry/orza/ui/toast"

export const metadata = pageMetadata({ title: siteTitle, description: siteDescription, path: "/", absoluteTitle: true })

// Sail lettering: wide and heavy, for this page only. The docs stay in Geist.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" })

/** What the page sends to the browser: names only, not the docs. */
const entries: HomeEntry[] = componentDocs.map((doc) => ({
  slug: doc.slug,
  name: doc.name,
  registry: doc.registry,
  family: getFamily(doc.family).name,
}))

export default function Home() {
  return (
    <div className={cn("home bg-background text-primary", archivo.variable)}>
      <JsonLd data={[websiteSchema, librarySchema]} />
      <SailState entries={entries} initial="sail">
        <main>
          <SailHero
            header={<HomeHeader />}
            title="React components with the motion worked out"
            lead={`${entries.length} pieces for Tailwind CSS, from buttons to shader backdrops. One command puts the source in your repo.`}
          />
          <Workbench />
          <Crew entries={entries} />
          <Setup />
        </main>
      </SailState>
      <HomeFooter />
      <Toaster />
    </div>
  )
}
