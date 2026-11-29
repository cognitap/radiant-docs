import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselAutoPlay,
  CarouselIndicators,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const studies = [
  {
    value: 'atlas',
    label: 'Atlas onboarding',
    description: 'See how new members find their first project.'
  },
  {
    value: 'harbor',
    label: 'Harbor reading',
    description: 'Compare reading recall at different text sizes.'
  },
  {
    value: 'orchard',
    label: 'Orchard navigation',
    description: 'Watch people find sessions in a shared calendar.'
  }
]

const items = studies.map(({ value, label, description }) => ({
  value,
  label,
  children: (
    <Card
      padding="tight"
      style={{ height: '100%' }}
    >
      <CardHeader>
        <CardTitle level={3}>{label}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  )
}))

export function FeaturedStudies() {
  return (
    <Carousel
      aria-label="Featured studies"
      items={items}
      style={{ width: '100%', maxWidth: '26rem' }}
    >
      <CarouselViewport aria-label="Study slides" />
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
        <CarouselPrevious
          controlSize="small"
          tone="neutral"
          variant="outline"
        >
          Previous
        </CarouselPrevious>
        <CarouselIndicators controlSize="small" />
        <CarouselNext
          controlSize="small"
          tone="neutral"
          variant="outline"
        >
          Next
        </CarouselNext>
        <CarouselAutoPlay
          controlSize="small"
          tone="neutral"
          variant="ghost"
        />
      </div>
    </Carousel>
  )
}
