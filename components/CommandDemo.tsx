import { CommandExample } from '@/examples/command/CommandExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function CommandDemo() {
  return (
    <Demo
      title="Run a project command"
      files={['command/CommandExample.tsx']}
    >
      <DemoPreview>
        <CommandExample />
      </DemoPreview>
    </Demo>
  )
}
