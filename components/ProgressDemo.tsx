import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { ProgressExample } from '@/examples/progress/ProgressExample'

export function ProgressDemo() {
  return (
    <Demo
      title="Export progress"
      files={['progress/ProgressExample.tsx', 'profile/useHydrated.ts']}
      reset={false}
    >
      <DemoPreview>
        <ProgressExample />
      </DemoPreview>
    </Demo>
  )
}
