import { ResizableExample } from '@/examples/resizable/ResizableExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function ResizableDemo() {
  return (
    <Demo
      title="Resize two panels"
      files={['resizable/ResizableExample.tsx']}
    >
      <DemoPreview>
        <ResizableExample />
      </DemoPreview>
    </Demo>
  )
}
