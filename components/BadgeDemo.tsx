import { BadgeExample } from '@/examples/badge/BadgeExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function BadgeDemo() {
  return (
    <Demo
      title="Release status"
      files={['badge/BadgeExample.tsx']}
    >
      <DemoPreview>
        <BadgeExample />
      </DemoPreview>
    </Demo>
  )
}
