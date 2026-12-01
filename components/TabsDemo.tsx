import { TabsExample } from '@/examples/tabs/TabsExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function TabsDemo() {
  return (
    <Demo
      title="Project sections"
      files={['tabs/TabsExample.tsx']}
    >
      <DemoPreview>
        <TabsExample />
      </DemoPreview>
    </Demo>
  )
}
