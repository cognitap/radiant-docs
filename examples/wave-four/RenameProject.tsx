'use client'

import { InlineEdit } from '@cognitap/radiant'

export function RenameProject() {
  return (
    <InlineEdit
      style={{ width: '100%', maxWidth: '24rem' }}
      defaultValue="Spring launch"
      editLabel="Rename project"
      inputLabel="Project name"
      validate={draft => (draft.trim() ? undefined : 'Enter a project name.')}
    />
  )
}
