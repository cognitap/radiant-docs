import { MenuExample } from '@/examples/menu/MenuExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function MenuDemo() {
  return (
    <Demo
      title="Manage project files"
      files={['menu/MenuExample.tsx']}
    >
      <DemoPreview>
        <MenuExample />
      </DemoPreview>
    </Demo>
  )
}
