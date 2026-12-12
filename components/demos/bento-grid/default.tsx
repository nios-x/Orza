import { GaugeIcon, GitBranchIcon, GlobeIcon, UndoIcon } from "lucide-react"

import {
  BentoCell,
  BentoCellDescription,
  BentoCellTitle,
  BentoGrid,
} from "@/registry/orza/ui/bento-grid"

export default function BentoGridDefault() {
  return (
    <BentoGrid>
      <BentoCell span={8} tone="metal">
        <GitBranchIcon aria-hidden className="size-6 text-sail-text" strokeWidth={2} />
        <BentoCellTitle>A URL for every branch</BentoCellTitle>
        <BentoCellDescription>Each push gets its own deployment, so reviews happen on the real thing.</BentoCellDescription>
      </BentoCell>
      <BentoCell span={4}>
        <UndoIcon aria-hidden className="size-6 text-sail-text" strokeWidth={2} />
        <BentoCellTitle>Undo in one click</BentoCellTitle>
      </BentoCell>
      <BentoCell span={4}>
        <GlobeIcon aria-hidden className="size-6 text-sail-text" strokeWidth={2} />
        <BentoCellTitle>Served close by</BentoCellTitle>
      </BentoCell>
      <BentoCell span={8}>
        <GaugeIcon aria-hidden className="size-6 text-sail-text" strokeWidth={2} />
        <BentoCellTitle>Builds that start in seconds</BentoCellTitle>
        <BentoCellDescription>Cached installs and incremental builds keep the loop short.</BentoCellDescription>
      </BentoCell>
    </BentoGrid>
  )
}
