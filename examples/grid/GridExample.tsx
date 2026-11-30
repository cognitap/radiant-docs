/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Grid and Card render divs with list semantics supplied by the caller. */
import { Card, Grid } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const courses = ['Algebra', 'Biology', 'Chemistry', 'Drawing', 'Economics', 'French']
const courseCardStyle = {
  borderRadius:
    'var(--rad-card-radius, max(var(--rad-surface-radius), min(var(--rad-control-radius), calc(var(--rad-control-medium-height) / 2))))'
}

export function GridExample() {
  return (
    <Grid
      role="list"
      maxColumns={3}
      style={{ maxWidth: '45rem' }}
    >
      {courses.map(course => (
        <Card
          key={course}
          role="listitem"
          padding="tight"
          style={courseCardStyle}
        >
          {course}
        </Card>
      ))}
    </Grid>
  )
}
