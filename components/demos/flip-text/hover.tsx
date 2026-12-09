import { FlipText } from "@/registry/orza/ui/flip-text"

export default function FlipTextHover() {
  return (
    <p className="font-mono text-eyebrow text-tertiary uppercase">
      <FlipText trigger="hover" stagger={0.02}>
        03 / Current: hover to replay
      </FlipText>
    </p>
  )
}
