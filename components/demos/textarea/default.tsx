import { Textarea } from "@/registry/orza/ui/textarea"

export default function TextareaDefault() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <label htmlFor="textarea-notes" className="text-label-sm text-secondary">
        Release notes
      </label>
      <Textarea id="textarea-notes" aria-describedby="textarea-notes-help" placeholder="What changed in this deploy?" />
      <p id="textarea-notes-help" className="text-body-sm text-tertiary">
        Markdown works. The field grows as you write.
      </p>
    </div>
  )
}
