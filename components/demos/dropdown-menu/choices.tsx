"use client"

import { useState } from "react"

import { Button } from "@/registry/orza/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/orza/ui/dropdown-menu"

export default function DropdownMenuChoices() {
  const [previews, setPreviews] = useState(true)
  const [comments, setComments] = useState(false)
  const [region, setRegion] = useState("fra1")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">Project settings</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Deployments</DropdownMenuLabel>
        <DropdownMenuCheckboxItem checked={previews} onCheckedChange={setPreviews}>
          Preview every branch
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={comments} onCheckedChange={setComments}>
          Comments on previews
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Region</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={region} onValueChange={setRegion}>
          <DropdownMenuRadioItem value="fra1">Frankfurt</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="iad1">Washington, D.C.</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bom1">Mumbai</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger inset>Transfer</DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-44">
            <DropdownMenuItem>To a team</DropdownMenuItem>
            <DropdownMenuItem>To another account</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
