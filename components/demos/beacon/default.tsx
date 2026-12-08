import { Beacon } from "@/registry/orza/ui/beacon"

export default function BeaconDefault() {
  return (
    <ul className="flex flex-col gap-3">
      <li>
        <Beacon status="live">Building</Beacon>
      </li>
      <li>
        <Beacon status="success">Ready</Beacon>
      </li>
      <li>
        <Beacon status="warning">Degraded</Beacon>
      </li>
      <li>
        <Beacon status="danger">Error</Beacon>
      </li>
      <li>
        <Beacon status="idle">Queued</Beacon>
      </li>
    </ul>
  )
}
