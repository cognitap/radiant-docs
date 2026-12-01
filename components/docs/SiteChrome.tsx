import type { ReactNode } from 'react'
import NextLink from 'next/link'
import { AppShell, AppShellHeader, AppShellMain, AppShellSkipLink } from '@cognitap/radiant'
import { radiantCandidate, radiantLabel, radiantVersion } from '@/lib/radiant'
import { AppearanceControl } from './SiteTheme'
import { Search } from './Search'
import { RadiantMark } from './RadiantMark'
import { SiteLinks } from './SiteLinks'

export function SiteHeaderContent({ start }: { start?: ReactNode }) {
  return (
    <div className="site-bar">
      {start}
      <NextLink
        href="/"
        className="wordmark"
        aria-label="Radiant home"
      >
        <RadiantMark />
        <span className="wordmark-text">Radiant</span>
      </NextLink>
      <NextLink
        href="/docs/releases/"
        className="version-link"
        aria-label={radiantLabel}
        title={radiantLabel}
      >
        v{radiantVersion}
      </NextLink>
      <nav
        aria-label="Site"
        className="site-links"
      >
        <SiteLinks />
      </nav>
      <div className="site-tools">
        <Search />
        <AppearanceControl previews={Boolean(start)} />
      </div>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>{radiantCandidate ? 'Local package preview' : 'Built with Radiant'}</span>
      <span>{radiantLabel}</span>
    </footer>
  )
}

/** These pages scroll with the document so the workshop can pin its mobile preview. */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <AppShell
      mainId="content"
      motion="off"
      className="site-app"
    >
      <AppShellSkipLink>Skip to content</AppShellSkipLink>
      <AppShellHeader className="site-header">
        <SiteHeaderContent />
      </AppShellHeader>
      <AppShellMain className="site-main">
        {children}
        <SiteFooter />
      </AppShellMain>
    </AppShell>
  )
}
