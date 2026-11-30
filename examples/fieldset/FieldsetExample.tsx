'use client'

import { useState } from 'react'
import { Button, Checkbox, Field, Fieldset, Input } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function FieldsetExample() {
  const [locked, setLocked] = useState(false)
  const [valid, setValid] = useState<boolean>()
  return (
    <form
      style={{ display: 'grid', gap: '1rem', width: 'min(24rem, 100%)' }}
      onSubmit={event => {
        event.preventDefault()
        const details = new FormData(event.currentTarget)
        setValid(['email', 'phone'].some(name => String(details.get(name) ?? '').trim()))
      }}
    >
      <Checkbox
        label="Lock contact details"
        checked={locked}
        onChange={event => setLocked(event.target.checked)}
      />
      <Fieldset
        legend="Contact details"
        description="Enter an email address or a phone number."
        disabled={locked}
        error={valid === false ? 'Enter at least one contact method.' : undefined}
        onChange={() => setValid(undefined)}
      >
        <Field label="Email">
          <Input
            type="email"
            name="email"
            autoComplete="email"
          />
        </Field>
        <Field label="Phone">
          <Input
            type="tel"
            name="phone"
            autoComplete="tel"
          />
        </Field>
        <Button
          type="submit"
          variant="outline"
        >
          Check details
        </Button>
      </Fieldset>
      <output aria-label="Contact result">{valid && 'Contact details accepted.'}</output>
    </form>
  )
}
