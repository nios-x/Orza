import { PreviewTile } from "@/components/docs/preview-tile"
import { JsonLd } from "@/components/site/json-ld"
import { componentDocs, docsByFamily } from "@/lib/docs/components"
import { breadcrumbSchema, itemListSchema, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Animated React components for Tailwind CSS",
  description: `${componentDocs.length} free React components for Tailwind CSS and shadcn/ui, from buttons and dialogs to WebGL shaders, each with a live preview and a one-line install.`,
  path: "/components",
})

export default function ComponentsPage() {
  return (
    <div className="flex flex-col gap-14">
      <JsonLd data={[breadcrumbSchema([["Components", "/components"]]), itemListSchema("orza components", componentDocs)]} />
      <header className="flex max-w-2xl flex-col gap-4">
        <h1 className="text-headline-lg text-primary">React components</h1>
        <p className="text-body-lg text-secondary">
          {componentDocs.length} components so far, in six families. Each one installs with a single command, and Copy
          prompt hands it to your coding agent.
        </p>
      </header>

      {docsByFamily().map(({ family, docs }) => (
        <section key={family.slug} aria-labelledby={`family-${family.slug}`} className="flex flex-col gap-6">
          <div className="flex items-baseline gap-3 border-b border-border pb-3">
            <h2 id={`family-${family.slug}`} className="text-headline-sm text-primary">
              {family.name}
            </h2>
            <p className="text-body-md text-secondary">{family.summary}</p>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {docs.map((doc) => (
              <PreviewTile key={doc.slug} doc={doc} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
