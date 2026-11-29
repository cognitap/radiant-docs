import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { SeparatorExample } from '@/examples/separator/SeparatorExample'

export function SeparatorDemo() {
  return (
    <Demo
      title="Section separation"
      files={['separator/SeparatorExample.tsx']}
    >
      <DemoPreview>
        <SeparatorExample />
      </DemoPreview>
    </Demo>
  )
}
