import { ActivityIcon, GlobeIcon, HouseIcon, RocketIcon, SettingsIcon, TerminalIcon } from "lucide-react"

import { Dock, DockItem, DockSeparator } from "@/registry/orza/ui/dock"

export default function DockDefault() {
  return (
    <Dock aria-label="Project">
      <DockItem href="#" label="Overview" active>
        <HouseIcon strokeWidth={1.5} />
      </DockItem>
      <DockItem href="#" label="Deployments">
        <RocketIcon strokeWidth={1.5} />
      </DockItem>
      <DockItem href="#" label="Logs">
        <TerminalIcon strokeWidth={1.5} />
      </DockItem>
      <DockItem href="#" label="Domains">
        <GlobeIcon strokeWidth={1.5} />
      </DockItem>
      <DockItem href="#" label="Usage">
        <ActivityIcon strokeWidth={1.5} />
      </DockItem>
      <DockSeparator />
      <DockItem label="Settings">
        <SettingsIcon strokeWidth={1.5} />
      </DockItem>
    </Dock>
  )
}
