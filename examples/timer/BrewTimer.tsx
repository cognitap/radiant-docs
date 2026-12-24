'use client'

import { useState } from 'react'
import { Stack, Timer } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const steps = [
  { from: 0, text: 'Pour 50 g of water and let the coffee bloom.' },
  { from: 45, text: 'Pour slowly up to 300 g.' },
  { from: 105, text: 'Let it drain.' }
]

export function BrewTimer() {
  const [elapsed, setElapsed] = useState(0)
  return (
    <Stack style={{ width: '100%', maxWidth: '24rem' }}>
      <Timer
        label="Pour-over"
        duration={180}
        value={elapsed}
        onValueChange={setElapsed}
        startLabel="Start"
        pauseLabel="Pause"
        seekLabel="Elapsed time"
      />
      <p>{steps.findLast(step => elapsed >= step.from)?.text}</p>
    </Stack>
  )
}
