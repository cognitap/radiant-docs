import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function CardExample() {
  return (
    <Card style={{ maxWidth: '24rem' }}>
      <CardHeader>
        <CardTitle level={3}>Kiln schedule</CardTitle>
        <CardDescription>Ceramics studio</CardDescription>
      </CardHeader>
      <CardContent>The glaze fires overnight. Unload the shelves after 9 a.m.</CardContent>
      <CardFooter>
        <Button
          variant="outline"
          tone="neutral"
          defaultPressed={false}
        >
          Pin note
        </Button>
      </CardFooter>
    </Card>
  )
}
