import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { MeterExample } from '@/examples/meter/MeterExample'

export function MeterDemo() {
  return (
    <Demo
      title="Storage usage"
      files={['meter/MeterExample.tsx', 'profile/useHydrated.ts']}
      reset={false}
    >
      <DemoPreview>
        <MeterExample />
      </DemoPreview>
    </Demo>
  )
}
