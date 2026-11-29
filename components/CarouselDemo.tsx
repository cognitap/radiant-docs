import { FeaturedStudies } from '@/examples/carousel/CarouselExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function CarouselDemo() {
  return (
    <Demo
      title="Browse featured studies"
      files={['carousel/CarouselExample.tsx']}
    >
      <DemoPreview>
        <FeaturedStudies />
      </DemoPreview>
    </Demo>
  )
}
