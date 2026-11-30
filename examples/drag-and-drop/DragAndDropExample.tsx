'use client'

import { DragAndDrop, DragAndDropContainer, DragAndDropItem } from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'

export function PlanTheWeek() {
  return (
    <MotionProvider>
      <div style={{ width: '100%', minWidth: 0, maxWidth: '42rem' }}>
        <DragAndDrop
          aria-label="Task board"
          defaultValue={{ todo: ['write', 'review'], done: ['publish'] }}
          instructionsText="Press Space or Enter to pick up or drop. Use Left and Right to change lists, Up and Down to reorder, or Escape to cancel."
          pickUpText={({ item, from }) => `Picked up ${item} in ${from}.`}
          moveText={({ item, to, index, count }) =>
            `${item}, ${to}, position ${index + 1} of ${count}.`
          }
          dropText={({ item, to, index }) => `Moved ${item} to ${to}, position ${index + 1}.`}
          cancelText={({ item, to }) => `${item} is back in ${to}.`}
          fullText={({ to }) => `${to} is full.`}
        >
          <DragAndDropContainer
            value="todo"
            label="To do"
          />
          <DragAndDropContainer
            value="done"
            label="Done"
            capacity={2}
          />
          <DragAndDropItem value="write">Write the brief</DragAndDropItem>
          <DragAndDropItem value="review">Review the draft</DragAndDropItem>
          <DragAndDropItem value="publish">Publish the notes</DragAndDropItem>
        </DragAndDrop>
      </div>
    </MotionProvider>
  )
}
