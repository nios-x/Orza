"use client"

import { CheckIcon } from "lucide-react"
import { useId, useState, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Badge } from "@/registry/orza/ui/badge"
import { Button } from "@/registry/orza/ui/button"
import { NumberTicker } from "@/registry/orza/ui/number-ticker"
import { SpotlightCard } from "@/registry/orza/ui/spotlight-card"
import { Switch } from "@/registry/orza/ui/switch"
import { DeckHeader, DeckSection } from "@/registry/orza/components/blocks/deck-section"

export type Plan = {
  name: string
  description: string
  /** Price per month, billed monthly and billed yearly. */
  price: { monthly: number; yearly: number }
  features: string[]
  cta: string
  /** The one plan on an ink card with a metal edge. */
  featured?: boolean
}

const sample: Plan[] = [
  {
    name: "Hobby",
    description: "For side projects and trying things out.",
    price: { monthly: 0, yearly: 0 },
    features: ["1 project", "Preview URL per branch", "Community support"],
    cta: "Start free",
  },
  {
    name: "Pro",
    description: "For people shipping every day.",
    price: { monthly: 20, yearly: 16 },
    features: ["Unlimited projects", "Custom domains", "Build logs kept 30 days", "Instant rollback"],
    cta: "Upgrade",
    featured: true,
  },
  {
    name: "Team",
    description: "For teams that share projects.",
    price: { monthly: 48, yearly: 40 },
    features: ["Everything in Pro", "Roles and audit log", "Logs kept 90 days", "Priority support"],
    cta: "Talk to us",
  },
]

/**
 * Three plans on Spotlight Cards with a monthly or yearly switch. Prices
 * roll with Number Ticker when the switch changes. The featured plan is ink in
 * an edge of liquid metal, and has the page's Flare action.
 */
export function Pricing({
  eyebrow,
  title = "Pay for what you ship",
  description = "Start free. Upgrade when the project does.",
  plans = sample,
  currency = "USD",
}: {
  eyebrow?: ReactNode
  title?: ReactNode
  description?: ReactNode
  plans?: Plan[]
  currency?: string
}) {
  const [yearly, setYearly] = useState(true)
  const switchId = useId()

  return (
    <DeckSection>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <DeckHeader eyebrow={eyebrow} title={title} description={description} />
        <div className="flex items-center gap-3">
          <Switch id={switchId} checked={yearly} onCheckedChange={setYearly} />
          <label htmlFor={switchId} className="text-label-md text-secondary">
            Bill yearly
          </label>
          <Badge variant="outline">Save 20%</Badge>
        </div>
      </div>

      <ul className="mt-12 grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <li key={plan.name} className="flex">
            <SpotlightCard
              data-featured={plan.featured ? "" : undefined}
              lit={plan.featured}
              className={cn("flex w-full flex-col gap-6", plan.featured && "dark bg-surface-overlay text-primary lg:-my-4 lg:py-10")}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-title-md text-primary">{plan.name}</h3>
                {plan.featured ? <Badge variant="flare">Popular</Badge> : null}
              </div>
              <p className="-mt-3 text-body-sm text-secondary">{plan.description}</p>
              <p className="flex items-baseline gap-1">
                <span className="text-display-lg text-primary">
                  <NumberTicker
                    value={yearly ? plan.price.yearly : plan.price.monthly}
                    format={{ style: "currency", currency, maximumFractionDigits: 0 }}
                  />
                </span>
                <span className="text-body-sm text-tertiary">/ month</span>
              </p>
              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-body-md text-primary">
                    <CheckIcon aria-hidden className="size-4 shrink-0 text-sail-text" strokeWidth={2.5} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button variant={plan.featured ? "flare" : "secondary"} className="mt-auto w-full">
                {plan.cta}
              </Button>
            </SpotlightCard>
          </li>
        ))}
      </ul>
    </DeckSection>
  )
}
