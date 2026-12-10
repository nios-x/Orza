import fs from "node:fs"
import path from "node:path"

import { ArrowUpRightIcon } from "lucide-react"
import type { ReactNode } from "react"

import { CodeBlock } from "@/components/docs/code-block"
import { CopyPromptButton } from "@/components/docs/copy-prompt-button"
import { CommandBox } from "@/components/site/home/command-box"
import { getComponentDoc } from "@/lib/docs/components"
import { buildPrompt } from "@/lib/docs/prompt"
import { site, sourceHref } from "@/lib/docs/site"
import { toInstalledImports } from "@/lib/docs/source"

/** A short component, shown whole: the file exactly as the CLI writes it. */
const shown = "progress"

const checks = [
  { name: "Keyboard", detail: "Every control works without a pointer.", file: "tests/hull.spec.ts" },
  { name: "Accessibility", detail: "axe finds no WCAG 2.2 AA violations, in either theme.", file: "tests/a11y.spec.ts" },
  { name: "Reduced motion", detail: "Every effect has a still version.", file: "tests/current.spec.ts" },
  { name: "Frame time", detail: "Effects average under 20 ms a frame at 4× CPU throttling.", file: "tests/perf.spec.ts" },
  { name: "Installs", detail: "Each item builds in a fresh Next.js and a fresh Vite app.", file: "scripts/smoke-test.mjs" },
]

function Way({ title, children, action }: { title: string; children: ReactNode; action: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-t border-border py-6">
      <h3 className="text-title-md text-primary">{title}</h3>
      <p className="max-w-[48ch] text-body-md text-secondary">{children}</p>
      {action}
    </div>
  )
}

/** Three ways a component gets into a project, beside the file that lands there. */
export function OwnTheCode() {
  const source = toInstalledImports(fs.readFileSync(path.join(process.cwd(), "registry/orza/ui", `${shown}.tsx`), "utf8")).trimEnd()
  const pricing = getComponentDoc("pricing")

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="border-b border-border">
        <Way
          title="From the terminal"
          action={<CommandBox command={`npx shadcn@latest add @orza/${shown}`} label="Copy install command for Progress" />}
        >
          The shadcn CLI writes the file into your project, with its tokens and dependencies.
        </Way>
        <Way
          title="From your agent"
          action={<CommandBox command={`claude mcp add --transport http orza ${site.url}/mcp`} label="Copy MCP command" />}
        >
          An MCP server lists, searches and hands over any component. There is an llms.txt too.
        </Way>
        {pricing ? (
          <Way
            title="From a prompt"
            action={<CopyPromptButton prompt={buildPrompt(pricing)} name={pricing.name} size="md" className="self-start" />}
          >
            Every page has one: what to install, the props and the design rules. This one adds the Pricing block.
          </Way>
        ) : null}
      </div>
      <CodeBlock code={source} title={`components/ui/${shown}.tsx`} className="min-w-0 self-start [&_.code]:max-h-136" />
    </div>
  )
}

/** What CI runs on every change, each linked to the test that does it. */
export function Checks() {
  return (
    <ul className="border-b border-border">
      {checks.map((check) => (
        <li key={check.name} className="grid gap-x-8 gap-y-1 border-t border-border py-4 sm:grid-cols-[11rem_minmax(0,1fr)_auto] sm:items-baseline">
          <span className="text-title-md text-primary">{check.name}</span>
          <span className="text-body-md text-secondary">{check.detail}</span>
          <a
            href={sourceHref(check.file)}
            className="inline-flex items-center gap-1.5 justify-self-start rounded-sm font-mono text-mono-md text-tertiary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
          >
            {check.file}
            <ArrowUpRightIcon aria-hidden className="size-3.5" strokeWidth={1.5} />
          </a>
        </li>
      ))}
    </ul>
  )
}
