import { Beacon } from "@/registry/orza/ui/beacon"

export default function BeaconInline() {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-surface px-4 py-3 shadow-hairline">
      <Beacon status="live" label="Live" />
      <span className="text-body-sm text-primary">orza-docs</span>
      <span className="font-mono text-mono-md text-tertiary tabular-nums">00:41</span>
    </div>
  )
}
