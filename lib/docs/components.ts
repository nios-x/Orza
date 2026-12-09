import { current } from "./content/current"
import { deck } from "./content/deck"
import { hull } from "./content/hull"
import { logbook } from "./content/logbook"
import { rigging } from "./content/rigging"
import { signal } from "./content/signal"
import { families } from "./families"
import type { ComponentDoc, FamilySlug } from "./types"

/** Every documented component, in family order. */
export const componentDocs: ComponentDoc[] = [...hull, ...rigging, ...current, ...deck, ...signal, ...logbook]

export function getComponentDoc(slug: string) {
  return componentDocs.find((doc) => doc.slug === slug)
}

export function docsByFamily() {
  return families
    .map((family) => ({
      family,
      docs: componentDocs.filter((doc) => doc.family === family.slug),
    }))
    .filter((group) => group.docs.length > 0)
}

export function familyDocs(slug: FamilySlug) {
  return componentDocs.filter((doc) => doc.family === slug)
}
