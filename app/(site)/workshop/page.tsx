import type { Metadata } from 'next'
import NextLink from 'next/link'
import { RemoteSources } from '@/components/demo/DemoFrame'
import { ThemeWorkshop } from '@/examples/workshop/ThemeWorkshop'

export const metadata: Metadata = {
  title: 'Theme workshop',
  description: 'Build a color system, typeset pages and tune physical motion in one theme.'
}

export default function WorkshopPage() {
  return (
    <div className="workshop-page">
      <header className="workshop-intro">
        <h1>Theme workshop</h1>
        <p className="lede">
          Pick a starting point, edit one Radiant theme, then take it into your app.{' '}
          <NextLink href="/docs/workshop/">Read the guide</NextLink>
        </p>
      </header>
      <ThemeWorkshop />
      <RemoteSources url="/demo-sources/workshop.json" />
    </div>
  )
}
