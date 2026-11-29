'use client'

import { useState } from 'react'
import { Button, RingProgress } from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

export function TrackExport() {
  const ready = useHydrated()
  const [value, setValue] = useState<number | null>(null)
  const complete = value === 100

  return (
    <MotionProvider>
      <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
        <RingProgress
          aria-label="Export progress"
          value={value}
          label={value == null ? 'Preparing' : `${value}%`}
        />
        <Button
          disabled={!ready}
          onClick={() => setValue(current => (current === 100 ? null : (current ?? 0) + 25))}
        >
          {complete ? 'Restart export' : 'Advance export'}
        </Button>
        <output aria-label="Export result">{complete ? 'Export complete.' : ''}</output>
      </div>
    </MotionProvider>
  )
}
