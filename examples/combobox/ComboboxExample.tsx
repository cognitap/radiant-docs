'use client'

import { Button, Combobox, Field } from '@cognitap/radiant'
import { useState } from 'react'

const cities = [
  { value: 'berlin', label: 'Berlin' },
  { value: 'budapest', label: 'Budapest' },
  { value: 'lisbon', label: 'Lisbon', disabled: true },
  { value: 'oslo', label: 'Oslo' },
  { value: 'vienna', label: 'Vienna' }
]

export function ComboboxExample() {
  const [message, setMessage] = useState('')

  return (
    <form
      style={{ display: 'grid', gap: '0.75rem', width: 'min(24rem,100%)' }}
      onSubmit={event => {
        event.preventDefault()
        const value = new FormData(event.currentTarget).get('city')
        const city = cities.find(item => item.value === value)
        setMessage(`Saved destination: ${city?.label ?? ''}.`)
      }}
    >
      <Field
        label="Destination"
        required
      >
        <Combobox
          name="city"
          items={cities}
          defaultValue="budapest"
        />
      </Field>
      <Button
        type="submit"
        style={{ justifySelf: 'start' }}
      >
        Save destination
      </Button>
      <output>{message}</output>
    </form>
  )
}
