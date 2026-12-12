import { BellIcon, GlobeIcon, ShieldCheckIcon } from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/orza/ui/accordion"

export default function AccordionMultiple() {
  return (
    <Accordion type="multiple" defaultValue={["domains", "alerts"]} className="max-w-lg">
      <AccordionItem value="domains">
        <AccordionTrigger>
          <span className="flex items-center gap-3">
            <GlobeIcon aria-hidden className="size-4 text-tertiary" strokeWidth={1.5} />
            Domains
          </span>
        </AccordionTrigger>
        <AccordionContent>Two domains point here. Both are verified and serve over HTTPS.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="alerts">
        <AccordionTrigger>
          <span className="flex items-center gap-3">
            <BellIcon aria-hidden className="size-4 text-tertiary" strokeWidth={1.5} />
            Alerts
          </span>
        </AccordionTrigger>
        <AccordionContent>Email the team when a production build fails or a domain stops resolving.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="security" disabled>
        <AccordionTrigger>
          <span className="flex items-center gap-3">
            <ShieldCheckIcon aria-hidden className="size-4 text-tertiary" strokeWidth={1.5} />
            Security, on Pro
          </span>
        </AccordionTrigger>
        <AccordionContent>Password protection and IP allow lists.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
