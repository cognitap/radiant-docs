'use client'

import { useState } from 'react'
import { Avatar, Button } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

const photo =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="#d9e9df"/><circle cx="40" cy="29" r="15" fill="#346353"/><path d="M12 80v-8a28 28 0 0 1 56 0v8" fill="#346353"/></svg>'
  )

export function AvatarExample() {
  const ready = useHydrated()
  const [available, setAvailable] = useState(true)

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: '.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
        <Avatar
          alt=""
          src={available ? photo : 'data:image/png;base64,broken'}
          fallback="JR"
        />
        <span>Jordan Rivera</span>
      </div>
      <Button
        disabled={!ready}
        variant="outline"
        onClick={() => setAvailable(value => !value)}
      >
        {available ? 'Use broken photo' : 'Restore photo'}
      </Button>
    </div>
  )
}
