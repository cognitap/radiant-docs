import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'
import { ExploreCharts } from '@/examples/charts/ChartsExample'

export function ChartsDemo() {
  return (
    <Demo
      title="Compare chart views"
      files={['charts/ChartsExample.tsx']}
    >
      <DemoPreview>
        <ExploreCharts />
      </DemoPreview>
    </Demo>
  )
}
