'use client'

import { useId, useState } from 'react'
import {
  Avatar,
  HoverCard,
  HoverCardContent,
  HoverCardPortal,
  HoverCardTrigger,
  Link
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function HoverCardExample() {
  const profile = useId() + '-profile'
  const [open, setOpen] = useState(false)
  return (
    <article
      style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '22rem', minWidth: 0 }}
    >
      <div>
        Reviewed by{' '}
        <HoverCard
          open={open}
          onOpenChange={setOpen}
        >
          <HoverCardTrigger href={`#${profile}`}>Lee Chen</HoverCardTrigger>
          <HoverCardPortal>
            <HoverCardContent style={{ '--rad-hover-card-width': '17rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Avatar
                  alt=""
                  fallback="LC"
                />
                <div>
                  <strong>Lee Chen</strong>
                  <div>Design systems engineer</div>
                </div>
              </div>
              <Link
                href={`#${profile}`}
                variant="soft"
                tone="neutral"
                style={{ justifySelf: 'start' }}
                onClick={() => setOpen(false)}
              >
                Read full profile
              </Link>
            </HoverCardContent>
          </HoverCardPortal>
        </HoverCard>
      </div>
      <section
        id={profile}
        tabIndex={-1}
      >
        <h3 style={{ margin: 0 }}>Contributor profile</h3>
        <p style={{ margin: 0 }}>
          Lee maintains the design system and reviews keyboard navigation.
        </p>
      </section>
    </article>
  )
}
