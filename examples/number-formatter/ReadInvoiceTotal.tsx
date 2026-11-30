'use client'

import { useState } from 'react'
import { Button, NumberFormatter } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function ReadInvoiceTotal() {
  const [german, setGerman] = useState(false)

  return (
    <div className="grid min-w-0 justify-items-start gap-3">
      <p className="m-0">
        Invoice total{' '}
        <output>
          <NumberFormatter
            value={1299.95}
            locale={german ? 'de-DE' : 'en-US'}
            options={{ style: 'currency', currency: 'EUR' }}
          />
        </output>
      </p>
      <Button
        variant="outline"
        onClick={() => setGerman(current => !current)}
      >
        {german ? 'Use US formatting' : 'Use German formatting'}
      </Button>
    </div>
  )
}
