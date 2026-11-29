import { TabsExample } from '@/examples/tabs/TabsExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function TabsDemo() {
  return (
    <Demo
      title="Project sections"
      files={['tabs/TabsExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <TabsExample />
      </DemoPreview>
    </Demo>
  )
}
