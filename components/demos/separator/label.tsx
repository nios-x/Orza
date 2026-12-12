import { MailIcon } from "lucide-react"

import { Button } from "@/registry/orza/ui/button"
import { Input } from "@/registry/orza/ui/input"
import { Separator } from "@/registry/orza/ui/separator"

export default function SeparatorLabel() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Input type="email" aria-label="Email" placeholder="you@example.com" />
      <Button>
        <MailIcon aria-hidden strokeWidth={1.5} />
        Email a link
      </Button>
      <Separator>or</Separator>
      <Button variant="secondary">Use a passkey</Button>
    </div>
  )
}
