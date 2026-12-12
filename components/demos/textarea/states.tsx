import { Textarea } from "@/registry/orza/ui/textarea"

export default function TextareaStates() {
  return (
    <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="textarea-disabled" className="text-label-sm text-secondary">
          Disabled
        </label>
        <Textarea id="textarea-disabled" disabled defaultValue="Locked while the build runs." />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="textarea-invalid" className="text-label-sm text-secondary">
          Invalid
        </label>
        <Textarea id="textarea-invalid" aria-invalid aria-describedby="textarea-invalid-error" defaultValue="ok" />
        <p id="textarea-invalid-error" className="text-body-sm text-danger">
          Write at least 10 characters.
        </p>
      </div>
    </div>
  )
}
