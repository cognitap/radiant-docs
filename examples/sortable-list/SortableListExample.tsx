'use client'

import { SortableList, SortableListItem } from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'

export function RankPriorities() {
  return (
    <MotionProvider>
      <div style={{ width: '100%', maxWidth: '24rem' }}>
        <SortableList
          aria-label="Weekly priorities"
          instructionsText="Use Space or Enter to pick up or drop. Use arrow keys to move, or Escape to cancel."
          pickUpText={(item, index, count) =>
            `Picked up ${item}. Position ${index + 1} of ${count}.`
          }
          moveText={(item, index, count) => `${item}, position ${index + 1} of ${count}.`}
          dropText={(item, index, count) => `Dropped ${item} at position ${index + 1} of ${count}.`}
          cancelText={item => `Cancelled the move for ${item}.`}
        >
          <SortableListItem value="invoice">Send the invoice</SortableListItem>
          <SortableListItem value="review">Review the proposal</SortableListItem>
          <SortableListItem value="backup">Check the backup</SortableListItem>
        </SortableList>
      </div>
    </MotionProvider>
  )
}
