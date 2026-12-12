import { RadioGroup, RadioGroupCard } from "@/registry/orza/ui/radio-group"

export default function RadioGroupCards() {
  return (
    <RadioGroup defaultValue="pro" aria-label="Plan" className="w-full max-w-md gap-2">
      <RadioGroupCard value="hobby" title="Hobby" description="One project, preview URLs, community support." />
      <RadioGroupCard value="pro" title="Pro" description="Unlimited projects, custom domains and team roles." />
      <RadioGroupCard value="enterprise" title="Enterprise" description="SSO, audit logs and a 99.99% uptime SLA." disabled />
    </RadioGroup>
  )
}
