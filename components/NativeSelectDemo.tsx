import { NativeSelectExample } from '@/examples/nativeselect/NativeSelectExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function NativeSelectDemo() {
  return (
    <Demo
      title="Choose a study phase"
      files={['nativeselect/NativeSelectExample.tsx']}
    >
      <DemoPreview>
        <NativeSelectExample />
      </DemoPreview>
    </Demo>
  )
}
