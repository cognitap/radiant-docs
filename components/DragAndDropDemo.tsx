import { PlanTheWeek } from '@/examples/drag-and-drop/DragAndDropExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function PlanTheWeekDemo() {
  return (
    <Demo
      title="Move tasks between lists"
      files={['drag-and-drop/DragAndDropExample.tsx']}
    >
      <DemoPreview>
        <PlanTheWeek />
      </DemoPreview>
    </Demo>
  )
}
