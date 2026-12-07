'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
]

export function MonthTabs() {
  return (
    <Tabs
      defaultValue="June"
      style={{ width: 'min(20rem, 100%)' }}
    >
      <MotionProvider>
        <TabsList
          aria-label="Month"
          dragToSelect
          reveal="center"
        >
          {months.map(month => (
            <TabsTrigger
              key={month}
              value={month}
            >
              {month}
            </TabsTrigger>
          ))}
        </TabsList>
      </MotionProvider>
      {months.map(month => (
        <TabsContent
          key={month}
          value={month}
        >
          Reports for {month}
        </TabsContent>
      ))}
    </Tabs>
  )
}
