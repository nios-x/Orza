import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/orza/ui/tabs"

export default function TabsDefault() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="deployments">Deployments</TabsTrigger>
        <TabsTrigger value="logs">Logs</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-body-sm text-secondary">
        Production is live on orza.rwaft.live. The last deploy took 41s.
      </TabsContent>
      <TabsContent value="deployments" className="text-body-sm text-secondary">
        12 deployments this week, all from main.
      </TabsContent>
      <TabsContent value="logs" className="text-body-sm text-secondary">
        Runtime logs stream here while the app is serving traffic.
      </TabsContent>
      <TabsContent value="settings" className="text-body-sm text-secondary">
        Build command, output folder and environment variables.
      </TabsContent>
    </Tabs>
  )
}
