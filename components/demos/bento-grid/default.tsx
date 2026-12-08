import { GaugeIcon, GitBranchIcon, GlobeIcon, UndoIcon } from "lucide-react"

import {
  BentoCell,
  BentoCellDescription,
  BentoCellEyebrow,
  BentoCellTitle,
  BentoGrid,
} from "@/registry/orza/ui/bento-grid"

export default function BentoGridDefault() {
  return (
    <BentoGrid>
      <BentoCell span={8}>
        <GitBranchIcon aria-hidden className="size-5 text-secondary" strokeWidth={1.5} />
        <BentoCellEyebrow>01 / Preview</BentoCellEyebrow>
        <BentoCellTitle>A URL for every branch</BentoCellTitle>
        <BentoCellDescription>Each push gets its own deployment, so reviews happen on the real thing.</BentoCellDescription>
      </BentoCell>
      <BentoCell span={4}>
        <UndoIcon aria-hidden className="size-5 text-secondary" strokeWidth={1.5} />
        <BentoCellEyebrow>02 / Rollback</BentoCellEyebrow>
        <BentoCellTitle>Undo in one click</BentoCellTitle>
      </BentoCell>
      <BentoCell span={4}>
        <GlobeIcon aria-hidden className="size-5 text-secondary" strokeWidth={1.5} />
        <BentoCellEyebrow>03 / Edge</BentoCellEyebrow>
        <BentoCellTitle>Served close by</BentoCellTitle>
      </BentoCell>
      <BentoCell span={8}>
        <GaugeIcon aria-hidden className="size-5 text-secondary" strokeWidth={1.5} />
        <BentoCellEyebrow>04 / Speed</BentoCellEyebrow>
        <BentoCellTitle>Builds that start in seconds</BentoCellTitle>
        <BentoCellDescription>Cached installs and incremental builds keep the loop short.</BentoCellDescription>
      </BentoCell>
    </BentoGrid>
  )
}
