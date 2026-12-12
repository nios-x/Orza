import { CopyIcon, EllipsisIcon, GitBranchIcon, PencilIcon, RotateCcwIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/registry/orza/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/registry/orza/ui/dropdown-menu"

export default function DropdownMenuDefault() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="icon" aria-label="Deployment actions">
          <EllipsisIcon aria-hidden strokeWidth={1.5} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>dpl_8f2c · main</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <CopyIcon aria-hidden strokeWidth={1.5} />
            Copy URL
            <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <GitBranchIcon aria-hidden strokeWidth={1.5} />
            View source
          </DropdownMenuItem>
          <DropdownMenuItem>
            <PencilIcon aria-hidden strokeWidth={1.5} />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem>
            <RotateCcwIcon aria-hidden strokeWidth={1.5} />
            Redeploy
            <DropdownMenuShortcut>⇧R</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger">
          <Trash2Icon aria-hidden strokeWidth={1.5} />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
