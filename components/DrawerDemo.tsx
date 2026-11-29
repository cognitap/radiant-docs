import { DrawerExample } from '@/examples/drawer/DrawerExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function DrawerDemo() {
  return (
    <Demo
      title="Edit project settings"
      files={['drawer/DrawerExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <DrawerExample />
      </DemoPreview>
    </Demo>
  )
}
