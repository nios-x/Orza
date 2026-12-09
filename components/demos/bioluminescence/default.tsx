import { Bioluminescence } from "@/registry/orza/ui/bioluminescence"

export default function BioluminescenceDefault() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-2xl flex-col items-center justify-center gap-2 overflow-hidden rounded-xl bg-background text-center shadow-hairline">
      <Bioluminescence />
      <p className="font-mono text-eyebrow text-tertiary uppercase">Current / Backdrop</p>
      <p className="font-display text-headline-md font-normal text-primary">Light under water</p>
    </div>
  )
}
