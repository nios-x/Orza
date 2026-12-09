import { DeployStatusBadge } from "@/registry/orza/ui/deploy-status"

export default function DeployStatusBadges() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <DeployStatusBadge state="queued" />
      <DeployStatusBadge state="building" />
      <DeployStatusBadge state="ready" />
      <DeployStatusBadge state="error" />
      <DeployStatusBadge state="canceled" />
    </div>
  )
}
