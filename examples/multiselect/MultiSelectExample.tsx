'use client'

import { Button, Field, MultiSelect } from '@cognitap/radiant'
import { useState } from 'react'

const reviewers = [
  { value: 'ana', label: 'Ana Petrescu' },
  { value: 'sam', label: 'Sam Novak' },
  { value: 'lee', label: 'Lee Park' },
  { value: 'morgan', label: 'Morgan Rivera' },
  { value: 'jules', label: 'Jules Okafor' },
  { value: 'casey', label: 'Casey Moore', disabled: true }
]

export function MultiSelectExample() {
  const [message, setMessage] = useState('')

  return (
    <form
      style={{ display: 'grid', gap: '0.75rem', width: 'min(24rem,100%)' }}
      onSubmit={event => {
        event.preventDefault()
        const names = new FormData(event.currentTarget)
          .getAll('reviewers')
          .map(key => reviewers.find(reviewer => reviewer.value === key)?.label)
        setMessage(`Saved ${names.join(', ')}.`)
      }}
    >
      <Field
        label="Reviewers"
        required
      >
        <MultiSelect
          items={reviewers}
          name="reviewers"
          defaultValue={['ana']}
        />
      </Field>
      <Button
        type="submit"
        style={{ justifySelf: 'start' }}
      >
        Save reviewers
      </Button>
      <output>{message}</output>
    </form>
  )
}
