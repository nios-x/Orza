import type { ReactNode } from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/orza/ui/tabs"

/** Two ways in: the shadcn CLI, or copying the files by hand. */
export function InstallTabs({ name, cli, manual }: { name: string; cli: ReactNode; manual: ReactNode }) {
  return (
    <Tabs defaultValue="cli">
      <TabsList aria-label={`Install ${name}`}>
        <TabsTrigger value="cli">CLI</TabsTrigger>
        <TabsTrigger value="manual">Manual</TabsTrigger>
      </TabsList>
      <TabsContent value="cli">{cli}</TabsContent>
      <TabsContent value="manual">{manual}</TabsContent>
    </Tabs>
  )
}
