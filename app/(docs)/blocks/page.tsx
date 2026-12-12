import Link from "next/link"

import { InstallCommand } from "@/components/docs/install-command"
import { PreviewTile } from "@/components/docs/preview-tile"
import { JsonLd } from "@/components/site/json-ld"
import { familyDocs } from "@/lib/docs/components"
import { breadcrumbSchema, itemListSchema, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Landing page blocks for React and Tailwind CSS",
  description:
    "Free landing page sections for React and Tailwind CSS: hero, features, pricing, testimonials, call to action and footer. Install each one with the shadcn CLI.",
  path: "/blocks",
})

const textLink = "text-primary underline underline-offset-4 hover:text-flare"

/** The Deck family on its own page: whole sections, each one a single install. */
export default function BlocksPage() {
  const docs = familyDocs("deck")

  return (
    <div className="flex flex-col gap-14">
      <JsonLd data={[breadcrumbSchema([["Blocks", "/blocks"]]), itemListSchema("orza blocks", docs)]} />
      <header className="flex max-w-2xl flex-col gap-4">
        <h1 className="text-headline-lg text-primary">Landing page blocks</h1>
        <p className="text-body-lg text-secondary">
          {docs.length} landing-page sections, built only from orza{" "}
          <Link href="/components" className={textLink}>
            components
          </Link>
          . A block installs into <code className="font-mono text-mono-md text-primary">components/blocks</code> and
          brings every component it uses with it.
        </p>
        <InstallCommand command="npx shadcn@latest add @orza/pricing" />
      </header>

      <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
        {docs.map((doc) => (
          <PreviewTile key={doc.slug} doc={doc} />
        ))}
      </div>
    </div>
  )
}
