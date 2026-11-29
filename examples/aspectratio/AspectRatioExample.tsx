import { AspectRatio } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const landscape = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640"><rect width="960" height="640" fill="#d8eee7"/><circle cx="700" cy="180" r="74" fill="#f8ca78"/><path d="M0 410 300 140 660 640H0" fill="#2f7766"/><path d="m320 640 360-330 280 240v90" fill="#194e42"/><path d="M0 540q260-90 470 20t490-20v100H0" fill="#64a597"/></svg>')}`
const frameStyle = {
  maxWidth: '24rem',
  borderRadius: 'var(--rad-surface-radius)',
  cornerShape: 'var(--rad-surface-corner-shape)'
}

export function AspectRatioExample() {
  return (
    <AspectRatio
      ratio={16 / 9}
      style={frameStyle}
    >
      <img
        src={landscape}
        alt="Green mountains beneath a golden sun"
        style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </AspectRatio>
  )
}
