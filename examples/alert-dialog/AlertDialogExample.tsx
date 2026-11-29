'use client'

import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function AlertDialogExample() {
  const [discarded, setDiscarded] = useState(false)

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: '0.75rem' }}>
      <AlertDialog>
        <AlertDialogTrigger
          variant="outline"
          tone="neutral"
          onClick={() => setDiscarded(false)}
        >
          Discard draft
        </AlertDialogTrigger>
        <AlertDialogContent style={{ '--rad-dialog-width': '24rem' }}>
          <AlertDialogTitle>Discard this draft?</AlertDialogTitle>
          <AlertDialogDescription>Your unsaved changes will be lost.</AlertDialogDescription>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'end', gap: '0.5rem' }}>
            <AlertDialogCancel
              variant="outline"
              tone="neutral"
            >
              Keep editing
            </AlertDialogCancel>
            <AlertDialogAction
              tone="danger"
              onClick={() => setDiscarded(true)}
            >
              Discard draft
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
      <output>{discarded ? 'Draft discarded.' : ''}</output>
    </div>
  )
}
