import { Progress } from "@/registry/orza/ui/progress"

export default function ProgressDefault() {
  return <Progress value={64} label="Uploading build output" showValue className="w-full max-w-sm" />
}
