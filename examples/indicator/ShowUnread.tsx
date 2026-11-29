'use client'

import { useState } from 'react'
import { Button, Indicator } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

export function ShowUnread() {
  const ready = useHydrated()
  const [unread, setUnread] = useState(true)
  const count = unread ? 120 : 0
  const label = unread ? 'Mark all as read' : 'Restore unread'

  return (
    <Indicator
      label={label}
      statusText={`${count} unread messages`}
      count={count}
    >
      {target => (
        <Button
          {...target}
          disabled={!ready}
          variant="outline"
          onClick={() => setUnread(value => !value)}
        >
          {label}
        </Button>
      )}
    </Indicator>
  )
}
