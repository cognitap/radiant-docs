import { AlertDialogExample } from '@/examples/alert-dialog/AlertDialogExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function AlertDialogDemo() {
  return (
    <Demo
      title="Discard a draft"
      files={['alert-dialog/AlertDialogExample.tsx']}
    >
      <DemoPreview>
        <AlertDialogExample />
      </DemoPreview>
    </Demo>
  )
}
