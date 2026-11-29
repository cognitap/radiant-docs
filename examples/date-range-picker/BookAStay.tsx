'use client'

import { useState } from 'react'
import { Button, DateRangePicker } from '@cognitap/radiant'

export function BookAStay() {
  const [receipt, setReceipt] = useState('')
  return (
    <form
      className="grid justify-items-start gap-3"
      onSubmit={event => {
        event.preventDefault()
        const dates = new FormData(event.currentTarget)
        setReceipt(`${dates.get('arrival')} through ${dates.get('departure')}`)
      }}
    >
      <DateRangePicker
        startLabel="Arrival"
        endLabel="Departure"
        startName="arrival"
        endName="departure"
        calendarLabel="Choose stay dates"
        today="2028-03-06"
        defaultFocusedDate="2028-03-09"
        required
      />
      <Button type="submit">Confirm stay</Button>
      <output aria-live="polite">{receipt}</output>
    </form>
  )
}
