import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { AgentSurfacePlayground } from '@/examples/agents/AgentSurfacePlayground'
import { DoughExample } from '@/examples/agents/DoughExample'
import { SparklinePlayground } from '@/examples/agents/SparklinePlayground'
export function AgentsDemo() {
  return (
    <Demo
      title="Render an agent's reply"
      files={['agents/AgentSurfaceExample.tsx', 'agents/reviewPlan.ts']}
    >
      <AgentSurfacePlayground />
    </Demo>
  )
}
export function AgentsFormulaDemo() {
  return (
    <Demo
      title="Work out a dough"
      files={['agents/DoughExample.tsx', 'agents/dough.ts']}
    >
      <DemoPreview>
        <DoughExample />
      </DemoPreview>
    </Demo>
  )
}
export function AgentsExtensionDemo() {
  return (
    <Demo
      title="Add a trend line to the catalog"
      files={['agents/SparklineExample.tsx']}
    >
      <SparklinePlayground />
    </Demo>
  )
}
