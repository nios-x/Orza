import { Checkbox } from "@/registry/orza/ui/checkbox"
import { Field } from "@/registry/orza/ui/field"
import { Switch } from "@/registry/orza/ui/switch"

export default function FieldControls() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Field orientation="horizontal" label="Preview deployments" description="Every branch gets a URL of its own.">
        <Switch defaultChecked />
      </Field>
      <Field orientation="horizontal" label="Email me when a build fails">
        <Checkbox defaultChecked />
      </Field>
      <Field orientation="horizontal" label="I have read the terms" error="Accept the terms to continue." required>
        <Checkbox />
      </Field>
    </div>
  )
}
