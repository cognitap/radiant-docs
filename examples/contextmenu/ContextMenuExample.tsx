'use client'

import { useState } from 'react'
import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuPortal,
  ContextMenuTrigger
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const fileCardStyle = {
  padding: '1rem',
  border: '1px solid var(--rad-color-border)',
  borderRadius: 'var(--rad-menu-radius, var(--rad-surface-radius, 0.75rem))',
  cornerShape: 'var(--rad-popover-corner-shape, var(--rad-surface-corner-shape, round))',
  background: 'var(--rad-color-surface)'
}

export function ContextMenuExample() {
  const [name, setName] = useState('Project brief')
  const [message, setMessage] = useState('')

  function rename() {
    setName('Project brief revised')
    setMessage('File renamed.')
  }

  function duplicate() {
    setMessage(`Copy of ${name} created.`)
  }

  return (
    <div style={{ display: 'grid', gap: '0.5rem', width: 'min(22rem, 100%)' }}>
      <p style={{ margin: 0, color: 'var(--rad-color-muted-foreground)', fontSize: '0.875rem' }}>
        Right-click, touch and hold, or press Shift+F10 on the file.
      </p>
      <ContextMenu>
        <ContextMenuTrigger
          aria-label="Project file"
          style={fileCardStyle}
        >
          <strong>{name}</strong>
        </ContextMenuTrigger>
        <ContextMenuPortal>
          <ContextMenuContent>
            <ContextMenuItem onSelect={rename}>Rename</ContextMenuItem>
            <ContextMenuItem onSelect={duplicate}>Duplicate</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenuPortal>
      </ContextMenu>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Button
          variant="outline"
          tone="neutral"
          onClick={rename}
        >
          Rename file
        </Button>
        <Button
          variant="outline"
          tone="neutral"
          onClick={duplicate}
        >
          Duplicate file
        </Button>
      </div>
      <output>{message}</output>
    </div>
  )
}
