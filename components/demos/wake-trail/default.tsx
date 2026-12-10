import { WakeTrail } from "@/registry/orza/ui/wake-trail"

export default function WakeTrailDefault() {
  return (
    <WakeTrail className="flex h-60 w-full items-center justify-center rounded-xl bg-surface-overlay shadow-hairline">
      <p className="text-center text-headline-sm text-primary">Move your cursor across</p>
    </WakeTrail>
  )
}
