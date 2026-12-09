import { QuicksilverButton } from "@/registry/orza/ui/quicksilver-button"

export default function QuicksilverButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <QuicksilverButton size="sm">Small</QuicksilverButton>
      <QuicksilverButton>Medium</QuicksilverButton>
      <QuicksilverButton size="lg">Large</QuicksilverButton>
      <QuicksilverButton disabled>Disabled</QuicksilverButton>
    </div>
  )
}
