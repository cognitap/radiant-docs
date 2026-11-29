'use client'

import { Button, Field, TreeSelect } from '@cognitap/radiant'
import { useState } from 'react'

const folders = [
  {
    value: 'projects',
    label: 'Projects',
    children: [
      { value: 'design', label: 'Design' },
      { value: 'operations', label: 'Operations' }
    ]
  }
]

export function ChooseProjectFolder() {
  const [saved, setSaved] = useState('')
  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={event => {
        event.preventDefault()
        const key = new FormData(event.currentTarget).get('folder')
        const options = [folders[0], ...folders[0].children]
        setSaved(options.find(folder => folder.value === key)?.label ?? '')
      }}
    >
      <Field
        label="Project folder"
        required
      >
        <TreeSelect
          name="folder"
          placeholder="Choose a folder"
          defaultExpanded={['projects']}
          items={folders}
        />
      </Field>
      <Button
        type="submit"
        className="justify-self-start"
      >
        Save folder
      </Button>
      <output>{saved && `Saved folder: ${saved}.`}</output>
    </form>
  )
}
