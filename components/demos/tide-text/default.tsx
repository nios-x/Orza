import { TideText } from "@/registry/orza/ui/tide-text"

export default function TideTextDefault() {
  return (
    <p className="text-display-lg text-primary">
      Ship it{" "}
      <TideText words={["calmly", "daily", "anywhere"]} className="text-tertiary" />
    </p>
  )
}
