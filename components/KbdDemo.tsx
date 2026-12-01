import { KbdExample } from '@/examples/kbd/KbdExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function KbdDemo() {
  return (
    <Demo
      title="Keyboard keys"
      files={['kbd/KbdExample.tsx']}
    >
      <DemoPreview>
        <KbdExample />
      </DemoPreview>
    </Demo>
  )
}
