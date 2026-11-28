import { NativeSelectExample } from '@/examples/nativeselect/NativeSelectExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function NativeSelectDemo() {
  return (
    <Demo
      title="Choose a study phase"
      files={['nativeselect/NativeSelectExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <NativeSelectExample />
      </DemoPreview>
    </Demo>
  )
}
