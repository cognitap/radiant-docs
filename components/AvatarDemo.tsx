import { AvatarExample } from '@/examples/avatar/AvatarExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function AvatarDemo() {
  return (
    <Demo
      title="Photo and fallback"
      files={['avatar/AvatarExample.tsx', 'profile/useHydrated.ts']}
      reset={false}
    >
      <DemoPreview>
        <AvatarExample />
      </DemoPreview>
    </Demo>
  )
}
