'use client'

import { RelationGraph, type RelationGraphProps } from '@cognitap/radiant'

const releaseCycle = {
  'aria-label': 'Release cycle',
  layout: 'circular',
  type: 'single',
  defaultValue: 'plan',
  nodes: [
    { id: 'plan', label: 'Plan' },
    { id: 'design', label: 'Design' },
    { id: 'build', label: 'Build' },
    { id: 'test', label: 'Test' },
    { id: 'ship', label: 'Ship' },
    { id: 'measure', label: 'Measure' }
  ],
  edges: [
    { from: 'plan', to: 'design' },
    { from: 'design', to: 'build' },
    { from: 'build', to: 'test' },
    { from: 'test', to: 'ship', label: 'approval' },
    { from: 'ship', to: 'measure' },
    { from: 'measure', to: 'plan', label: 'feedback' }
  ]
} satisfies RelationGraphProps

export function PickReleaseStage() {
  return <RelationGraph {...releaseCycle} />
}
