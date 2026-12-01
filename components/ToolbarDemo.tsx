import { ToolbarExample } from '@/examples/toolbar/ToolbarExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function ToolbarDemo() {
  return (
    <Demo
      title="Format text"
      files={['toolbar/ToolbarExample.tsx']}
    >
      <DemoPreview>
        <ToolbarExample />
      </DemoPreview>
    </Demo>
  )
}
