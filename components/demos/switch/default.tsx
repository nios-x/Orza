import { Switch } from "@/registry/orza/ui/switch"

export default function SwitchDefault() {
  return (
    <div className="flex items-center gap-3">
      <Switch id="switch-preview" defaultChecked />
      <label htmlFor="switch-preview" className="text-label-md text-primary">
        Preview deploys
      </label>
    </div>
  )
}
