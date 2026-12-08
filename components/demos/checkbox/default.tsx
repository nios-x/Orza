import { Checkbox } from "@/registry/orza/ui/checkbox"

export default function CheckboxDefault() {
  return (
    <div className="flex items-center gap-3">
      <Checkbox id="checkbox-terms" defaultChecked />
      <label htmlFor="checkbox-terms" className="text-label-md text-primary">
        Accept the terms
      </label>
    </div>
  )
}
