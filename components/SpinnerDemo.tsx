import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { SpinnerExample } from '@/examples/spinner/SpinnerExample'

export function SpinnerDemo() {
  return (
    <Demo
      title="Account loading"
      files={['spinner/SpinnerExample.tsx']}
      reset={false}
    >
      <DemoPreview>
        <SpinnerExample />
      </DemoPreview>
    </Demo>
  )
}
