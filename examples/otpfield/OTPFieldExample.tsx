'use client'

import { useState } from 'react'
import { Button, Field, OTPField } from '@cognitap/radiant'

export function OTPFieldExample() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <form
      className="grid justify-items-start gap-3"
      onSubmit={event => {
        event.preventDefault()
        setSubmitted(true)
      }}
    >
      <Field
        label="Verification code"
        description="Enter the six digits from your message."
        className="max-w-full grid-cols-1"
        required
      >
        <OTPField
          name="code"
          onChange={() => setSubmitted(false)}
        />
      </Field>
      <Button type="submit">Submit code</Button>
      <output aria-live="polite">{submitted && 'Code submitted.'}</output>
    </form>
  )
}
