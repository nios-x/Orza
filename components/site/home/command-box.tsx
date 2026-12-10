import { CopyButton } from "@/components/site/copy-button"
import { cn } from "@/lib/orza-utils"

/** One shell command with a copy button, on an opaque surface of its own. Long ones wrap, so they can be read. */
export function CommandBox({
  command,
  label = "Copy install command",
  className,
}: {
  command: string
  label?: string
  className?: string
}) {
  return (
    <div className={cn("flex min-h-10 min-w-0 items-center gap-2 rounded-lg bg-surface-overlay py-1 pr-1 pl-4 shadow-hairline", className)}>
      <code className="min-w-0 flex-1 font-mono text-mono-md [overflow-wrap:anywhere] text-primary">{command}</code>
      <CopyButton value={command} label={label} className="rounded-[10px]" />
    </div>
  )
}
