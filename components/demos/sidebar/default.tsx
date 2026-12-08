import { GlobeIcon, HouseIcon, KeyRoundIcon, RocketIcon, SettingsIcon, TerminalIcon } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarItemBadge,
} from "@/registry/orza/ui/sidebar"

export default function SidebarDefault() {
  return (
    <div className="flex h-96 w-full max-w-xl overflow-hidden rounded-lg bg-background shadow-hairline">
      <Sidebar>
        <SidebarHeader>
          <span className="text-title-md text-primary">orza-docs</span>
        </SidebarHeader>
        <SidebarContent aria-label="Project">
          <SidebarGroup label="Project">
            <SidebarItem href="#" active>
              <HouseIcon aria-hidden strokeWidth={1.5} />
              Overview
            </SidebarItem>
            <SidebarItem href="#">
              <RocketIcon aria-hidden strokeWidth={1.5} />
              Deployments
              <SidebarItemBadge>12</SidebarItemBadge>
            </SidebarItem>
            <SidebarItem href="#">
              <TerminalIcon aria-hidden strokeWidth={1.5} />
              Logs
            </SidebarItem>
            <SidebarItem href="#">
              <GlobeIcon aria-hidden strokeWidth={1.5} />
              Domains
            </SidebarItem>
          </SidebarGroup>
          <SidebarGroup label="Settings">
            <SidebarItem href="#">
              <SettingsIcon aria-hidden strokeWidth={1.5} />
              General
            </SidebarItem>
            <SidebarItem href="#">
              <KeyRoundIcon aria-hidden strokeWidth={1.5} />
              Environment
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <span className="text-body-sm text-tertiary">Hobby plan</span>
        </SidebarFooter>
      </Sidebar>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="h-4 w-1/2 rounded-xs bg-surface-raised" />
        <div className="h-3 w-3/4 rounded-xs bg-surface-raised" />
        <div className="h-3 w-2/3 rounded-xs bg-surface-raised" />
      </div>
    </div>
  )
}
