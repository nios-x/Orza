import { Button } from "@/registry/orza/ui/button"

export default function ButtonDisabled() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Deploy</Button>
      <Button variant="secondary" disabled>
        Preview
      </Button>
      <Button variant="ghost" disabled>
        Cancel
      </Button>
      <Button variant="flare" disabled>
        Start building
      </Button>
    </div>
  )
}
