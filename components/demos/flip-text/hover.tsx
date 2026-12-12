import { FlipText } from "@/registry/orza/ui/flip-text"

export default function FlipTextHover() {
  return (
    <p className="text-label-md text-secondary">
      <FlipText trigger="hover" stagger={0.02}>
        03 / Current: hover to replay
      </FlipText>
    </p>
  )
}
