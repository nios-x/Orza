import { CopyText } from "@/components/site/home/copy-text"
import { registryConfig, site } from "@/lib/docs/site"

function Snippet({ title, code, copyLabel }: { title: string; code: string; copyLabel: string }) {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-border-strong">
        <h3 className="text-[15px] font-semibold">{title}</h3>
        <CopyText value={code} label={copyLabel} />
      </div>
      <pre
        tabIndex={0}
        aria-label={title}
        className="overflow-x-auto pt-5 font-mono text-[clamp(13px,1.1vw,16px)] leading-[1.7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
      >
        {code}
      </pre>
    </div>
  )
}

/** The one step the command needs first, and the way in for agents. */
export function Setup() {
  return (
    <section
      id="setup"
      aria-labelledby="setup-title"
      className="dark grid gap-x-16 gap-y-12 bg-background px-(--gutter) pt-[clamp(64px,7.5vw,108px)] pb-16 text-primary lg:grid-cols-2"
    >
      <div className="flex flex-col gap-5.5">
        <h2 id="setup-title" className="max-w-[11em] font-sail text-[clamp(38px,4.9vw,70px)] leading-none font-bold tracking-[-0.04em] text-balance">
          Tell shadcn about orza once
        </h2>
        <p className="max-w-[44ch] text-[18px] leading-7 text-pretty text-secondary">
          Add the registry to your components.json. After that, any name on this page installs with the same command.
        </p>
      </div>
      <div className="flex min-w-0 flex-col gap-9">
        <Snippet title="components.json" code={registryConfig} copyLabel="Copy components.json" />
        <Snippet
          title="Or let your agent do it"
          code={`claude mcp add --transport http orza ${site.url}/mcp`}
          copyLabel="Copy MCP command"
        />
      </div>
    </section>
  )
}
