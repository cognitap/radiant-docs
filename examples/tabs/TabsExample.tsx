'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@cognitap/radiant'

export function TabsExample() {
  return (
    <Tabs
      defaultValue="overview"
      style={{ width: 'min(24rem, 100%)' }}
    >
      <TabsList aria-label="Project sections">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="files">Files</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project details</TabsContent>
      <TabsContent value="activity">Recent changes</TabsContent>
      <TabsContent value="files">Project files</TabsContent>
    </Tabs>
  )
}
