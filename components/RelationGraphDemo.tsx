import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { PickReleaseStage } from '@/examples/relation-graph/RelationGraphExample'

export function PickReleaseStageDemo() {
  return (
    <Demo
      title="Explore a release cycle"
      files={['relation-graph/RelationGraphExample.tsx']}
    >
      <DemoPreview>
        <PickReleaseStage />
      </DemoPreview>
    </Demo>
  )
}
