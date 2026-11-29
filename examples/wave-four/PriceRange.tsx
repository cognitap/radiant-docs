'use client'

import { useState } from 'react'
import { Field, NumberFormatter, RangeSlider, type RangeSliderValue } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const currency = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } as const

export function PriceRange() {
  const [value, setValue] = useState<RangeSliderValue>([60, 180])
  return (
    <Field
      style={{ width: '100%', maxWidth: '24rem' }}
      label={
        <span style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
          Nightly rate
          <span
            aria-hidden="true"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            <NumberFormatter
              value={value[0]}
              options={currency}
            />
            –
            <NumberFormatter
              value={value[1]}
              options={currency}
            />
          </span>
        </span>
      }
    >
      <RangeSlider
        lowerLabel="Minimum nightly rate"
        upperLabel="Maximum nightly rate"
        min={20}
        max={300}
        step={5}
        value={value}
        onValueChange={setValue}
      />
    </Field>
  )
}
