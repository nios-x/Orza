import { Share2Icon } from "lucide-react"

import { Button } from "@/registry/orza/ui/button"
import { Input } from "@/registry/orza/ui/input"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/registry/orza/ui/popover"
import { Switch } from "@/registry/orza/ui/switch"

export default function PopoverDefault() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary">
          <Share2Icon aria-hidden strokeWidth={1.5} />
          Share
        </Button>
      </PopoverTrigger>
      <PopoverContent className="flex w-80 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <PopoverTitle>Share this preview</PopoverTitle>
          <PopoverDescription>Anyone with the link can open it until the branch is merged.</PopoverDescription>
        </div>
        <Input readOnly aria-label="Preview link" defaultValue="https://feat-dialog.orza.rwaft.live" />
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="popover-comments" className="text-label-md text-primary">
            Allow comments
          </label>
          <Switch id="popover-comments" defaultChecked />
        </div>
      </PopoverContent>
    </Popover>
  )
}
