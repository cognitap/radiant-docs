'use client'

import { useState } from 'react'
import { Button, Dropzone, Field } from '@cognitap/radiant'

export function DropzoneExample() {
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
        setAttached(0)
        setInvalid(false)
      }}
    >
      <Field
        label="Attachments"
        className="w-full"
        error={invalid ? 'Choose at least one file.' : undefined}
        required
      >
        <Dropzone
          name="attachments"
          accept=".pdf,.txt"
          multiple
          maxFiles={3}
          maxSize={5_000_000}
          description="Up to 3 PDF or text files, 5 MB each."
          onInvalid={event => {
            event.preventDefault()
            setInvalid(true)
            event.currentTarget.focus()
          }}
          onFilesChange={() => {
            setAttached(0)
            setInvalid(false)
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
