import { Field } from "@/registry/orza/ui/field"
import { Input } from "@/registry/orza/ui/input"
import { Textarea } from "@/registry/orza/ui/textarea"

export default function FieldDefault() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Field label="Project name" description="Lowercase letters, numbers and dashes." required>
        <Input placeholder="my-app" />
      </Field>
      <Field label="Domain" error="example.com is already in use by another project.">
        <Input defaultValue="example.com" />
      </Field>
      <Field label="Description">
        <Textarea placeholder="What does it do?" />
      </Field>
    </div>
  )
}
