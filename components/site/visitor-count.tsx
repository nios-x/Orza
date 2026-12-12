"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/orza-utils"
import { NumberTicker } from "@/registry/orza/ui/number-ticker"

// One request per page load, even when Strict Mode runs the effect twice.
let pending: Promise<number | null> | undefined

function loadCount() {
  pending ??= fetch("/api/visitors", { method: "POST" })
    .then((response) => (response.ok ? response.json() : { count: null }))
    .then((data: { count: number | null }) => data.count)
    .catch(() => null)
  return pending
}

/**
 * How many browsers have opened the site, rolling in on orza's Number Ticker.
 * It shows nothing until the count arrives, or at all if Redis is not set up.
 */
export function VisitorCount({ className }: { className?: string }) {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    let live = true
    void loadCount().then((value) => {
      if (live) setCount(value)
    })
    return () => {
      live = false
    }
  }, [])

  if (count === null) return null

  return (
    <p data-slot="visitor-count" className={cn("font-mono text-mono-md tabular-nums", className)}>
      <NumberTicker value={count} /> {count === 1 ? "visitor" : "visitors"}
    </p>
  )
}
