import { NumberTicker } from "@/registry/orza/ui/number-ticker"

export default function NumberTickerDefault() {
  return (
    <dl className="grid w-full max-w-xl grid-cols-3 gap-px bg-border shadow-hairline">
      <div className="flex flex-col gap-1 bg-background p-5">
        <dt className="font-mono text-eyebrow text-tertiary uppercase">Deploys</dt>
        <dd className="text-headline-md text-primary">
          <NumberTicker value={12480} locale="en-US" />
        </dd>
      </div>
      <div className="flex flex-col gap-1 bg-background p-5">
        <dt className="font-mono text-eyebrow text-tertiary uppercase">Uptime</dt>
        <dd className="text-headline-md text-primary">
          <NumberTicker value={0.9998} locale="en-US" format={{ style: "percent", maximumFractionDigits: 2 }} />
        </dd>
      </div>
      <div className="flex flex-col gap-1 bg-background p-5">
        <dt className="font-mono text-eyebrow text-tertiary uppercase">Median build</dt>
        <dd className="text-headline-md text-primary">
          <NumberTicker value={41} locale="en-US" />s
        </dd>
      </div>
    </dl>
  )
}
