'use client'

import { Button, Cascader, Field } from '@cognitap/radiant'
import { useState } from 'react'

const cities = [
  { value: 'vancouver', label: 'Vancouver' },
  { value: 'victoria', label: 'Victoria' }
]

const destinations = [
  {
    value: 'canada',
    label: 'Canada',
    children: [{ value: 'british-columbia', label: 'British Columbia', children: cities }]
  }
]

export function ChooseDeliveryCity() {
  const [saved, setSaved] = useState('')
  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={event => {
        event.preventDefault()
        const city = new FormData(event.currentTarget).get('city')
        setSaved(cities.find(option => option.value === city)?.label ?? '')
      }}
    >
      <Field
        label="Delivery city"
        required
      >
        <Cascader
          name="city"
          placeholder="Choose a city"
          columnLabels={['Country', 'Region', 'City']}
          items={destinations}
        />
      </Field>
      <Button
        type="submit"
        className="justify-self-start"
      >
        Save city
      </Button>
      <output>{saved && `Saved city: ${saved}.`}</output>
    </form>
  )
}
