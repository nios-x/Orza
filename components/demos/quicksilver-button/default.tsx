import { ArrowRightIcon, SparklesIcon } from "lucide-react"

import { QuicksilverButton } from "@/registry/orza/ui/quicksilver-button"

export default function QuicksilverButtonDefault() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <QuicksilverButton size="lg" icon={<SparklesIcon aria-hidden strokeWidth={1.5} />}>
        Start building
      </QuicksilverButton>
      <QuicksilverButton size="lg" tone="paper">
        Browse blocks
        <ArrowRightIcon aria-hidden strokeWidth={1.5} />
      </QuicksilverButton>
    </div>
  )
}
