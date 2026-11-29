'use client'

import { useState } from 'react'
import { Field, Slider } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function SliderExample() {
  const [volume, setVolume] = useState(40)
  const displayed = Math.round(volume * 10) / 10
  return (
    <Field
      style={{ width: '100%', maxWidth: '24rem' }}
      label={
        <span style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
          Volume
          <span
            aria-hidden="true"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {displayed}%
          </span>
        </span>
      }
    >
      <Slider
        min={0}
        max={100}
        step={5}
        snapOnRelease
        value={volume}
        onValueChange={setVolume}
        aria-valuetext={`${displayed} percent`}
      />
    </Field>
  )
}
