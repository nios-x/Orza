import fs from "node:fs"
import path from "node:path"

import { CodeBlock } from "@/components/docs/code-block"
import { CommandBox } from "@/components/site/home/command-box"
import { registryConfig, site } from "@/lib/docs/site"
import { toInstalledImports } from "@/lib/docs/source"

/** A short component, shown whole: the file exactly as the CLI writes it. */
const shown = "progress"

/** What the command needs before the first run, and what it leaves in your project. */
export function Setup() {
  const source = toInstalledImports(fs.readFileSync(path.join(process.cwd(), "registry/orza/ui", `${shown}.tsx`), "utf8")).trimEnd()

  return (
    <div className="grid gap-x-6 gap-y-14 lg:grid-cols-12">
      <div className="flex min-w-0 flex-col gap-14 lg:col-span-5 lg:pr-4">
        <div className="flex flex-col gap-4">
          <h2 id="setup-title" className="text-headline-md text-balance text-primary sm:text-headline-lg">
            Tell shadcn about orza once
          </h2>
          <p className="max-w-[52ch] text-body-lg text-secondary">
            Add the registry to your components.json. After that, any name on this page installs with the same command.
          </p>
          <CodeBlock code={registryConfig} lang="json" title="components.json" className="mt-2" />
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-title-md text-primary">Your agent can do it too</h3>
          <p className="max-w-[52ch] text-body-md text-secondary">
            The MCP server lists, searches and hands over any component, with its props and the design rules.
          </p>
          <CommandBox command={`claude mcp add --transport http orza ${site.url}/mcp`} label="Copy MCP command" />
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
        <CodeBlock code={source} title={`components/ui/${shown}.tsx`} className="[&_.code]:max-h-136" />
        <p className="max-w-[60ch] text-body-md text-secondary">
          Progress, as <code className="font-mono text-mono-md text-primary">add @orza/{shown}</code> writes it. It is TypeScript in your repo,
          with no orza package behind it, so change what you like.
        </p>
      </div>
    </div>
  )
}
