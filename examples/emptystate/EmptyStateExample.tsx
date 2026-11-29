'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Button,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

// Font Awesome Free 6.7.2 by Fonticons, Inc. (https://fontawesome.com).
// CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
const folderOpenIcon = (
  <svg
    viewBox="0 0 576 512"
    fill="currentColor"
  >
    <path d="M88.7 223.8L0 375.8 0 96C0 60.7 28.7 32 64 32l117.5 0c17 0 33.3 6.7 45.3 18.7l26.5 26.5c12 12 28.3 18.7 45.3 18.7L416 96c35.3 0 64 28.7 64 64l0 32-336 0c-22.8 0-43.8 12.1-55.3 31.8zm27.6 16.1C122.1 230 132.6 224 144 224l400 0c11.5 0 22 6.1 27.7 16.1s5.7 22.2-.1 32.1l-112 192C453.9 474 443.4 480 432 480L32 480c-11.5 0-22-6.1-27.7-16.1s-5.7-22.2 .1-32.1l112-192z" />
  </svg>
)

export function EmptyStateExample() {
  const ready = useHydrated()
  const [created, setCreated] = useState(false)
  const project = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (created) project.current?.focus()
  }, [created])

  return (
    <div style={{ width: '100%', maxWidth: '28rem' }}>
      {created ? (
        <h3
          ref={project}
          tabIndex={-1}
        >
          Reader study
        </h3>
      ) : (
        <EmptyState>
          <EmptyStateIcon>{folderOpenIcon}</EmptyStateIcon>
          <EmptyStateTitle level={3}>No projects yet</EmptyStateTitle>
          <EmptyStateDescription>Keep participants and reports together.</EmptyStateDescription>
          <EmptyStateActions>
            <Button
              disabled={!ready}
              onClick={() => setCreated(true)}
            >
              Create project
            </Button>
          </EmptyStateActions>
        </EmptyState>
      )}
    </div>
  )
}
