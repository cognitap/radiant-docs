'use client'

import { useState } from 'react'
import { Input } from '@cognitap/radiant'
import type { NavigationGroup } from '@/lib/navigation'
import { RouteLink } from './RouteLink'

export function ComponentDirectory({ categories }: { categories: NavigationGroup[] }) {
  const [query, setQuery] = useState('')
  const search = query.trim().toLowerCase()
  const groups = categories
    .map(group => ({
      ...group,
      pages: group.title.toLowerCase().includes(search)
        ? group.pages
        : group.pages.filter(
            page =>
              page.title.toLowerCase().includes(search) ||
              page.url.split('/')[2]?.includes(search.replaceAll(' ', '-'))
          )
    }))
    .filter(group => group.pages.length)
  const total = categories.reduce((count, group) => count + group.pages.length, 0)
  const matches = groups.reduce((count, group) => count + group.pages.length, 0)

  return (
    <section
      className="home-section directory"
      aria-labelledby="home-components"
    >
      <div className="directory-header">
        <h2 id="home-components">
          Components <span>{total}</span>
        </h2>
        <Input
          type="search"
          aria-label="Filter components"
          placeholder="Filter components…"
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
      </div>
      <output className={matches ? 'visually-hidden' : 'directory-empty'}>
        {search ? (matches ? `${matches} matching components` : 'No matching components.') : ''}
      </output>
      {groups.map(group => (
        <section
          key={group.title}
          className="directory-group"
        >
          <div className="directory-intro">
            <h3>{group.title}</h3>
            <p>{group.description}</p>
          </div>
          <ul className="directory-links">
            {group.pages.map(page => (
              <li key={page.url}>
                <RouteLink
                  href={page.url}
                  variant="ghost"
                  tone="neutral"
                  controlSize="small"
                  className="directory-link"
                >
                  {page.title}
                </RouteLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  )
}
