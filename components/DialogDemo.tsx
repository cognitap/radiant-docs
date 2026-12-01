import { DialogExample } from '@/examples/dialog/DialogExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function DialogDemo() {
  return (
    <Demo
      title="Keyboard shortcuts"
      files={['dialog/DialogExample.tsx']}
    >
      <DemoPreview>
        <DialogExample />
      </DemoPreview>
    </Demo>
  )
}
