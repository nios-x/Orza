import { CheckIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Stage } from "@/components/site/home/stage"
import { site } from "@/lib/docs/site"
import { cn } from "@/lib/orza-utils"
import { RippleText } from "@/registry/orza/ui/ripple-text"

const stack = ["Next.js", "React 19", "Tailwind v4", "Radix UI", "Motion", "TypeScript"]

function Cell({ title, description, children, className }: { title: string; description: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-6 border-border p-6 sm:p-8", className)}>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-title-md font-normal text-primary">{title}</h3>
        <p className="max-w-[60ch] font-mono text-mono-md text-secondary">{description}</p>
      </div>
      {children}
    </div>
  )
}

/** Tiles laid on an isometric plane, like a shelf of parts. */
function StackTiles() {
  return (
    <div aria-hidden className="flex h-64 items-center justify-center overflow-hidden [perspective:1200px]">
      <div className="grid grid-cols-3 gap-5 [transform:rotateX(55deg)_rotateZ(-45deg)] [transform-style:preserve-3d]">
        {stack.map((name, index) => (
          <div
            key={name}
            className={cn(
              "flex size-24 items-center justify-center rounded-2xl bg-surface-overlay text-center font-mono text-eyebrow text-secondary uppercase",
              "shadow-[0_0_0_1px_var(--border),6px_6px_0_-1px_var(--surface-raised),6px_6px_0_0_var(--border),12px_16px_24px_-8px_var(--shadow-deep)]",
              index === 2 && "bg-flare text-on-flare"
            )}
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  )
}

const checks = [
  "Works with the keyboard alone",
  "axe finds no violations, in both themes",
  "A reduced-motion version of every effect",
  "Smooth at 4× CPU throttling",
]

/** Why orza: effects, the stack, agents and accessibility, on the page grid. */
export function WhyOrza() {
  return (
    <section aria-labelledby="why-title" className="border-t border-border px-4 sm:px-6">
      <div className="mx-auto max-w-page border-x border-dashed border-border">
        <div className="flex flex-col items-center gap-5 px-4 py-16 text-center sm:px-12 sm:py-24">
          <p className="font-mono text-eyebrow text-tertiary uppercase">Why orza</p>
          <h2 id="why-title" className="font-display text-headline-lg font-normal text-primary sm:text-display-lg">
            Why orza?
          </h2>
          <p className="max-w-[56ch] font-mono text-mono-md text-secondary">
            Most kits stop at buttons and cards. orza goes on to shader effects, live build logs and whole landing pages,
            in one monochrome system you can read in an afternoon.
          </p>
        </div>

        <div className="grid border-t border-border md:grid-cols-2">
          <Cell
            title="Effects you won't find in a kit"
            description="WebGL shaders written for orza: liquid chrome, water text and light under water. They pause off screen and settle to a still frame with reduced motion."
            className="md:border-r"
          >
            <Stage className="h-64">
              <p className="font-display text-headline-sm font-normal text-primary sm:text-headline-lg">
                <RippleText strength={1.2}>Make waves</RippleText>
              </p>
              <p className="absolute bottom-4 font-mono text-eyebrow text-tertiary uppercase">Move the pointer across</p>
            </Stage>
          </Cell>
          <Cell
            title="Built on the stack you use"
            description="Next.js or Vite, React 19, Tailwind CSS v4 tokens, Radix primitives and Motion springs. The shadcn CLI copies the source into your project."
            className="border-t md:border-t-0"
          >
            <StackTiles />
          </Cell>
          <Cell
            title="Ready for your coding agent"
            description="Every page has Copy prompt. There is an llms.txt, and an MCP server that lists, searches and hands over any component."
            className="border-t md:border-r"
          >
            <pre className="overflow-x-auto rounded-lg bg-surface p-4 font-mono text-mono-md text-secondary shadow-hairline">
              <span className="text-tertiary">$ </span>claude mcp add --transport http orza {site.url}/mcp
            </pre>
          </Cell>
          <Cell
            title="Accessible by default"
            description="Each component ships with the checks below, run in CI on every change."
            className="border-t"
          >
            <ul className="grid gap-2 sm:grid-cols-2">
              {checks.map((check) => (
                <li key={check} className="flex items-start gap-2 rounded-lg bg-surface p-3 text-body-sm text-secondary shadow-hairline">
                  <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={2} />
                  {check}
                </li>
              ))}
            </ul>
          </Cell>
        </div>
      </div>
    </section>
  )
}
