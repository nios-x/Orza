import { DeckHeader, DeckSection } from "@/registry/orza/components/blocks/deck-section"

export default function DeckSectionDefault() {
  return (
    <DeckSection>
      <DeckHeader
        title="Everything between push and production"
        description="Each Deck block sits in a band like this one, so every section on a page shares one pair of edges."
      />
    </DeckSection>
  )
}
