'use client'

import { useState } from 'react'
import { Tooltip, TooltipContent, TooltipPortal, TooltipTrigger } from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

export function TooltipExample() {
  const ready = useHydrated()
  const [saved, setSaved] = useState(false)

  return (
    <MotionProvider>
      <div style={{ display: 'grid', justifyItems: 'center', gap: 'var(--rad-spacing-tight)' }}>
        <Tooltip>
          <TooltipTrigger
            disabled={!ready}
            onClick={() => setSaved(true)}
          >
            Save draft
          </TooltipTrigger>
          <TooltipPortal>
            <TooltipContent>You can keep editing after saving.</TooltipContent>
          </TooltipPortal>
        </Tooltip>
        <output>{saved ? 'Draft saved locally.' : 'Unsaved draft.'}</output>
      </div>
    </MotionProvider>
  )
}
