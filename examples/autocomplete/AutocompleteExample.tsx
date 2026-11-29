'use client'

import { Autocomplete, Button, Field } from '@cognitap/radiant'
import { useState } from 'react'

const topics = [
  { value: 'Reading speed', label: 'Reading speed' },
  { value: 'Screen reader navigation', label: 'Screen reader navigation' },
  { value: 'Keyboard workflows', label: 'Keyboard workflows' },
  { value: 'Archived survey', label: 'Archived survey', disabled: true }
]

export function AutocompleteExample() {
  const [topic, setTopic] = useState('')

  return (
    <form
      style={{ display: 'grid', gap: '0.75rem', width: 'min(24rem,100%)', minWidth: 0 }}
      onSubmit={event => {
        event.preventDefault()
        setTopic(String(new FormData(event.currentTarget).get('topic') ?? ''))
      }}
    >
      <Field
        label="Topic"
        required
      >
        <Autocomplete
          items={topics}
          name="topic"
        />
      </Field>
      <Button
        type="submit"
        style={{ justifySelf: 'start' }}
      >
        Save topic
      </Button>
      <output>{topic && `Saved topic: ${topic}.`}</output>
    </form>
  )
}
