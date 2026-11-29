import { MenuExample } from '@/examples/menu/MenuExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function MenuDemo() {
  return (
    <Demo
      title="Manage project files"
      files={['menu/MenuExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <MenuExample />
      </DemoPreview>
    </Demo>
  )
}
