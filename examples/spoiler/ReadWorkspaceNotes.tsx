import { Spoiler } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function ReadWorkspaceNotes() {
  return (
    <Spoiler
      maxHeight={56}
      style={{ maxWidth: '26rem' }}
    >
      <div style={{ display: 'grid', gap: 'var(--rad-spacing-group-gap)' }}>
        <p style={{ margin: 0 }}>Updates ship on Fridays.</p>
        <p style={{ margin: 0 }}>The weekly report lists what shipped and what is due next.</p>
        <p style={{ margin: 0 }}>Add your project update before Thursday afternoon.</p>
      </div>
    </Spoiler>
  )
}
