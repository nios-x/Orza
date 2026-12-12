"use client"

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"

/** A component as the homepage needs it: names only, not the docs. */
export type HomeEntry = { slug: string; name: string; registry: string; family: string }

type SailState = {
  entries: HomeEntry[]
  /** The component printed on the sail. */
  entry: HomeEntry
  /** Prints a component, by slug. */
  print: (slug: string) => void
  /** Knots. */
  wind: number
  setWind: (wind: number) => void
}

const SailContext = createContext<SailState | null>(null)

export function useSail() {
  const state = useContext(SailContext)
  if (!state) throw new Error("useSail must be used inside <SailState>")
  return state
}

/** What the homepage's parts share: the name on the sail, and the wind in it. */
export function SailState({ entries, initial, children }: { entries: HomeEntry[]; initial: string; children: ReactNode }) {
  const [slug, setSlug] = useState(initial)
  const [wind, setWind] = useState(14)
  const print = useCallback((next: string) => setSlug(next), [])
  const entry = entries.find((item) => item.slug === slug) ?? entries[0]
  const state = useMemo(() => ({ entries, entry, print, wind, setWind }), [entries, entry, print, wind])
  return <SailContext value={state}>{children}</SailContext>
}
