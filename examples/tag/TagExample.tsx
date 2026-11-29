'use client'

import { Button, Tag } from '@cognitap/radiant'
import { useRef, useState } from 'react'

const initialTags = ['Design', 'Research']

export function TagExample() {
  const [tags, setTags] = useState(initialTags)
  const [status, setStatus] = useState('')
  const restore = useRef<HTMLButtonElement>(null)

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
        {tags.map(tag => (
          <Tag
            key={tag}
            removeLabel={`Remove ${tag}`}
            onRemove={() => {
              restore.current?.focus()
              setTags(current => current.filter(value => value !== tag))
              setStatus(`Removed ${tag}.`)
            }}
          >
            {tag}
          </Tag>
        ))}
        <Button
          ref={restore}
          variant="ghost"
          controlSize="small"
          onClick={() => {
            setTags(initialTags)
            setStatus('Tags restored.')
          }}
        >
          Restore tags
        </Button>
      </div>
      <output>{status}</output>
    </div>
  )
}
