import { LinkExample } from '@/examples/link/LinkExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function LinkDemo() {
  return (
    <Demo
      title="Navigate to a page"
      files={['link/LinkExample.tsx']}
      reset={false}
    >
      <DemoPreview>
        <LinkExample />
      </DemoPreview>
    </Demo>
  )
}
