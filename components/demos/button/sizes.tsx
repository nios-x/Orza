import { PlusIcon } from "lucide-react"

import { Button } from "@/registry/orza/ui/button"

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon-sm" variant="secondary" aria-label="Add project">
        <PlusIcon strokeWidth={1.5} />
      </Button>
      <Button size="icon" variant="secondary" aria-label="Add project">
        <PlusIcon strokeWidth={1.5} />
      </Button>
      <Button size="icon-lg" variant="secondary" aria-label="Add project">
        <PlusIcon strokeWidth={1.5} />
      </Button>
    </div>
  )
}
