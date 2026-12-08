import { Progress } from "@/registry/orza/ui/progress"

export default function ProgressVariants() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress label="Installing dependencies" />
      <Progress value={42} variant="flare" label="Building" showValue />
      <Progress value={100} variant="success" label="Deployed" showValue />
      <Progress value={73} variant="danger" size="sm" label="Build failed at step 3" />
    </div>
  )
}
