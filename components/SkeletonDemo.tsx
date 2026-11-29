import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { SkeletonExample } from '@/examples/skeleton/SkeletonExample'

export function SkeletonDemo() {
  return (
    <Demo
      title="Account placeholders"
      files={['skeleton/SkeletonExample.tsx', 'profile/useHydrated.ts']}
      reset={false}
    >
      <DemoPreview>
        <SkeletonExample />
      </DemoPreview>
    </Demo>
  )
}
