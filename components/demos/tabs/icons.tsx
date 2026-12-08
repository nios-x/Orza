import { ActivityIcon, GlobeIcon, RocketIcon, SettingsIcon } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/orza/ui/tabs"

export default function TabsIcons() {
  return (
    <Tabs defaultValue="deployments" className="w-full max-w-md">
      <TabsList aria-label="Project">
        <TabsTrigger value="deployments">
          <RocketIcon aria-hidden strokeWidth={1.5} />
          Deployments
        </TabsTrigger>
        <TabsTrigger value="domains">
          <GlobeIcon aria-hidden strokeWidth={1.5} />
          Domains
        </TabsTrigger>
        <TabsTrigger value="usage" disabled>
          <ActivityIcon aria-hidden strokeWidth={1.5} />
          Usage
        </TabsTrigger>
        <TabsTrigger value="settings">
          <SettingsIcon aria-hidden strokeWidth={1.5} />
          Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="deployments" className="text-body-sm text-secondary">
        The newest deployment is promoted to production automatically.
      </TabsContent>
      <TabsContent value="domains" className="text-body-sm text-secondary">
        orza.rwaft.live points at this project.
      </TabsContent>
      <TabsContent value="settings" className="text-body-sm text-secondary">
        Usage is disabled on the free plan.
      </TabsContent>
    </Tabs>
  )
}
