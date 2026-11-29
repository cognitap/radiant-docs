'use client'

import { useState } from 'react'
import { Button, Field, FileInput } from '@cognitap/radiant'

export function FileInputExample() {
  const [attached, setAttached] = useState(0)
  const [invalid, setInvalid] = useState(false)

  return (
    <form
      className="grid w-full max-w-md justify-items-start gap-3"
      onSubmit={event => {
        event.preventDefault()
        const form = event.currentTarget
        const files = new FormData(form).getAll('attachments')
        form.reset()
        setAttached(files.length)
      }}
      onReset={() => {
        setInvalid(false)
        setAttached(0)
      }}
    >
      <Field
        label="Attachments"
        className="w-full"
        error={invalid ? 'Choose at least one file.' : undefined}
        required
      >
        <FileInput
          name="attachments"
          accept=".pdf,.txt"
          multiple
          onInvalid={event => {
            event.preventDefault()
            setInvalid(true)
            event.currentTarget.focus()
          }}
          onChange={() => {
            setInvalid(false)
            setAttached(0)
          }}
        />
      </Field>
      <Button type="submit">Attach files</Button>
      <output aria-live="polite">
        {attached > 0 && (attached === 1 ? '1 file attached.' : attached + ' files attached.')}
      </output>
    </form>
  )
}
