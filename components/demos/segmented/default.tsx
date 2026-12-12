import { Segmented, SegmentedItem } from "@/registry/orza/ui/segmented"

export default function SegmentedDefault() {
  return (
    <Segmented defaultValue="7d" aria-label="Time range">
      <SegmentedItem value="24h">24 hours</SegmentedItem>
      <SegmentedItem value="7d">7 days</SegmentedItem>
      <SegmentedItem value="30d">30 days</SegmentedItem>
      <SegmentedItem value="90d">90 days</SegmentedItem>
    </Segmented>
  )
}
