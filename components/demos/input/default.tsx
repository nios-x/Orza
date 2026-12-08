import { Input } from "@/registry/orza/ui/input"

export default function InputDefault() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <label htmlFor="input-project" className="text-label-sm text-secondary">
        Project name
      </label>
      <Input id="input-project" placeholder="my-app" aria-describedby="input-project-help" />
      <p id="input-project-help" className="text-body-sm text-tertiary">
        Lowercase letters, numbers and dashes.
      </p>
    </div>
  )
}
