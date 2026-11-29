'use client'

import { Calendar } from '@cognitap/radiant'

export function StudyPeriod() {
  return (
    <Calendar
      type="range"
      aria-label="Study period"
      today="2028-03-06"
      defaultValue={{ start: '2028-03-08', end: '2028-03-12' }}
      style={{ width: '100%', maxWidth: '20rem', minWidth: 0 }}
    />
  )
}
