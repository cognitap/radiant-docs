import { RadioExample } from '@/examples/radio/RadioExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function RadioDemo() {
  return (
    <Demo
      title="Delivery options"
      files={['radio/RadioExample.tsx']}
    >
      <DemoPreview>
        <RadioExample />
      </DemoPreview>
    </Demo>
  )
}
