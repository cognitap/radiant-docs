'use client'

import { useState } from 'react'
import {
  Command,
  CommandClose,
  CommandContent,
  CommandInput,
  CommandList,
  CommandTitle,
  CommandTrigger
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const actions = [
  { value: 'duplicate', label: 'Duplicate project', group: 'Project' },
  { value: 'archive', label: 'Archive project', group: 'Project' },
  { value: 'publish', label: 'Publish project', group: 'Sharing', disabled: true }
]

export function CommandExample() {
  const [lastAction, setLastAction] = useState<string>()

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: '0.75rem' }}>
      <Command
        items={actions}
        onAction={value => setLastAction(actions.find(action => action.value === value)?.label)}
      >
        <CommandTrigger
          variant="outline"
          tone="neutral"
        >
          Open commands
        </CommandTrigger>
        <CommandContent style={{ '--rad-dialog-width': '26rem' }}>
          <CommandTitle>Project commands</CommandTitle>
          <CommandInput
            aria-label="Search commands"
            placeholder="Search commands…"
          />
          <CommandList />
          <CommandClose
            variant="ghost"
            tone="neutral"
            controlSize="small"
            style={{ alignSelf: 'end' }}
          >
            Close
          </CommandClose>
        </CommandContent>
      </Command>
      <output>{lastAction ? `Ran: ${lastAction}` : ''}</output>
    </div>
  )
}
