"use client"

import { CheckIcon, CopyIcon } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"

import { Button, buttonVariants } from "@/registry/orza/ui/button"
import { SonarButton } from "@/registry/orza/ui/sonar-button"
import { DeckSection } from "@/registry/orza/components/blocks/deck-section"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

/** The install command with a copy button that shows a check for 1.5s. */
function InstallLine({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <div className="flex w-full max-w-lg items-center gap-2 relative rounded-lg bg-surface-overlay py-2.5 pr-2.5 pl-4.5">
      <Quicksilver ring={2} heat={0.3} />
      <span aria-hidden className="font-mono text-mono-md text-sail">
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto text-left font-mono text-mono-md whitespace-nowrap text-primary">
        {command}
      </code>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={copied ? "Copied" : "Copy install command"}
        onClick={() => {
          void navigator.clipboard?.writeText(command)
          setCopied(true)
        }}
      >
        {copied ? <CheckIcon aria-hidden strokeWidth={1.5} /> : <CopyIcon aria-hidden strokeWidth={1.5} />}
      </Button>
    </div>
  )
}

/**
 * The closing call to action on an ink band: a headline, the install command in
 * an edge of liquid metal, and the page's main action. By default that is a
 * Flare Sonar Button with a ghost link beside it; pass `actions` to use your own
 * (keep one Flare action).
 */
export function CTA({
  eyebrow,
  title = "Ship it calmly",
  description = "Add one component or a whole landing page. It lands in your repo as code you own.",
  command = "npx shadcn@latest add @orza/button",
  actions = (
    <>
      <SonarButton variant="flare" size="lg">
        Start building
      </SonarButton>
      {/* A styled link, not asChild: the shadcn CLI rewrites asChild in Base UI projects. */}
      <a href="#" className={buttonVariants({ variant: "ghost", size: "lg" })}>
        Read the docs
      </a>
    </>
  ),
}: {
  eyebrow?: ReactNode
  title?: ReactNode
  description?: ReactNode
  command?: string
  /** The buttons under the install line. */
  actions?: ReactNode
}) {
  return (
    <div className="dark bg-background text-primary">
    <DeckSection className="flex flex-col items-center gap-6 text-center">
      {eyebrow ? <p className="text-label-md text-sail-text">{eyebrow}</p> : null}
      <h2 className="max-w-3xl font-display text-headline-lg text-primary sm:text-display-lg">{title}</h2>
      <p className="max-w-[60ch] text-body-lg text-secondary">{description}</p>
      <InstallLine command={command} />
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">{actions}</div>
    </DeckSection>
    </div>
  )
}
