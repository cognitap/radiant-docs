import { EmptyStateExample } from '@/examples/emptystate/EmptyStateExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function EmptyStateDemo() {
  return (
    <Demo
      title="First project"
      files={['emptystate/EmptyStateExample.tsx', 'profile/useHydrated.ts']}
    >
      <DemoPreview>
        <EmptyStateExample />
      </DemoPreview>
    </Demo>
  )
}
