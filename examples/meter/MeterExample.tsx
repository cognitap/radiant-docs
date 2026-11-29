'use client'

import { useId, useState } from 'react'
import { Field, Meter, NativeSelect } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'
import { useHydrated } from '../profile/useHydrated'

export function MeterExample() {
  const id = useId()
  const ready = useHydrated()
  const [value, setValue] = useState(3)

  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '24rem' }}>
      <div style={{ display: 'grid', gap: '.5rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '.5rem'
          }}
        >
          <label htmlFor={id}>Storage used</label>
          <span>{value} / 10 GB</span>
        </div>
        <Meter
          id={id}
          value={value}
          max={10}
          low={6}
          high={8.5}
          optimum={0}
          aria-valuetext={`${value} of 10 gigabytes used`}
        />
      </div>
      <Field
        label="Sample reading"
        disabled={!ready}
      >
        <NativeSelect
          value={value}
          onChange={event => setValue(Number(event.target.value))}
        >
          <option value={3}>3 GB · Space available</option>
          <option value={7}>7 GB · Getting full</option>
          <option value={9}>9 GB · Almost full</option>
        </NativeSelect>
      </Field>
    </div>
  )
}
