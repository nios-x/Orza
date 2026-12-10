import { Quicksilver } from "@/registry/orza/ui/quicksilver"

export default function QuicksilverDefault() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <div className="dark relative flex h-44 w-72 flex-col justify-between rounded-xl bg-surface-overlay p-5">
        <p className="text-title-md text-primary">Production</p>
        <p className="text-body-sm text-secondary">Move the pointer along the edge.</p>
        <Quicksilver ring={2} />
      </div>
      <div aria-hidden className="relative size-44 rounded-full">
        <Quicksilver heat={0.5} size={90} />
      </div>
    </div>
  )
}
