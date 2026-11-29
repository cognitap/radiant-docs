import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function CollapsibleExample() {
  return (
    <Collapsible style={{ maxWidth: '24rem' }}>
      <CollapsibleTrigger>Shipping details</CollapsibleTrigger>
      <CollapsibleContent>Standard delivery in two days.</CollapsibleContent>
    </Collapsible>
  )
}
