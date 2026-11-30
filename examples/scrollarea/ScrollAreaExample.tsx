import { ScrollArea } from '@cognitap/radiant'

const activity = [
  ['09:00', 'Alex Kim created the workspace'],
  ['09:12', 'Jordan Lee uploaded the design notes'],
  ['09:28', 'Jamie Park requested a review'],
  ['09:42', 'Sam Rivera commented on the homepage layout'],
  ['10:05', 'Jamie Park approved the draft'],
  ['10:19', 'Jordan Lee shared the interactive prototype'],
  ['10:34', 'Sam Rivera marked the feedback as resolved'],
  ['10:48', 'Alex Kim scheduled the release']
]

export function ScrollAreaExample() {
  return (
    <ScrollArea
      aria-label="Activity log"
      orientation="both"
      visibility="always"
      parts={{ content: { style: { padding: 'var(--rad-spacing-group-gap, 0.75rem)' } } }}
      className="rounded-[var(--rad-popover-radius,var(--rad-surface-radius,0.75rem))] [corner-shape:var(--rad-popover-corner-shape,var(--rad-surface-corner-shape,round))] [border-style:var(--rad-surface-border-style,solid)] border-[color:var(--rad-color-border)] bg-[var(--rad-color-surface)]"
      style={{
        width: '100%',
        maxWidth: '22rem',
        borderWidth: 'var(--rad-surface-border-width,1px)',
        height: '13rem'
      }}
    >
      <ol
        // oxlint-disable-next-line jsx-a11y/no-redundant-roles -- Safari drops list semantics when markers are hidden.
        role="list"
        style={{
          display: 'grid',
          gap: 'var(--rad-spacing-group-gap, 0.75rem)',
          listStyle: 'none',
          margin: 0,
          padding: 0,
          whiteSpace: 'nowrap'
        }}
      >
        {activity.map(([time, message]) => (
          <li
            key={time}
            style={{
              display: 'grid',
              gridTemplateColumns: '3rem minmax(0, 1fr)',
              gap: 'var(--rad-spacing-tight, 0.5rem)'
            }}
          >
            <time
              dateTime={time}
              style={{
                color: 'var(--rad-color-muted-foreground)',
                fontVariantNumeric: 'tabular-nums'
              }}
            >
              {time}
            </time>
            <span>{message}</span>
          </li>
        ))}
      </ol>
    </ScrollArea>
  )
}
