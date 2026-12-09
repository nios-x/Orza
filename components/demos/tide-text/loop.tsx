import { TideText } from "@/registry/orza/ui/tide-text"

export default function TideTextLoop() {
  return (
    <p className="text-body-lg text-secondary">
      Every push deploys to <TideText loop words={["a preview URL", "the edge", "production"]} className="text-primary" />
    </p>
  )
}
