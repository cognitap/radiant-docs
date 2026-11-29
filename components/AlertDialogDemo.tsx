import { AlertDialogExample } from '@/examples/alert-dialog/AlertDialogExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function AlertDialogDemo() {
  return (
    <Demo
      title="Discard a draft"
      files={['alert-dialog/AlertDialogExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <AlertDialogExample />
      </DemoPreview>
    </Demo>
  )
}
