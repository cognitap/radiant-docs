import { NavLinkExample } from '@/examples/navlink/NavLinkExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function NavLinkDemo() {
  return (
    <Demo
      title="Browse a workspace"
      files={['navlink/NavLinkExample.tsx']}
    >
      <DemoPreview>
        <NavLinkExample />
      </DemoPreview>
    </Demo>
  )
}
