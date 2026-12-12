import { Separator } from "@/registry/orza/ui/separator"

export default function SeparatorDefault() {
  return (
    <div className="w-full max-w-sm">
      <div className="flex flex-col gap-1">
        <p className="text-title-md text-primary">orza</p>
        <p className="text-body-sm text-secondary">Motion-first React components for Tailwind CSS.</p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-label-md text-secondary">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Blocks</span>
      </div>
    </div>
  )
}
