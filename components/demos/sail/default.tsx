import { Sail } from "@/registry/orza/ui/sail"

export default function SailDefault() {
  return (
    <div className="relative isolate h-80 w-full max-w-2xl overflow-hidden rounded-xl">
      <Sail text="orza" className="font-display font-extrabold tracking-[-0.06em]" />
      <p className="sr-only">orza, printed on a sail</p>
    </div>
  )
}
