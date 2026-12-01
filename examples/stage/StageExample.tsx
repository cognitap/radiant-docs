'use client'

import { useRef, useState } from 'react'
import {
  Button,
  Field,
  ScrollArea,
  Stage,
  StageActions,
  StageBody,
  StageExpand,
  StageFooter,
  StageHeader,
  StageTitle,
  Textarea
} from '@cognitap/radiant'

const initialNotes = [
  'Keep the workshop title on one line.',
  'Use the smaller map on the handout.',
  'Ask the venue about step-free access.',
  'Move the Q&A after the walkthrough.',
  'Print a copy of the agenda for each table.',
  'Share the slides with the facilitators.'
].map((text, id) => ({ id, text }))

export function StageExample() {
  const [open, setOpen] = useState(false)
  const [notes, setNotes] = useState(initialNotes)
  const [draft, setDraft] = useState('')
  const viewport = useRef<HTMLDivElement>(null)
  const text = draft.trim()

  function addNote() {
    if (!text) return
    setNotes(current => [{ id: current.length, text }, ...current])
    setDraft('')
    viewport.current?.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <Stage
      expandTo="dialog"
      open={open}
      onOpenChange={setOpen}
      style={{ maxWidth: '36rem' }}
    >
      <StageHeader>
        <StageTitle level={3}>Workshop notes</StageTitle>
        <StageActions>
          <StageExpand
            variant="outline"
            expandLabel="Expand notes"
            collapseLabel="Collapse notes"
          >
            {open ? 'Collapse' : 'Expand'}
          </StageExpand>
        </StageActions>
      </StageHeader>
      <StageBody style={{ gap: 'var(--rad-spacing-group-gap, 0.75rem)' }}>
        <ScrollArea
          ref={viewport}
          aria-label="Recent notes"
          visibility="always"
          style={{ maxHeight: '9rem' }}
        >
          <ul
            style={{
              display: 'grid',
              gap: 'var(--rad-spacing-tight, 0.5rem)',
              margin: 0,
              paddingInlineStart: '1.25rem',
              listStyle: 'disc'
            }}
          >
            {notes.map(note => (
              <li key={note.id}>{note.text}</li>
            ))}
          </ul>
        </ScrollArea>
        <Field label="New note">
          <Textarea
            rows={2}
            value={draft}
            onChange={event => setDraft(event.currentTarget.value)}
          />
        </Field>
      </StageBody>
      <StageFooter>
        <Button
          onClick={addNote}
          disabled={!text}
        >
          Add note
        </Button>
      </StageFooter>
    </Stage>
  )
}
