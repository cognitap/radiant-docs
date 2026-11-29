import { AlertExample } from '@/examples/alert/AlertExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function AlertDemo() {
  return (
    <Demo
      title="Draft feedback"
      files={['alert/AlertExample.tsx', 'profile/useHydrated.ts']}
    >
      <DemoPreview>
        <AlertExample />
      </DemoPreview>
    </Demo>
  )
}
