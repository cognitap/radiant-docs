'use client'

import { useState } from 'react'
import { Button, Skeleton } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

const line = { margin: 0, minHeight: '1.5rem', lineHeight: '1.5rem' }

export function SkeletonExample() {
  const ready = useHydrated()
  const [loaded, setLoaded] = useState(false)

  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '24rem' }}>
      <section
        aria-label="Account details"
        aria-busy={!loaded}
        style={{ display: 'grid', gap: '.5rem' }}
      >
        {loaded ? (
          <>
            <h3 style={line}>Jordan Rivera</h3>
            <p style={line}>Product updates enabled.</p>
          </>
        ) : (
          <>
            <Skeleton style={{ width: '40%', height: '1.5rem' }} />
            <Skeleton style={{ width: '65%', height: '1.5rem' }} />
          </>
        )}
      </section>
      <output aria-label="Account loading status">
        {loaded ? 'Account loaded.' : 'Loading account…'}
      </output>
      <Button
        disabled={!ready}
        style={{ justifySelf: 'start' }}
        onClick={() => setLoaded(value => !value)}
      >
        {loaded ? 'Reload account' : 'Show account'}
      </Button>
    </div>
  )
}
