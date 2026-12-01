import { NavigationMenuExample } from '@/examples/navigation-menu/NavigationMenuExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function NavigationMenuDemo() {
  return (
    <Demo
      title="Browse site sections"
      files={['navigation-menu/NavigationMenuExample.tsx']}
    >
      <DemoPreview>
        <NavigationMenuExample />
      </DemoPreview>
    </Demo>
  )
}
