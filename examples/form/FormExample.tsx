'use client'

import { useState } from 'react'
import { Button, Form, FormError, FormField, Input } from '@cognitap/radiant'

export function InviteMember() {
  const [sent, setSent] = useState(false)
  return (
    <Form
      aria-label="Invite a teammate"
      className="w-full max-w-sm"
      onSubmit={() => setSent(false)}
      onSubmitValues={async (data, { signal }) => {
        await new Promise<void>(resolve => setTimeout(resolve, 600))
        if (signal.aborted) return
        if (data.get('email') === 'taken@example.com') {
          return {
            fields: { email: 'This person is already a member.' },
            form: 'Invitation not sent.'
          }
        }
        setSent(true)
      }}
      onInput={() => setSent(false)}
      onReset={() => setSent(false)}
    >
      {({ pending }) => (
        <>
          <FormField
            name="email"
            label="Email"
            description="Try taken@example.com to see a rejection."
            required
          >
            <Input
              name="email"
              type="email"
              autoComplete="email"
              readOnly={pending}
            />
          </FormField>
          <FormError />
          <div className="flex flex-wrap gap-2">
            <Button
              type="submit"
              pending={pending}
            >
              Send invitation
            </Button>
            <Button
              type="reset"
              variant="outline"
              tone="neutral"
            >
              Reset
            </Button>
          </div>
          <output className={sent ? undefined : 'sr-only'}>{sent ? 'Invitation sent.' : ''}</output>
        </>
      )}
    </Form>
  )
}
