'use client'

import { Button, Tour, TourTrigger, type TourStep } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const steps: TourStep[] = [
  {
    target: '[data-tour-point="projects"]',
    title: 'Find a project',
    description: 'Search by project name or owner.'
  },
  {
    target: '[data-tour-point="invite"]',
    title: 'Invite your team',
    description: 'Send an invitation to this workspace.'
  }
]

export function MeetWorkspace() {
  return (
    <Tour
      steps={steps}
      style={{ display: 'grid', justifyItems: 'start', gap: '1rem' }}
    >
      <TourTrigger>Start tour</TourTrigger>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Button
          data-tour-point="projects"
          variant="outline"
        >
          Projects
        </Button>
        <Button
          data-tour-point="invite"
          variant="outline"
        >
          Invite
        </Button>
      </div>
    </Tour>
  )
}
