import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { RankPriorities } from '@/examples/sortable-list/SortableListExample'

export function RankPrioritiesDemo() {
  return (
    <Demo
      title="Rank weekly priorities"
      files={['sortable-list/SortableListExample.tsx']}
    >
      <DemoPreview>
        <RankPriorities />
      </DemoPreview>
    </Demo>
  )
}
