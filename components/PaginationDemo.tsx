import { PaginationExample } from '@/examples/pagination/PaginationExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function PaginationDemo() {
  return (
    <Demo
      title="Browse records"
      files={['pagination/PaginationExample.tsx']}
    >
      <DemoPreview>
        <PaginationExample />
      </DemoPreview>
    </Demo>
  )
}
