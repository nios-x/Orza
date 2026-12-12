import { GithubIcon } from "lucide-react"

import { Button } from "@/registry/orza/ui/button"
import { Input } from "@/registry/orza/ui/input"
import { Separator } from "@/registry/orza/ui/separator"

export default function SeparatorLabel() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Button variant="secondary">
        <GithubIcon aria-hidden strokeWidth={1.5} />
        Continue with GitHub
      </Button>
      <Separator>or</Separator>
      <Input type="email" aria-label="Email" placeholder="you@example.com" />
    </div>
  )
}
