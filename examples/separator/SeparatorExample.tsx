'use client'

import { useState } from 'react'
import { Field, NativeSelect, Separator, type Orientation } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function SeparatorExample() {
  const [orientation, setOrientation] = useState<Orientation>('horizontal')

  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '24rem' }}>
      <Field label="Orientation">
        <NativeSelect
          value={orientation}
          onChange={event =>
            setOrientation(event.currentTarget.value === 'vertical' ? 'vertical' : 'horizontal')
          }
        >
          <option value="horizontal">Horizontal</option>
          <option value="vertical">Vertical</option>
        </NativeSelect>
      </Field>
      <div
        style={{
          display: 'flex',
          flexDirection: orientation === 'vertical' ? 'row' : 'column',
          gap: '.75rem'
        }}
      >
        <p style={{ margin: 0 }}>Account settings</p>
        <Separator orientation={orientation} />
        <p style={{ margin: 0 }}>Notifications</p>
      </div>
    </div>
  )
}
