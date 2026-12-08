import { Checkbox } from "@/registry/orza/ui/checkbox"

const states = [
  { id: "checkbox-unchecked", label: "Unchecked", props: {} },
  { id: "checkbox-checked", label: "Checked", props: { defaultChecked: true } },
  { id: "checkbox-disabled", label: "Disabled", props: { disabled: true, defaultChecked: true } },
  { id: "checkbox-invalid", label: "Invalid", props: { "aria-invalid": true } },
]

export default function CheckboxStates() {
  return (
    <div className="grid gap-3">
      {states.map((state) => (
        <div key={state.id} className="flex items-center gap-3">
          <Checkbox id={state.id} {...state.props} />
          <label htmlFor={state.id} className="text-label-md text-primary">
            {state.label}
          </label>
        </div>
      ))}
    </div>
  )
}
