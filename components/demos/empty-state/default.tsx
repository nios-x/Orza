import { RocketIcon } from "lucide-react"

import { Button } from "@/registry/orza/ui/button"
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@/registry/orza/ui/empty-state"

export default function EmptyStateDefault() {
  return (
    <EmptyState className="max-w-md">
      <EmptyStateIcon>
        <RocketIcon strokeWidth={1.5} />
      </EmptyStateIcon>
      <EmptyStateTitle>No deployments yet</EmptyStateTitle>
      <EmptyStateDescription>Push to main or run rwaft deploy to create the first one.</EmptyStateDescription>
      <EmptyStateActions>
        <Button size="sm">Deploy</Button>
        <Button size="sm" variant="ghost">
          Read the docs
        </Button>
      </EmptyStateActions>
    </EmptyState>
  )
}
