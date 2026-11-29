import { SliderExample } from '@/examples/slider/SliderExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function SliderDemo() {
  return (
    <Demo
      title="Adjust volume"
      files={['slider/SliderExample.tsx']}
    >
      <DemoPreview>
        <SliderExample />
      </DemoPreview>
    </Demo>
  )
}
