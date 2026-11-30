'use client'

import { ColorPicker } from '@cognitap/radiant'

export function ChooseAccent() {
  return (
    <ColorPicker
      label="Accent color"
      defaultValue="#405CE0"
      swatches={[
        { color: '#405CE0', label: 'Indigo' },
        { color: '#248C61', label: 'Fern' },
        { color: '#EC9CCA80', label: 'Translucent orchid' }
      ]}
    />
  )
}
