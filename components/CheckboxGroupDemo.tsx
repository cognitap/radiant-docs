import { CheckboxGroupExample } from '@/examples/checkboxgroup/CheckboxGroupExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function CheckboxGroupDemo() {
  return (
    <Demo
      title="Notification channels"
      files={['checkboxgroup/CheckboxGroupExample.tsx']}
    >
      <DemoPreview>
        <CheckboxGroupExample />
      </DemoPreview>
    </Demo>
  )
}
