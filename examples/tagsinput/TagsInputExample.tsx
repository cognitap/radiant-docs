'use client'

import { Button, Field, TagsInput } from '@cognitap/radiant'
import { useState } from 'react'

export function TagsInputExample() {
  const [message, setMessage] = useState('')

  return (
    <form
      style={{ display: 'grid', gap: '0.75rem', width: 'min(24rem,100%)' }}
      onSubmit={event => {
        event.preventDefault()
        const topics = new FormData(event.currentTarget).getAll('topics')
        setMessage(`Saved topics: ${topics.join(', ')}.`)
      }}
    >
      <Field
        label="Topics"
        description="Press Enter or type a comma to add a tag."
        required
      >
        <TagsInput
          name="topics"
          defaultValue={['research']}
          maxCount={4}
        />
      </Field>
      <Button
        type="submit"
        style={{ justifySelf: 'start' }}
      >
        Save topics
      </Button>
      <output>{message}</output>
    </form>
  )
}
