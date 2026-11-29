'use client'

import { Button, Field, Select } from '@cognitap/radiant'
import { useState } from 'react'

const workspaces = [
  { value: 'personal', label: 'Personal' },
  { value: 'studio', label: 'Studio' },
  { value: 'team', label: 'Team' },
  { value: 'archive', label: 'Archive', disabled: true }
]

export function SelectExample() {
  const [saved, setSaved] = useState('')

  return (
    <form
      style={{ display: 'grid', gap: '0.75rem', width: 'min(24rem,100%)' }}
      onSubmit={event => {
        event.preventDefault()
        const value = new FormData(event.currentTarget).get('workspace')
        setSaved(workspaces.find(workspace => workspace.value === value)?.label ?? '')
      }}
    >
      <Field
        label="Workspace"
        required
      >
        <Select
          items={workspaces}
          name="workspace"
        />
      </Field>
      <Button
        type="submit"
        style={{ justifySelf: 'start' }}
      >
        Save workspace
      </Button>
      <output>{saved && `Saved workspace: ${saved}.`}</output>
    </form>
  )
}
