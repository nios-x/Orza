import { Badge } from "@/registry/orza/ui/badge"

export default function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge>Draft</Badge>
      <Badge variant="flare">New</Badge>
      <Badge variant="outline">v0.1</Badge>
    </div>
  )
}
