import { useEffect, useState } from "react"

/** Copies text, and says so for 1.5s (DESIGN.md, Code block). */
export function useCopy() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      // No clipboard access: the command is on the page to select by hand.
    }
  }

  return [copied, copy] as const
}
