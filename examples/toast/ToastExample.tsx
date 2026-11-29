'use client'

import { useRef, useState } from 'react'
import {
  Button,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastAction,
  ToastClose
} from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

const inline = {
  position: 'relative',
  inset: 'auto',
  width: '100%',
  marginBlockStart: 'var(--rad-spacing-group-gap)'
} as const
const actions = { display: 'flex', flexWrap: 'wrap', gap: 'var(--rad-spacing-tight)' } as const

type Notice = { id: number; kind: 'save' | 'archive' }

function DraftNotifications() {
  const ready = useHydrated()
  const [archived, setArchived] = useState(false)
  const [notices, setNotices] = useState<Notice[]>([])
  const next = useRef(0)

  function notify(kind: Notice['kind']) {
    const notice = { id: ++next.current, kind }
    setNotices(values => [...values, notice])
  }

  return (
    <ToastProvider>
      <div style={actions}>
        <Button
          disabled={!ready}
          onClick={() => notify('save')}
        >
          Save draft
        </Button>
        <Button
          variant="outline"
          disabled={!ready}
          aria-disabled={archived || undefined}
          onClick={() => {
            if (archived) return
            setArchived(true)
            notify('archive')
          }}
        >
          Archive draft
        </Button>
      </div>
      <p style={{ marginBlock: 'var(--rad-spacing-tight) 0' }}>
        {archived ? 'Draft is archived.' : 'Draft is active.'}
      </p>
      <ToastViewport
        aria-label="Draft notifications"
        style={inline}
      >
        {notices.map(({ id, kind }) => (
          <Toast
            key={id}
            defaultOpen
            tone={kind === 'save' ? 'accent' : 'neutral'}
            onOpenChange={open => {
              if (!open) setNotices(values => values.filter(notice => notice.id !== id))
            }}
          >
            <ToastTitle level={3}>{kind === 'save' ? 'Draft saved' : 'Draft archived'}</ToastTitle>
            <div style={{ ...actions, marginBlockStart: 'var(--rad-spacing-tight)' }}>
              {kind === 'archive' && (
                <ToastAction
                  altText="Undo archive is available in Draft notifications. Press F8 to reach it."
                  variant="outline"
                  onClick={() => setArchived(false)}
                >
                  Undo archive
                </ToastAction>
              )}
              <ToastClose
                variant="ghost"
                tone="neutral"
              >
                Dismiss
              </ToastClose>
            </div>
          </Toast>
        ))}
      </ToastViewport>
    </ToastProvider>
  )
}

export function ToastExample() {
  return (
    <MotionProvider>
      <div style={{ width: '100%', maxWidth: '28rem', minWidth: 0 }}>
        <DraftNotifications />
      </div>
    </MotionProvider>
  )
}
