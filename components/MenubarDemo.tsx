import { MenubarExample } from '@/examples/menubar/MenubarExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function MenubarDemo() {
  return (
    <Demo
      title="Document commands"
      files={['menubar/MenubarExample.tsx']}
    >
      <DemoPreview>
        <MenubarExample />
      </DemoPreview>
    </Demo>
  )
}
