import { ArrowUpRightIcon, GitBranchIcon, RocketIcon } from "lucide-react"

import { Button } from "@/registry/orza/ui/button"

export default function ButtonIcons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <RocketIcon strokeWidth={1.5} />
        Deploy
      </Button>
      <Button variant="secondary">
        <GitBranchIcon strokeWidth={1.5} />
        Branches
      </Button>
      <Button variant="ghost">
        Open docs
        <ArrowUpRightIcon strokeWidth={1.5} />
      </Button>
    </div>
  )
}
