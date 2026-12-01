import { NumberFieldExample } from '@/examples/numberfield/NumberFieldExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function NumberFieldDemo() {
  return (
    <Demo
      title="Edit a price"
      files={['numberfield/NumberFieldExample.tsx']}
    >
      <DemoPreview>
        <NumberFieldExample />
      </DemoPreview>
    </Demo>
  )
}
