import { AnnotatedTextExample } from '@/examples/annotated-text/AnnotatedTextExample'
import { Demo } from './demo/Demo'
import { DemoPreview } from './demo/DemoFrame'

export function AnnotatedTextDemo() {
  return (
    <Demo
      title="Annotate a sentence"
      files={['annotated-text/AnnotatedTextExample.tsx']}
      reset={false}
    >
      <DemoPreview>
        <AnnotatedTextExample />
      </DemoPreview>
    </Demo>
  )
}
