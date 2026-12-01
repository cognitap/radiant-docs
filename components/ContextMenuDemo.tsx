import { ContextMenuExample } from '@/examples/contextmenu/ContextMenuExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function ContextMenuDemo() {
  return (
    <Demo
      title="Manage a project file"
      files={['contextmenu/ContextMenuExample.tsx']}
    >
      <DemoPreview>
        <ContextMenuExample />
      </DemoPreview>
    </Demo>
  )
}
