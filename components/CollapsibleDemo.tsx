import { CollapsibleExample } from '@/examples/collapsible/CollapsibleExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function CollapsibleDemo() {
  return (
    <Demo
      title="Check shipping details"
      files={['collapsible/CollapsibleExample.tsx']}
    >
      <DemoPreview>
        <CollapsibleExample />
      </DemoPreview>
    </Demo>
  )
}
