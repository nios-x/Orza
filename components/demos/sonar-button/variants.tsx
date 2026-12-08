import { SonarButton } from "@/registry/orza/ui/sonar-button"

export default function SonarButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SonarButton>Deploy</SonarButton>
      <SonarButton variant="secondary">Preview</SonarButton>
      <SonarButton variant="ghost">Retry</SonarButton>
      <SonarButton variant="flare">Ship it</SonarButton>
    </div>
  )
}
