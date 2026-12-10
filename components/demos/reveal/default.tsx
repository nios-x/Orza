import { RevealGroup, RevealItem } from "@/registry/orza/ui/reveal"

const steps = [
  { n: "01", title: "Push", body: "Commit to any branch." },
  { n: "02", title: "Build", body: "Cached installs, incremental builds." },
  { n: "03", title: "Ship", body: "A URL for every push, production on main." },
]

export default function RevealDefault() {
  return (
    <div className="@container w-full">
      <RevealGroup className="grid gap-3 @lg:grid-cols-3">
        {steps.map((step) => (
          <RevealItem key={step.n} sheet className="flex flex-col gap-2 rounded-lg bg-surface-overlay p-5 shadow-hairline">
            <span className="text-headline-md text-sail-text tabular-nums">{step.n}</span>
            <span className="text-title-md text-primary">{step.title}</span>
            <span className="text-body-sm text-secondary">{step.body}</span>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  )
}
