import Link from "next/link"
import type { ReactNode } from "react"

import { CodeBlock } from "@/components/docs/code-block"
import { InstallCommand } from "@/components/docs/install-command"
import { componentDocs } from "@/lib/docs/components"
import { foundationItems, installTarget, npmDependencies, readRegistryFile, registryClosure } from "@/lib/docs/registry"
import { sourceHref } from "@/lib/docs/site"
import type { ComponentDoc } from "@/lib/docs/types"

const prose = "max-w-[65ch] text-body-md text-secondary"
const inlineCode = "font-mono text-mono-md text-primary"
const textLink = "text-primary underline underline-offset-4 hover:text-flare"

/** The orza components an item builds on, with links to their pages. */
export function builtOn(doc: Pick<ComponentDoc, "registry">) {
  return registryClosure(doc.registry)
    .slice(1)
    .filter((item) => !foundationItems.includes(item.name))
    .map((item) => ({ item, doc: componentDocs.find((entry) => entry.registry === item.name) }))
}

/** "Installs motion and radix-ui, and brings Button and Quicksilver." */
export function DependencySummary({ doc }: { doc: ComponentDoc }) {
  const packages = npmDependencies(doc.registry)
  const parts = builtOn(doc)
  if (packages.length === 0 && parts.length === 0) return null

  const list = (nodes: ReactNode[]) =>
    nodes.map((node, index) => (
      <span key={index}>
        {index > 0 ? (index === nodes.length - 1 ? " and " : ", ") : null}
        {node}
      </span>
    ))

  return (
    <p className="text-body-sm text-tertiary">
      {packages.length > 0 ? (
        <>Installs {list(packages.map((name) => <code key={name} className="font-mono text-mono-md text-secondary">{name}</code>))}</>
      ) : null}
      {packages.length > 0 && parts.length > 0 ? ", and brings " : parts.length > 0 ? "Brings " : null}
      {parts.length > 0
        ? list(
            parts.map(({ item, doc: part }) =>
              part ? (
                <Link key={item.name} href={`/components/${part.slug}`} className="text-secondary underline underline-offset-4 hover:text-primary">
                  {part.name}
                </Link>
              ) : (
                <span key={item.name}>{item.title ?? item.name}</span>
              )
            )
          )
        : null}
      .
    </p>
  )
}

function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-3">
      <h3 className="flex items-baseline gap-3 text-title-md text-primary">
        <span aria-hidden className="font-mono text-mono-md text-tertiary tabular-nums">
          {String(number).padStart(2, "0")}
        </span>
        {title}
      </h3>
      {children}
    </li>
  )
}

/**
 * Installing without the CLI: the packages, the tokens and helpers, the
 * components it builds on, then its own files, with imports as the CLI would
 * write them.
 */
export async function ManualInstall({ doc }: { doc: ComponentDoc }) {
  const [item, ...needs] = registryClosure(doc.registry)
  const packages = npmDependencies(doc.registry)
  const helpers = needs.filter((need) => need.name !== "theme" && foundationItems.includes(need.name)).flatMap((need) => need.files ?? [])
  const parts = builtOn(doc)

  const steps: { title: string; body: ReactNode }[] = []
  if (packages.length > 0) {
    steps.push({ title: "Install the packages", body: <InstallCommand command={`npm install ${packages.join(" ")}`} /> })
  }
  steps.push({
    title: "Add orza's tokens",
    body: (
      <p className={prose}>
        Copy the token blocks of orza&apos;s{" "}
        <a href={sourceHref("app/globals.css")} className={textLink}>
          globals.css
        </a>{" "}
        into your global CSS: <code className={inlineCode}>@theme inline</code>, <code className={inlineCode}>:root</code>,{" "}
        <code className={inlineCode}>.dark</code> and the <code className={inlineCode}>orza-*</code> keyframes, everything above the
        first &quot;Site-only&quot; comment.{" "}
        <Link href="/docs#theming" className={textLink}>
          Theming
        </Link>{" "}
        explains what each one does.
      </p>
    ),
  })
  if (helpers.length > 0) {
    steps.push({
      title: "Add the helpers",
      body: (
        <div className="flex flex-col gap-4">
          {helpers.map((file) => (
            <CodeBlock key={file.path} code={readRegistryFile(file)} title={installTarget(file)} />
          ))}
        </div>
      ),
    })
  }
  if (parts.length > 0) {
    steps.push({
      title: "Add what it builds on",
      body: (
        <p className={prose}>
          Install these first, the same way:{" "}
          {parts.map(({ item: part, doc: partDoc }, index) => (
            <span key={part.name}>
              {index > 0 ? ", " : null}
              {partDoc ? (
                <Link href={`/components/${partDoc.slug}`} className={textLink}>
                  {partDoc.name}
                </Link>
              ) : (
                part.title ?? part.name
              )}
            </span>
          ))}
          .
        </p>
      ),
    })
  }
  steps.push({
    title: "Copy the source",
    body: (
      <div className="flex flex-col gap-4">
        {(item?.files ?? []).map((file) => (
          <CodeBlock key={file.path} code={readRegistryFile(file)} title={installTarget(file)} />
        ))}
      </div>
    ),
  })
  steps.push({
    title: "Check the import paths",
    body: (
      <p className={prose}>
        The files import from <code className={inlineCode}>@/components</code> and <code className={inlineCode}>@/lib</code>, the
        aliases <code className={inlineCode}>shadcn init</code> sets up. Change them if your project&apos;s differ.
      </p>
    ),
  })

  return (
    <ol className="flex flex-col gap-8">
      {steps.map((step, index) => (
        <Step key={step.title} number={index + 1} title={step.title}>
          {step.body}
        </Step>
      ))}
    </ol>
  )
}
