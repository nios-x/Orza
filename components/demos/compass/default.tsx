"use client"

import { BookOpenIcon, ComponentIcon, LayoutGridIcon } from "lucide-react"

import {
  Compass,
  CompassContent,
  CompassEmpty,
  CompassFooter,
  CompassGroup,
  CompassInput,
  CompassItem,
  CompassItemHint,
  CompassList,
  CompassTrigger,
} from "@/registry/orza/ui/compass"
import { Kbd } from "@/registry/orza/ui/kbd"

const groups = [
  { heading: "01 / Hull", items: ["Button", "Input", "Select", "Sonar Button"] },
  { heading: "02 / Rigging", items: ["Navbar", "Tabs", "Dock", "Compass"] },
]

export default function CompassDefault() {
  return (
    // This site already owns ⌘K, so the demo opens from its button only.
    <Compass hotkey={false}>
      <CompassTrigger>Search components</CompassTrigger>
      <CompassContent label="Search orza">
        <CompassInput placeholder="Search components and pages" />
        <CompassList>
          <CompassEmpty>No components match. Try another word.</CompassEmpty>
          <CompassGroup heading="Pages">
            <CompassItem value="Docs">
              <BookOpenIcon aria-hidden strokeWidth={1.5} />
              Docs
            </CompassItem>
            <CompassItem value="Gallery">
              <LayoutGridIcon aria-hidden strokeWidth={1.5} />
              Gallery
            </CompassItem>
          </CompassGroup>
          {groups.map((group) => (
            <CompassGroup key={group.heading} heading={group.heading}>
              {group.items.map((item) => (
                <CompassItem key={item} value={item}>
                  <ComponentIcon aria-hidden strokeWidth={1.5} />
                  {item}
                  <CompassItemHint>{group.heading.split(" / ")[1]}</CompassItemHint>
                </CompassItem>
              ))}
            </CompassGroup>
          ))}
        </CompassList>
        <CompassFooter>
          <span>
            <Kbd>↑↓</Kbd>move
          </span>
          <span>
            <Kbd>↵</Kbd>open
          </span>
          <span>
            <Kbd>esc</Kbd>close
          </span>
        </CompassFooter>
      </CompassContent>
    </Compass>
  )
}
