import { SwitchExample } from '@/examples/switch/SwitchExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function SwitchDemo() {
  return (
    <Demo
      title="Notifications"
      files={['switch/SwitchExample.tsx']}
    >
      <DemoPreview>
        <SwitchExample />
      </DemoPreview>
    </Demo>
  )
}
