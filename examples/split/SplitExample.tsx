import {
  Card,
  CardDescription,
  CardTitle,
  Split,
  SplitMain,
  SplitSecondary
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const panelStyle = {
  height: '100%',
  borderRadius:
    'var(--rad-card-radius, max(var(--rad-surface-radius), min(var(--rad-control-radius), calc(var(--rad-control-medium-height) / 2))))'
}

export function SplitExample() {
  return (
    <Split style={{ maxWidth: '45rem' }}>
      <SplitMain>
        <Card
          padding="tight"
          style={panelStyle}
        >
          <CardTitle level={3}>Itinerary</CardTitle>
          <CardDescription>Ride from the station to the lake.</CardDescription>
        </Card>
      </SplitMain>
      <SplitSecondary>
        <Card
          padding="tight"
          style={panelStyle}
        >
          <CardTitle level={3}>Summary</CardTitle>
          <CardDescription>Three days, 140 km.</CardDescription>
        </Card>
      </SplitSecondary>
    </Split>
  )
}
