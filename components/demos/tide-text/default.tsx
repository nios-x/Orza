import { TideText } from "@/registry/orza/ui/tide-text"

export default function TideTextDefault() {
  return (
    <p className="text-display-lg text-primary">
      Ship it{" "}
      <TideText words={["calmly", "daily", "anywhere"]} className="font-serif font-normal text-flare italic" />
    </p>
  )
}
