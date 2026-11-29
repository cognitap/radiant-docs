import { PopoverExample } from '@/examples/popover/PopoverExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function PopoverDemo() {
  return (
    <Demo
      title="Check delivery details"
      files={['popover/PopoverExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <PopoverExample />
      </DemoPreview>
    </Demo>
  )
}
