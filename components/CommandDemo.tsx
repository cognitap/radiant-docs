import { CommandExample } from '@/examples/command/CommandExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function CommandDemo() {
  return (
    <Demo
      title="Run a project command"
      files={['command/CommandExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <CommandExample />
      </DemoPreview>
    </Demo>
  )
}
