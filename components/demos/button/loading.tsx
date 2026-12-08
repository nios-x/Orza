import { Button } from "@/registry/orza/ui/button"

export default function ButtonLoading() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading>Deploying</Button>
      <Button variant="secondary" loading>
        Saving
      </Button>
      <Button variant="flare" loading>
        Start building
      </Button>
    </div>
  )
}
