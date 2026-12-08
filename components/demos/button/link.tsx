import { ArrowUpRightIcon } from "lucide-react"

import { Button } from "@/registry/orza/ui/button"

export default function ButtonLink() {
  return (
    <Button asChild variant="secondary">
      <a href="https://github.com/nios-x/orza">
        View source
        <ArrowUpRightIcon strokeWidth={1.5} />
      </a>
    </Button>
  )
}
