import { Switch } from "@/registry/orza/ui/switch"

export default function SwitchStates() {
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-3">
        <Switch id="switch-off" />
        <label htmlFor="switch-off" className="text-label-md text-primary">
          Off
        </label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="switch-on" defaultChecked />
        <label htmlFor="switch-on" className="text-label-md text-primary">
          On
        </label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="switch-disabled" disabled defaultChecked />
        <label htmlFor="switch-disabled" className="text-label-md text-secondary">
          Disabled
        </label>
      </div>
    </div>
  )
}
