import { WakeTrail } from "@/registry/orza/ui/wake-trail"

export default function WakeTrailDefault() {
  return (
    <WakeTrail className="flex h-60 w-full items-center justify-center rounded-xl bg-surface shadow-hairline">
      <p className="text-body-md text-tertiary">Move your cursor across</p>
    </WakeTrail>
  )
}
