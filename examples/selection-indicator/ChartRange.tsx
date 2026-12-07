'use client'

import { useState } from 'react'
import { ButtonGroup, SelectionIndicator } from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'
import '@cognitap/radiant/styles.css'
import './chart-range.css'

const ranges = ['Day', 'Week', 'Month', 'Quarter', 'Year']

export function ChartRange() {
  const [range, setRange] = useState('Week')
  return (
    <MotionProvider>
      <ButtonGroup
        aria-label="Chart range"
        className="chart-range"
      >
        <SelectionIndicator stretch />
        {ranges.map(item => (
          <button
            key={item}
            type="button"
            aria-pressed={range === item}
            onClick={() => setRange(item)}
          >
            {item}
          </button>
        ))}
      </ButtonGroup>
    </MotionProvider>
  )
}
