import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { PickRoom } from '@/examples/region-stage/RegionStageExample'

export function PickRoomDemo() {
  return (
    <Demo
      title="Pick a room on a floor plan"
      files={['region-stage/RegionStageExample.tsx']}
    >
      <DemoPreview>
        <PickRoom />
      </DemoPreview>
    </Demo>
  )
}
