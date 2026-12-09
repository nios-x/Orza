import { ArrowUpRightIcon, CommandIcon } from "lucide-react"
import Link from "next/link"

import { CopyButton } from "@/components/site/copy-button"
import { cn } from "@/lib/orza-utils"

/** The install line: a ⌘ key, the command, copy, and a link to the CLI docs. */
export function CommandBox({ command, className }: { command: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 rounded-lg bg-surface-overlay py-1.5 pr-1.5 pl-1.5 shadow-hairline", className)}>
      <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-md text-secondary shadow-hairline">
        <CommandIcon className="size-3.5" strokeWidth={1.5} />
      </span>
      <code className="min-w-0 flex-1 truncate font-mono text-mono-md text-secondary">{command}</code>
      <CopyButton value={command} label="Copy install command" />
      <Link
        href="/docs#installation"
        className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md px-2.5 text-label-sm text-secondary shadow-hairline transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
      >
        CLI
        <ArrowUpRightIcon aria-hidden className="size-3.5" strokeWidth={1.5} />
      </Link>
    </div>
  )
}
