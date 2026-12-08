import { Badge } from "@/registry/orza/ui/badge"

export default function BadgeStatus() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="info" dot>
        Queued
      </Badge>
      <Badge variant="success" dot>
        Ready
      </Badge>
      <Badge variant="warning" dot>
        Building
      </Badge>
      <Badge variant="danger" dot>
        Failed
      </Badge>
    </div>
  )
}
