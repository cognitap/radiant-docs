import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function BreadcrumbExample() {
  return (
    <Breadcrumb aria-label="Documentation location">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs/getting-started/">Documentation</BreadcrumbLink>
          <BreadcrumbSeparator mirrorInRtl>
            <svg
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </BreadcrumbSeparator>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
