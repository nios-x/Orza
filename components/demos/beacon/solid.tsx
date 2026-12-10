import { Beacon } from "@/registry/orza/ui/beacon"

export default function BeaconSolid() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Beacon status="live" solid>
        Building
      </Beacon>
      <Beacon status="success" solid>
        Ready
      </Beacon>
      <Beacon status="warning" solid>
        Degraded
      </Beacon>
      <Beacon status="danger" solid>
        Error
      </Beacon>
      <Beacon status="idle" solid>
        Queued
      </Beacon>
    </div>
  )
}
