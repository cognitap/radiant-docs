import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function AccordionExample() {
  return (
    <Accordion
      defaultValue="shipping"
      style={{ maxWidth: '26rem' }}
    >
      <AccordionItem value="shipping">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionContent>Standard delivery in two days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Returns</AccordionTrigger>
        <AccordionContent>Return your order within 30 days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
