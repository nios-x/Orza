"use client"

import { useCopy } from "@/components/site/home/use-copy"
import { cn } from "@/lib/orza-utils"

/** A copy button that is just the word. `label` says what it copies. */
export function CopyText({ value, label, className }: { value: string; label: string; className?: string }) {
  const [copied, copy] = useCopy()

  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : label}
      onClick={() => copy(value)}
      className={cn(
        "min-h-11 min-w-14 shrink-0 cursor-pointer rounded-sm text-right text-[15px] font-semibold decoration-2 underline-offset-6 hover:underline",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        className
      )}
    >
      {copied ? "Copied" : "Copy"}
      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  )
}
