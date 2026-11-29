import { AccordionExample } from '@/examples/accordion/AccordionExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function AccordionDemo() {
  return (
    <Demo
      title="Shipping and returns"
      files={['accordion/AccordionExample.tsx']}
    >
      <DemoPreview>
        <AccordionExample />
      </DemoPreview>
    </Demo>
  )
}
