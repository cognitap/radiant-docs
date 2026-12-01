import { DrawerExample } from '@/examples/drawer/DrawerExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function DrawerDemo() {
  return (
    <Demo
      title="Edit project settings"
      files={['drawer/DrawerExample.tsx']}
    >
      <DemoPreview>
        <DrawerExample />
      </DemoPreview>
    </Demo>
  )
}
