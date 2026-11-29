import { DialogExample } from '@/examples/dialog/DialogExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function DialogDemo() {
  return (
    <Demo
      title="Keyboard shortcuts"
      files={['dialog/DialogExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <DialogExample />
      </DemoPreview>
    </Demo>
  )
}
