'use client'

import { useState } from 'react'
import { Button, Field, ListBox, type ListBoxOption } from '@cognitap/radiant'

const templates: ListBoxOption[] = [
  {
    value: 'research',
    textValue: 'Research notes',
    label: (
      <>
        <strong>Research notes</strong>
        <div>Collect findings and sources.</div>
      </>
    )
  },
  {
    value: 'launch',
    textValue: 'Product launch',
    label: (
      <>
        <strong>Product launch</strong>
        <div>Plan milestones and rollout.</div>
      </>
    )
  },
  {
    value: 'archive',
    label: 'Archive',
    disabled: true
  }
]

export function TemplateChooser() {
  const [submitted, setSubmitted] = useState('')
  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={event => {
        event.preventDefault()
        const key = new FormData(event.currentTarget).get('template')
        setSubmitted(templates.find(template => template.value === key)?.textValue ?? '')
      }}
    >
      <Field
        label="Project template"
        required
      >
        <ListBox
          name="template"
          items={templates}
        />
      </Field>
      <Button
        type="submit"
        className="justify-self-start"
      >
        Use template
      </Button>
      <output>{submitted && `Selected: ${submitted}.`}</output>
    </form>
  )
}
