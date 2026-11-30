'use client'

import { useState } from 'react'
import {
  Button,
  CardTitle,
  Compare,
  CompareItem,
  CompareItemBody,
  CompareItemFooter,
  CompareItemHeader
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const plans = [
  { name: 'Basic', price: 'Free', detail: 'One learner.' },
  { name: 'Plus', price: '€8 a month', detail: 'Offline lessons and weekly progress reports.' },
  { name: 'Team', price: '€40 a month', detail: 'Up to ten learners.' }
]
const panelStyle = {
  background: 'var(--rad-card-background, var(--rad-color-surface))',
  border:
    'var(--rad-surface-border-width, 1px) var(--rad-surface-border-style, solid) var(--rad-card-border-color, var(--rad-color-border))',
  borderRadius: 'var(--rad-card-radius, var(--rad-surface-radius, 0.75rem))',
  cornerShape: 'var(--rad-card-corner-shape, var(--rad-surface-corner-shape, round))',
  padding: 'var(--rad-spacing-normal, 1rem)'
}

export function CompareExample() {
  const [selected, setSelected] = useState<string>()
  return (
    <div style={{ display: 'grid', gap: 'var(--rad-spacing-tight, 0.5rem)', width: '100%' }}>
      <Compare aria-label="Learning plans">
        {plans.map(plan => (
          <CompareItem
            key={plan.name}
            style={panelStyle}
          >
            <CompareItemHeader>
              <CardTitle level={3}>{plan.name}</CardTitle>
              <div>{plan.price}</div>
            </CompareItemHeader>
            <CompareItemBody>{plan.detail}</CompareItemBody>
            <CompareItemFooter>
              <Button
                variant="outline"
                tone="neutral"
                controlSize="small"
                onClick={() => setSelected(plan.name)}
              >
                Choose {plan.name}
              </Button>
            </CompareItemFooter>
          </CompareItem>
        ))}
      </Compare>
      <output style={{ minHeight: '1.5em' }}>{selected && `${selected} selected.`}</output>
    </div>
  )
}
