'use client'

import { useState } from 'react'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuPortal,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function MenuExample() {
  const [message, setMessage] = useState('')

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: '0.5rem' }}>
      <span>Project brief</span>
      <Menu>
        <MenuTrigger
          variant="outline"
          tone="neutral"
        >
          File actions
        </MenuTrigger>
        <MenuPortal>
          <MenuContent style={{ '--rad-menu-width': 'min(12rem, 55vw)' }}>
            <MenuItem onSelect={() => setMessage('Copy created.')}>Duplicate</MenuItem>
            <MenuCheckboxItem>Pin file</MenuCheckboxItem>
            <MenuSub>
              <MenuSubTrigger>Move to</MenuSubTrigger>
              <MenuSubContent>
                <MenuItem onSelect={() => setMessage('Moved to Design.')}>Design</MenuItem>
                <MenuItem onSelect={() => setMessage('Moved to Drafts.')}>Drafts</MenuItem>
              </MenuSubContent>
            </MenuSub>
            <MenuSeparator />
            <MenuItem disabled>Archive</MenuItem>
          </MenuContent>
        </MenuPortal>
      </Menu>
      <output>{message}</output>
    </div>
  )
}
