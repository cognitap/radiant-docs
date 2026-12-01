'use client'

import { useState } from 'react'
import { Field, NativeSelect } from '@cognitap/radiant'
import { AreaChart, BarChart, LineChart, PieChart } from '@cognitap/radiant/charts'

const data = [
  { key: 'jan', label: 'Jan', values: { completed: 12, scheduled: 20 } },
  { key: 'feb', label: 'Feb', values: { completed: 18, scheduled: 24 } },
  { key: 'mar', label: 'Mar', values: { completed: 24, scheduled: 32 } },
  { key: 'apr', label: 'Apr', values: { completed: 32, scheduled: 40 } }
]
const completed = { key: 'completed', label: 'Completed' }
const series = [completed, { key: 'scheduled', label: 'Scheduled' }]
const chart = { label: 'Research sessions', data, series, categoryLabel: 'Month' }

export function ExploreCharts() {
  const [view, setView] = useState('line')
  const CartesianChart = view === 'bar' ? BarChart : view === 'area' ? AreaChart : LineChart

  return (
    <div style={{ display: 'grid', width: '100%', maxWidth: '38rem', minWidth: 0, gap: '1rem' }}>
      <Field label="View">
        <NativeSelect
          value={view}
          onChange={event => setView(event.currentTarget.value)}
        >
          <option value="line">Line chart</option>
          <option value="bar">Bar chart</option>
          <option value="area">Area chart</option>
          <option value="pie">Pie chart</option>
        </NativeSelect>
      </Field>
      {view === 'pie' ? (
        <PieChart
          {...chart}
          label="Completed sessions"
          series={[completed]}
        />
      ) : (
        <CartesianChart
          key={view}
          {...chart}
        />
      )}
    </div>
  )
}
