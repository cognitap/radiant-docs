'use client'

import { useState } from 'react'
import { Button, DateField, Field, LocaleProvider } from '@cognitap/radiant'

export function InvoiceDate() {
  const [receipt, setReceipt] = useState('')
  return (
    <LocaleProvider locale="hu-HU">
      <form
        style={{ display: 'grid', gap: '.75rem', width: '100%', maxWidth: '24rem' }}
        onSubmit={event => {
          event.preventDefault()
          setReceipt(String(new FormData(event.currentTarget).get('invoiceDate')))
        }}
      >
        <Field
          label="Számla dátuma"
          required
        >
          <DateField
            name="invoiceDate"
            defaultValue="2028-01-31"
          />
        </Field>
        <Button
          type="submit"
          style={{ justifySelf: 'start' }}
        >
          Mentés
        </Button>
        <output aria-live="polite">{receipt}</output>
      </form>
    </LocaleProvider>
  )
}
