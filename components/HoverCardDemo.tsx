import { HoverCardExample } from '@/examples/hovercard/HoverCardExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function HoverCardDemo() {
  return (
    <Demo
      title="Preview a contributor"
      files={['hovercard/HoverCardExample.tsx']}
    >
      <DemoPreview>
        <HoverCardExample />
      </DemoPreview>
    </Demo>
  )
}
