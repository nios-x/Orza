import { Button } from "@/registry/orza/ui/button"

export default function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Deploy</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="flare">Start building</Button>
      <Button variant="danger">Delete</Button>
    </div>
  )
}
