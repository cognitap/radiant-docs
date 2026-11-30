'use client'

import { useState } from 'react'
import { Button, ColorInput, Field } from '@cognitap/radiant'

export function SaveAccent() {
  const [saved, setSaved] = useState('')
  const [error, setError] = useState('')
  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onReset={() => {
        setSaved('')
        setError('')
      }}
      onSubmit={event => {
        event.preventDefault()
        setSaved(String(new FormData(event.currentTarget).get('accent')))
      }}
    >
      <Field
        label="Accent color"
        error={error}
        required
      >
        <ColorInput
          name="accent"
          defaultValue="#405CE0"
          swatches={[
            { color: '#405CE0', label: 'Indigo' },
            { color: '#248C61', label: 'Fern' },
            { color: '#EC9CCA80', label: 'Translucent orchid' }
          ]}
          onInvalid={event => {
            event.preventDefault()
            const input = event.currentTarget
            setError(input.validity.valueMissing ? 'Enter a color.' : input.validationMessage)
            input.focus()
          }}
          onValueChange={() => {
            setSaved('')
            setError('')
          }}
        />
      </Field>
      <div className="flex gap-2">
        <Button type="submit">Save color</Button>
        <Button
          type="reset"
          variant="outline"
        >
          Reset
        </Button>
      </div>
      <output className="text-sm">{saved && 'Saved ' + saved}</output>
    </form>
  )
}
