'use client'

import { useId, useState } from 'react'
import { Button, Progress } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

export function ProgressExample() {
  const id = useId()
  const ready = useHydrated()
  const [value, setValue] = useState<number | null>(null)
  const complete = value === 100

  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '24rem' }}>
      <section
        aria-label="Export package"
        aria-busy={!complete}
        style={{ display: 'grid', gap: '.5rem' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '.5rem'
          }}
        >
          <label htmlFor={id}>Export progress</label>
          <span>{value == null ? 'Preparing…' : `${value}%`}</span>
        </div>
        <Progress
          id={id}
          value={value}
        />
      </section>
      <Button
        disabled={!ready}
        style={{ justifySelf: 'start' }}
        onClick={() => setValue(current => (current === 100 ? null : (current ?? 0) + 25))}
      >
        {complete ? 'Restart export' : 'Advance export'}
      </Button>
      <output aria-label="Export result">{complete ? 'Export complete.' : ''}</output>
    </div>
  )
}
