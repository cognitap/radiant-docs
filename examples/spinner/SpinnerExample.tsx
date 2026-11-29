import { Spinner } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function SpinnerExample() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
      <Spinner />
      <span>Loading account…</span>
    </div>
  )
}
