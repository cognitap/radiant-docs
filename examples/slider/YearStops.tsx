'use client'

import { useState } from 'react'
import { Field, Slider } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'
import './year-stops.css'

const years = [1838, 1840, 1844, 1853, 1855, 1856, 1859, 1860, 1862, 1867, 1896, 1904]
const first = years[0]!
const last = years.at(-1)!
const along = (year: number) => `${((year - first) / (last - first)) * 100}%`

export function YearStops() {
  const [year, setYear] = useState(1867)
  return (
    <div className="year-stops">
      <Field
        label={
          <span className="year-stops-label">
            Year
            <span aria-hidden="true">{year}</span>
          </span>
        }
      >
        <Slider
          stops={years}
          value={year}
          onValueChange={setYear}
        />
      </Field>
      <div aria-hidden="true">
        <div className="year-stops-ticks">
          {years.map(each => (
            <i
              key={each}
              data-passed={each <= year || undefined}
              style={{ insetInlineStart: along(each) }}
            />
          ))}
        </div>
        <div className="year-stops-ends">
          <span>{first}</span>
          <span>{last}</span>
        </div>
      </div>
    </div>
  )
}
