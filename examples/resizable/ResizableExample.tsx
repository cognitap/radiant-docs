'use client'

import { useState } from 'react'
import { Button, Resizable, ResizableHandle, ResizablePanel } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const min = 20
const max = 80
const items = [{ value: 'files', min, max }, { value: 'preview' }]
const panel = {
  display: 'grid',
  placeItems: 'center',
  padding: '0.5rem',
  overflowWrap: 'anywhere'
} as const
const frame = {
  height: '9rem',
  overflow: 'hidden',
  border: '1px solid var(--rad-color-border)',
  borderRadius: 'var(--rad-surface-radius)',
  cornerShape: 'var(--rad-surface-corner-shape, round)',
  background: 'var(--rad-color-surface)'
} as const

export function ResizableExample() {
  const [sizes, setSizes] = useState([50, 50])
  const files = sizes[0]!
  const resizeBy = (amount: number) => {
    setSizes(previous => {
      const next = Math.min(max, Math.max(min, previous[0]! + amount))
      return [next, 100 - next]
    })
  }

  return (
    <div style={{ display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '36rem' }}>
      <Resizable
        items={items}
        value={sizes}
        onValueChange={setSizes}
        style={frame}
      >
        <ResizablePanel
          value="files"
          style={panel}
        >
          Files
        </ResizablePanel>
        <ResizableHandle
          value="files"
          aria-label="Files"
        />
        <ResizablePanel
          value="preview"
          style={panel}
        >
          Preview
        </ResizablePanel>
      </Resizable>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Button
          controlSize="small"
          variant="outline"
          tone="neutral"
          disabled={files <= min}
          onClick={() => resizeBy(-5)}
        >
          Narrow files
        </Button>
        <Button
          controlSize="small"
          variant="outline"
          tone="neutral"
          disabled={files >= max}
          onClick={() => resizeBy(5)}
        >
          Widen files
        </Button>
      </div>
    </div>
  )
}
