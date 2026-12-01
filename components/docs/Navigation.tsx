'use client'

import { useEffect, useRef } from 'react'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  NavLink,
  SidebarContent,
  useAppShell
} from '@cognitap/radiant'
import type { NavigationGroup } from '@/lib/navigation'

export function Navigation({
  groups,
  onNavigate
}: {
  groups: NavigationGroup[]
  onNavigate: () => void
}) {
  const pathname = usePathname().replace(/\/$/, '')
  const shell = useAppShell()
  const active = useRef<HTMLAnchorElement>(null)
  const drawerOpen = shell?.open
  const mobile = shell?.mobile
  const collapsed = shell?.collapsed

  useEffect(() => {
    if (mobile ? !drawerOpen : collapsed) return
    const frame = requestAnimationFrame(() => {
      const link = active.current
      const nav = link?.closest('nav')
      if (!nav || !link) return
      const bounds = nav.getBoundingClientRect()
      const item = link.getBoundingClientRect()
      if (item.top < bounds.top || item.bottom > bounds.bottom)
        nav.scrollTop += item.top - bounds.top - (nav.clientHeight - item.height) / 2
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, mobile, drawerOpen, collapsed])

  return (
    <SidebarContent expandedOnly>
      {groups.map(group => {
        const current = group.pages.some(page => page.url.replace(/\/$/, '') === pathname)
        return (
          <Collapsible
            key={current ? group.title + pathname + Boolean(drawerOpen) : group.title}
            defaultOpen={current}
            className="docs-navigation"
          >
            <CollapsibleTrigger className="nav-group-trigger">{group.title}</CollapsibleTrigger>
            <CollapsibleContent className="nav-group-content">
              <ul>
                {group.pages.map(page => {
                  const selected = pathname === page.url.replace(/\/$/, '')
                  return (
                    <li key={page.url}>
                      <NavLink
                        href={page.url}
                        active={selected}
                        controlSize="small"
                        ref={selected ? active : undefined}
                        render={props => (
                          <NextLink
                            {...props}
                            href={page.url}
                          />
                        )}
                        onClick={event => {
                          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey)
                            onNavigate()
                        }}
                      >
                        {page.title}
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </CollapsibleContent>
          </Collapsible>
        )
      })}
    </SidebarContent>
  )
}
