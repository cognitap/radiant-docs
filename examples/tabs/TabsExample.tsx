'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'

export function TabsExample() {
  return (
    <Tabs
      defaultValue="overview"
      style={{ width: 'min(24rem, 100%)' }}
    >
      <MotionProvider>
        <TabsList
          aria-label="Project sections"
          dragToSelect
        >
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
        </TabsList>
      </MotionProvider>
      <TabsContent value="overview">Project details</TabsContent>
      <TabsContent value="activity">Recent changes</TabsContent>
      <TabsContent value="files">Project files</TabsContent>
    </Tabs>
  )
}
