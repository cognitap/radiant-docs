import { PaginationExample } from '@/examples/pagination/PaginationExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function PaginationDemo() {
  return (
    <Demo
      title="Browse records"
      files={['pagination/PaginationExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <PaginationExample />
      </DemoPreview>
    </Demo>
  )
}
