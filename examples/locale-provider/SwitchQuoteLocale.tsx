'use client'

import { useState } from 'react'
import { Field, LocaleProvider, NativeSelect, NumberFormatter } from '@cognitap/radiant'

const languages: Record<string, { name: string; total: string }> = {
  'en-GB': { name: 'English (UK)', total: 'Total' },
  'fr-FR': { name: 'Français', total: 'Total' },
  'ar-EG': { name: 'العربية', total: 'الإجمالي' }
}

export function SwitchQuoteLocale() {
  const [locale, setLocale] = useState('en-GB')
  return (
    <div className="grid w-full max-w-xs gap-4">
      <Field label="Language">
        <NativeSelect
          value={locale}
          onChange={event => setLocale(event.currentTarget.value)}
        >
          {Object.entries(languages).map(([tag, { name }]) => (
            <option
              key={tag}
              lang={tag}
              value={tag}
            >
              {name}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <LocaleProvider locale={locale}>
        <output className="block text-start">
          {languages[locale].total}{' '}
          <NumberFormatter
            value={1234.5}
            options={{ style: 'currency', currency: 'EUR' }}
          />
        </output>
      </LocaleProvider>
    </div>
  )
}
