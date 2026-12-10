import { Bioluminescence } from "@/registry/orza/ui/bioluminescence"

export default function BioluminescenceDefault() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-2xl items-end overflow-hidden rounded-xl bg-background shadow-hairline">
      <Bioluminescence />
      <p className="rounded-tr-xl bg-background px-6 pt-4 pb-5 font-display text-headline-md text-primary">Light under water</p>
    </div>
  )
}
