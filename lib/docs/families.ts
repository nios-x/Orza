import type { Family, FamilySlug } from "./types"

export const families: Family[] = [
  { slug: "hull", number: "01", name: "Hull", summary: "Primitives" },
  { slug: "rigging", number: "02", name: "Rigging", summary: "Layout and navigation" },
  { slug: "current", number: "03", name: "Current", summary: "Motion and text" },
  { slug: "deck", number: "04", name: "Deck", summary: "Landing-page blocks" },
  { slug: "signal", number: "05", name: "Signal", summary: "Feedback" },
  { slug: "logbook", number: "06", name: "Logbook", summary: "Rwaft-native" },
]

export function getFamily(slug: FamilySlug): Family {
  const family = families.find((item) => item.slug === slug)
  if (!family) throw new Error(`Unknown family: ${slug}`)
  return family
}

/** "01 / HULL" style eyebrow text. */
export function familyEyebrow(slug: FamilySlug) {
  const family = getFamily(slug)
  return `${family.number} / ${family.name}`
}
