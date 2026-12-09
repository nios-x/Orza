import { DeckHeader, DeckSection } from "@/registry/orza/components/blocks/deck-section"

export default function DeckSectionDefault() {
  return (
    <DeckSection>
      <DeckHeader
        eyebrow="02 / Features"
        title="Everything between push and production"
        description="Each Deck block sits in a band like this one, so a page reads as one continuous grid."
      />
    </DeckSection>
  )
}
