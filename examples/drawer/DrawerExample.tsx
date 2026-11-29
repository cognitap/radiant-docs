'use client'

import { useState } from 'react'
import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
  Field,
  Input
} from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'
import '@cognitap/radiant/styles.css'

export function DrawerExample() {
  const [name, setName] = useState('Atlas')

  return (
    <MotionProvider>
      <div style={{ display: 'grid', justifyItems: 'start', gap: '0.75rem' }}>
        <output>Project: {name}</output>
        <Drawer>
          <DrawerTrigger
            variant="outline"
            tone="neutral"
          >
            Project settings
          </DrawerTrigger>
          <DrawerContent>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem'
              }}
            >
              <DrawerTitle>Project settings</DrawerTitle>
              <DrawerClose
                aria-label="Close settings"
                variant="ghost"
                tone="neutral"
                controlSize="small"
              />
            </div>
            <form
              style={{ display: 'grid', gap: '0.75rem' }}
              method="dialog"
              onSubmit={event => setName(String(new FormData(event.currentTarget).get('name')))}
            >
              <Field label="Project name">
                <Input
                  name="name"
                  defaultValue={name}
                  required
                />
              </Field>
              <Button
                style={{ justifySelf: 'start' }}
                type="submit"
              >
                Save
              </Button>
            </form>
          </DrawerContent>
        </Drawer>
      </div>
    </MotionProvider>
  )
}
