'use client'

import { useState } from 'react'
import { Alert, AlertDescription, AlertTitle, Button } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

export function AlertExample() {
  const ready = useHydrated()
  const [result, setResult] = useState<'saved' | 'offline' | null>(null)

  return (
    <div
      style={{
        display: 'grid',
        gap: 'var(--rad-spacing-group-gap)',
        width: '100%',
        maxWidth: '28rem'
      }}
    >
      {result === null && (
        <Alert>
          <AlertTitle level={3}>Unsaved draft</AlertTitle>
          <AlertDescription>Your changes are on this device.</AlertDescription>
        </Alert>
      )}
      <Alert
        announce="polite"
        tone="accent"
        aria-label="Save result"
        className={result === 'saved' ? undefined : 'sr-only'}
      >
        {result === 'saved' && (
          <>
            <AlertTitle level={3}>Draft saved</AlertTitle>
            <AlertDescription>You can keep editing.</AlertDescription>
          </>
        )}
      </Alert>
      <Alert
        announce="assertive"
        tone="danger"
        aria-label="Publish result"
        className={result === 'offline' ? undefined : 'sr-only'}
      >
        {result === 'offline' && (
          <>
            <AlertTitle level={3}>Publishing failed</AlertTitle>
            <AlertDescription>Reconnect to publish your draft.</AlertDescription>
          </>
        )}
      </Alert>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--rad-spacing-tight)' }}>
        <Button
          disabled={!ready}
          onClick={() => setResult('saved')}
        >
          Save draft
        </Button>
        <Button
          variant="outline"
          disabled={!ready}
          onClick={() => setResult('offline')}
        >
          Publish offline
        </Button>
      </div>
    </div>
  )
}
