import { RadioGroup, RadioGroupItem } from "@/registry/orza/ui/radio-group"

const options = [
  { value: "push", label: "On every push" },
  { value: "main", label: "Only on main" },
  { value: "manual", label: "When I deploy by hand" },
]

export default function RadioGroupDefault() {
  return (
    <div className="flex flex-col gap-3">
      <p id="radio-build-label" className="text-label-sm text-secondary">
        Build
      </p>
      <RadioGroup defaultValue="push" aria-labelledby="radio-build-label">
        {options.map((option) => (
          <div key={option.value} className="flex items-center gap-3">
            <RadioGroupItem id={`radio-build-${option.value}`} value={option.value} />
            <label htmlFor={`radio-build-${option.value}`} className="text-label-md text-primary">
              {option.label}
            </label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}
