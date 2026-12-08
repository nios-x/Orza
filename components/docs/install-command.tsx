import { CopyButton } from "@/components/site/copy-button"
import { cn } from "@/lib/orza-utils"

/** One-line shell command with a copy button. */
export function InstallCommand({ command, className }: { command: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 rounded-lg bg-surface py-2 pr-2 pl-4 shadow-hairline", className)}>
      <span aria-hidden className="font-mono text-mono-md text-tertiary">
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto font-mono text-mono-md whitespace-nowrap text-primary">
        {command}
      </code>
      <CopyButton value={command} label="Copy install command" />
    </div>
  )
}
