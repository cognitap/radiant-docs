import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { AudioPlayerExample } from '@/examples/audio-player/AudioPlayerExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export async function AudioPlayerDemo() {
  // Inline the short fixture so the browser can seek on hosts without byte serving.
  const clip = await readFile(join(process.cwd(), 'public/audio/voice-note.wav'), 'base64')
  return (
    <Demo
      title="Play a clip"
      files={['audio-player/AudioPlayerExample.tsx']}
    >
      <DemoPreview>
        <AudioPlayerExample src={`data:audio/wav;base64,${clip}`} />
      </DemoPreview>
    </Demo>
  )
}
