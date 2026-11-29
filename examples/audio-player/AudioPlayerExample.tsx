import { AudioPlayer } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function AudioPlayerExample({ src = '/audio/voice-note.wav' }: { src?: string }) {
  return (
    <AudioPlayer
      style={{ maxWidth: '24rem' }}
      src={src}
      aria-label="Sample clip"
      playLabel="Play"
      pauseLabel="Pause"
      seekLabel="Seek"
      errorText="This clip cannot be played."
    />
  )
}
