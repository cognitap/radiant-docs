'use client'
import { A2uiSurface, radiantA2uiExtensionRegistry } from '@cognitap/radiant/a2ui'
import { doughMessages } from './dough'

export function DoughExample() {
  return (
    <A2uiSurface
      surfaceId="dough"
      messages={doughMessages}
      registry={radiantA2uiExtensionRegistry}
    />
  )
}
