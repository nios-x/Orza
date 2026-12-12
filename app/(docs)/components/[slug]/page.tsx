import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"

import { CodeBlock } from "@/components/docs/code-block"
import { ComponentPreview } from "@/components/docs/component-preview"
import { CopyPromptButton } from "@/components/docs/copy-prompt-button"
import { InstallCommand } from "@/components/docs/install-command"
import { InstallTabs } from "@/components/docs/install-tabs"
import { DependencySummary, ManualInstall } from "@/components/docs/manual-install"
import { PropsTable } from "@/components/docs/props-table"
import { componentDocs, getComponentDoc } from "@/lib/docs/components"
import { familyEyebrow } from "@/lib/docs/families"
import { buildPrompt, importLine, installCommand, itemDirs } from "@/lib/docs/prompt"
import { site, sourceHref } from "@/lib/docs/site"
import { breadcrumbSchema, componentDescription, componentSchema, componentTitle, pageMetadata } from "@/lib/seo"
import { JsonLd } from "@/components/site/json-ld"
import { Badge } from "@/registry/orza/ui/badge"
import { Kbd } from "@/registry/orza/ui/kbd"

export function generateStaticParams() {
  return componentDocs.map((doc) => ({ slug: doc.slug }))
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const doc = getComponentDoc(slug)
  if (!doc) return {}
  return pageMetadata({ title: componentTitle(doc), description: componentDescription(doc), path: `/components/${doc.slug}` })
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} className="flex flex-col gap-5">
      <h2 id={`${id}-title`} className="scroll-mt-20 text-headline-sm text-primary">
        {title}
      </h2>
      {children}
    </section>
  )
}

const linkClass =
  "inline-flex items-center gap-1 rounded-sm text-label-md text-secondary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params
  const doc = getComponentDoc(slug)
  if (!doc) notFound()

  const index = componentDocs.indexOf(doc)
  const previous = componentDocs[index - 1]
  const next = componentDocs[index + 1]
  const [first, ...examples] = doc.demos

  return (
    <article className="flex max-w-3xl flex-col gap-14">
      <JsonLd
        data={[
          breadcrumbSchema([
            doc.kind === "block" ? ["Blocks", "/blocks"] : ["Components", "/components"],
            [doc.name, `/components/${doc.slug}`],
          ]),
          componentSchema(doc, `${itemDirs(doc).source}/${doc.files[0]}`),
        ]}
      />
      <header className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <p className="text-label-md text-sail-text">{familyEyebrow(doc.family)}</p>
          {doc.signature ? <Badge variant="flare">Signature</Badge> : null}
        </div>
        <h1 className="text-headline-lg text-primary">{doc.name}</h1>
        <p className="max-w-[65ch] text-body-lg text-secondary">{doc.description}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <CopyPromptButton prompt={buildPrompt(doc)} name={doc.name} />
          <a href={sourceHref(`${itemDirs(doc).source}/${doc.files[0]}`)} className={linkClass}>
            Source
            <ArrowUpRightIcon aria-hidden className="size-4" strokeWidth={1.5} />
          </a>
          {doc.primitive ? (
            <a href={doc.primitive.href} className={linkClass}>
              {doc.primitive.name}
              <ArrowUpRightIcon aria-hidden className="size-4" strokeWidth={1.5} />
            </a>
          ) : null}
          <p className="text-body-sm text-tertiary">
            By <a href={`https://github.com/${doc.author}`} className="text-secondary underline underline-offset-4 hover:text-primary">{doc.author}</a>
          </p>
        </div>
      </header>

      <ComponentPreview doc={doc} demo={first} />

      <Section id="installation" title="Installation">
        <InstallTabs
          name={doc.name}
          cli={
            <div className="flex flex-col gap-3">
              <InstallCommand command={installCommand(doc)} />
              <p className="text-body-sm text-tertiary">
                Needs the <code className="font-mono text-mono-md text-secondary">@orza</code> registry in{" "}
                <code className="font-mono text-mono-md text-secondary">components.json</code>.{" "}
                <Link href="/docs#installation" className="text-secondary underline underline-offset-4 hover:text-primary">
                  Set it up
                </Link>{" "}
                or install from the URL:{" "}
                <code className="font-mono text-mono-md break-all text-secondary">{`npx shadcn@latest add ${site.url}/r/${doc.registry}.json`}</code>
              </p>
              <DependencySummary doc={doc} />
            </div>
          }
          manual={<ManualInstall doc={doc} />}
        />
      </Section>

      <Section id="usage" title="Usage">
        <CodeBlock code={`${importLine(doc)}\n\n${doc.usage}`} />
      </Section>

      {examples.length > 0 ? (
        <Section id="examples" title="Examples">
          {examples.map((demo) => (
            <div key={demo.slug} className="flex flex-col gap-3">
              <h3 className="text-title-md text-primary">{demo.title}</h3>
              {demo.description ? <p className="text-body-md text-secondary">{demo.description}</p> : null}
              <ComponentPreview doc={doc} demo={demo} />
            </div>
          ))}
        </Section>
      ) : null}

      <Section id="props" title="Props">
        {doc.props.map((group) => (
          <PropsTable key={group.component} {...group} />
        ))}
      </Section>

      {doc.keyboard ? (
        <Section id="keyboard" title="Keyboard">
          <dl className="grid gap-px overflow-hidden rounded-lg bg-border shadow-hairline sm:grid-cols-[12rem_1fr]">
            {doc.keyboard.map((row) => (
              <div key={row.keys} className="contents">
                <dt className="bg-background px-4 py-3">
                  <Kbd>{row.keys}</Kbd>
                </dt>
                <dd className="bg-background px-4 py-3 text-body-sm text-secondary">{row.action}</dd>
              </div>
            ))}
          </dl>
        </Section>
      ) : null}

      <nav aria-label="Component pages" className="flex justify-between gap-4 border-t border-border pt-6">
        {previous ? (
          <Link href={`/components/${previous.slug}`} className={linkClass}>
            <ArrowLeftIcon aria-hidden className="size-4" strokeWidth={1.5} />
            {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/components/${next.slug}`} className={linkClass}>
            {next.name}
            <ArrowRightIcon aria-hidden className="size-4" strokeWidth={1.5} />
          </Link>
        ) : null}
      </nav>
    </article>
  )
}
