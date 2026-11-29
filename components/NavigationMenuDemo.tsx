import { NavigationMenuExample } from '@/examples/navigation-menu/NavigationMenuExample'
import { Demo } from './demo/Demo'
import { DemoControls, DemoPreview } from './demo/DemoFrame'

export function NavigationMenuDemo() {
  return (
    <Demo
      title="Browse site sections"
      files={['navigation-menu/NavigationMenuExample.tsx']}
    >
      <DemoControls />
      <DemoPreview>
        <NavigationMenuExample />
      </DemoPreview>
    </Demo>
  )
}
