import { Demo } from './demo/Demo'
import { AppShellPlayground } from '@/examples/app-shell/AppShellPlayground'

export function AppShellDemo() {
  return (
    <Demo
      title="Research workspace"
      files={['app-shell/AppShellExample.tsx']}
    >
      <AppShellPlayground />
    </Demo>
  )
}
