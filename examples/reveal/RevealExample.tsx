'use client'

import { Reveal } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const steps = [
  { value: 'mix', children: 'Mix flour, water and salt.' },
  { value: 'rest', children: 'Rest the dough for an hour.' },
  { value: 'bake', children: 'Bake for 40 minutes.' }
]

export function RevealExample() {
  return (
    <Reveal
      items={steps}
      previousLabel="Back"
      nextLabel="Next"
      positionLabel={(index, count) => `${index + 1} / ${count}`}
      playback
      playLabel="Play"
      pauseLabel="Pause"
      interval={3000}
      controlSize="small"
      style={{ width: '100%', maxWidth: '24rem' }}
    />
  )
}
