'use client'

import { useState } from 'react'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarPortal,
  MenubarTrigger
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function MenubarExample() {
  const [saved, setSaved] = useState(false)
  const [showCount, setShowCount] = useState(true)
  const [message, setMessage] = useState('')

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: '0.5rem' }}>
      <Menubar aria-label="Document commands">
        <MenubarMenu value="file">
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarPortal>
            <MenubarContent>
              <MenubarItem
                onSelect={() => {
                  setSaved(true)
                  setMessage('Draft saved.')
                }}
              >
                Save
              </MenubarItem>
            </MenubarContent>
          </MenubarPortal>
        </MenubarMenu>
        <MenubarMenu value="edit">
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarPortal>
            <MenubarContent>
              <MenubarItem
                disabled={!saved}
                onSelect={() => {
                  setSaved(false)
                  setMessage('Save undone.')
                }}
              >
                Undo save
              </MenubarItem>
            </MenubarContent>
          </MenubarPortal>
        </MenubarMenu>
        <MenubarMenu value="view">
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarPortal>
            <MenubarContent>
              <MenubarCheckboxItem
                checked={showCount}
                onCheckedChange={setShowCount}
              >
                Word count
              </MenubarCheckboxItem>
            </MenubarContent>
          </MenubarPortal>
        </MenubarMenu>
      </Menubar>
      <p style={{ margin: 0 }}>Review the draft before Friday.</p>
      {showCount && <small>5 words</small>}
      <output>{message}</output>
    </div>
  )
}
