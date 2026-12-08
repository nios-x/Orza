import { CopyButton } from "@/components/site/copy-button"
import { highlight, type CodeLang } from "@/lib/docs/source"
import { cn } from "@/lib/orza-utils"

/** Surface code block, mono-md, with a copy button in the top-right corner. */
export async function CodeBlock({
  code,
  lang = "tsx",
  title,
  className,
}: {
  code: string
  lang?: CodeLang
  title?: string
  className?: string
}) {
  const html = await highlight(code, lang)

  return (
    <div data-slot="code-block" className={cn("relative rounded-lg bg-surface shadow-hairline", className)}>
      {title ? (
        <div className="flex h-11 items-center justify-between border-b border-border pr-2 pl-4">
          <span className="font-mono text-eyebrow text-tertiary uppercase">{title}</span>
          <CopyButton value={code} label={`Copy ${title}`} />
        </div>
      ) : (
        <CopyButton value={code} label="Copy code" className="absolute top-2 right-2 z-10 bg-surface" />
      )}
      <div
        className="code max-h-120 overflow-auto font-mono text-mono-md"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
