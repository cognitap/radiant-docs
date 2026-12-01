import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateTitle
} from '@cognitap/radiant'
import { SiteFrame } from '@/components/docs/SiteChrome'
import { RouteLink } from '@/components/docs/RouteLink'

export default function NotFound() {
  return (
    <SiteFrame>
      <div className="home">
        <EmptyState variant="no-results">
          <EmptyStateTitle level={1}>Page not found</EmptyStateTitle>
          <EmptyStateDescription>This page may have moved.</EmptyStateDescription>
          <EmptyStateActions>
            <RouteLink
              href="/docs/getting-started/"
              variant="solid"
            >
              Browse the documentation
            </RouteLink>
          </EmptyStateActions>
        </EmptyState>
      </div>
    </SiteFrame>
  )
}
