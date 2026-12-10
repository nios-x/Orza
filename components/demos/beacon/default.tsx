import { Beacon } from "@/registry/orza/ui/beacon"

export default function BeaconDefault() {
  return (
    <ul className="grid grid-cols-2 gap-x-12 gap-y-5">
      <li>
        <Beacon status="live" size="lg">
          Building
        </Beacon>
      </li>
      <li>
        <Beacon status="success" size="lg">
          Ready
        </Beacon>
      </li>
      <li>
        <Beacon status="warning" size="lg">
          Degraded
        </Beacon>
      </li>
      <li>
        <Beacon status="danger" size="lg">
          Error
        </Beacon>
      </li>
      <li>
        <Beacon status="info" size="lg">
          Scheduled
        </Beacon>
      </li>
      <li>
        <Beacon status="idle" size="lg">
          Queued
        </Beacon>
      </li>
    </ul>
  )
}
