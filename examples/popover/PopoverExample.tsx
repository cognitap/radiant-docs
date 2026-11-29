'use client'

import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverPortal,
  PopoverTrigger
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function PopoverExample() {
  return (
    <Popover>
      <PopoverTrigger
        variant="outline"
        tone="neutral"
      >
        Delivery details
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverContent>
          <p style={{ margin: 0 }}>Standard delivery takes three to five business days.</p>
          <PopoverClose
            variant="ghost"
            tone="neutral"
            controlSize="small"
            style={{ justifySelf: 'end' }}
          >
            Got it
          </PopoverClose>
        </PopoverContent>
      </PopoverPortal>
    </Popover>
  )
}
