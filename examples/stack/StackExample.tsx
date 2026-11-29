import { Button, Stack } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function StackExample() {
  return (
    <Stack
      orientation="horizontal"
      wrap
      style={{ width: '100%', maxWidth: '24rem' }}
    >
      <Button variant="outline">Draft</Button>
      <Button variant="outline">Review</Button>
      <Button>Publish</Button>
    </Stack>
  )
}
