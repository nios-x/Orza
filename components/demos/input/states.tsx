import { Input } from "@/registry/orza/ui/input"

export default function InputStates() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="input-disabled" className="text-label-sm text-secondary">
          Region
        </label>
        <Input id="input-disabled" defaultValue="fra1" disabled />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="input-readonly" className="text-label-sm text-secondary">
          Deployment URL
        </label>
        <Input id="input-readonly" defaultValue="my-app.rwaft.live" readOnly />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="input-invalid" className="text-label-sm text-secondary">
          Subdomain
        </label>
        <Input id="input-invalid" defaultValue="my_app" aria-invalid aria-describedby="input-invalid-error" />
        <p id="input-invalid-error" className="text-body-sm text-danger">
          Underscores are not allowed. Use a dash.
        </p>
      </div>
    </div>
  )
}
