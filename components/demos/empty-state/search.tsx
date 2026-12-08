import { SearchXIcon } from "lucide-react"

import { Button } from "@/registry/orza/ui/button"
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@/registry/orza/ui/empty-state"

export default function EmptyStateSearch() {
  return (
    <EmptyState variant="plain" className="max-w-md">
      <EmptyStateIcon>
        <SearchXIcon strokeWidth={1.5} />
      </EmptyStateIcon>
      <EmptyStateTitle>No logs match “timeout”</EmptyStateTitle>
      <EmptyStateDescription>Widen the time range or clear the filter.</EmptyStateDescription>
      <EmptyStateActions>
        <Button size="sm" variant="secondary">
          Clear filter
        </Button>
      </EmptyStateActions>
    </EmptyState>
  )
}
