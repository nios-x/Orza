import { LayoutGridIcon, ListIcon, MonitorIcon, MoonIcon, SunIcon } from "lucide-react"

import { Segmented, SegmentedItem } from "@/registry/orza/ui/segmented"

export default function SegmentedIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Segmented defaultValue="system" aria-label="Theme">
        <SegmentedItem value="light">
          <SunIcon aria-hidden strokeWidth={1.5} />
          Light
        </SegmentedItem>
        <SegmentedItem value="dark">
          <MoonIcon aria-hidden strokeWidth={1.5} />
          Dark
        </SegmentedItem>
        <SegmentedItem value="system">
          <MonitorIcon aria-hidden strokeWidth={1.5} />
          System
        </SegmentedItem>
      </Segmented>
      <Segmented defaultValue="grid" size="sm" aria-label="View">
        <SegmentedItem value="list" aria-label="List">
          <ListIcon aria-hidden strokeWidth={1.5} />
        </SegmentedItem>
        <SegmentedItem value="grid" aria-label="Grid">
          <LayoutGridIcon aria-hidden strokeWidth={1.5} />
        </SegmentedItem>
      </Segmented>
    </div>
  )
}
