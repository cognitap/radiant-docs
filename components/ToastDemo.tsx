import { ToastExample } from '@/examples/toast/ToastExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function ToastDemo() {
  return (
    <Demo
      title="Save and archive a draft"
      files={['toast/ToastExample.tsx', 'profile/useHydrated.ts']}
    >
      <DemoPreview>
        <ToastExample />
      </DemoPreview>
    </Demo>
  )
}
