import { TooltipExample } from '@/examples/tooltip/TooltipExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function TooltipDemo() {
  return (
    <Demo
      title="Save a draft"
      files={['tooltip/TooltipExample.tsx', 'profile/useHydrated.ts']}
    >
      <DemoPreview>
        <TooltipExample />
      </DemoPreview>
    </Demo>
  )
}
