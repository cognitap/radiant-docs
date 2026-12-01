import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { PickSeats } from '@/examples/matrix/MatrixExample'

export function PickSeatsDemo() {
  return (
    <Demo
      title="Pick seats"
      files={['matrix/MatrixExample.tsx']}
    >
      <DemoPreview>
        <PickSeats />
      </DemoPreview>
    </Demo>
  )
}
