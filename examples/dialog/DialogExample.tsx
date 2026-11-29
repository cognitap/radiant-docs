'use client'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Kbd
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const shortcuts = [
  ['Ctrl + K', 'Search the workspace'],
  ['Ctrl + Enter', 'Send the draft']
]

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger
        variant="outline"
        tone="neutral"
      >
        Keyboard shortcuts
      </DialogTrigger>
      <DialogContent style={{ '--rad-dialog-width': '24rem' }}>
        <DialogTitle>Keyboard shortcuts</DialogTitle>
        <dl
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: '0.5rem 1rem',
            margin: 0
          }}
        >
          {shortcuts.map(([keys, action]) => (
            <div
              key={keys}
              style={{ display: 'contents' }}
            >
              <dt>
                <Kbd>{keys}</Kbd>
              </dt>
              <dd style={{ margin: 0 }}>{action}</dd>
            </div>
          ))}
        </dl>
        <DialogClose style={{ justifySelf: 'end' }}>Done</DialogClose>
      </DialogContent>
    </Dialog>
  )
}
