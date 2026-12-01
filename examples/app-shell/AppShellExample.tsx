'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'
import {
  AppShell,
  AppShellHeader,
  AppShellMain,
  AppShellSkipLink,
  Field,
  Input,
  NavLink,
  Sidebar,
  SidebarContent,
  SidebarLabel,
  SidebarTrigger,
  useAppShell,
  type AppShellProps
} from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'

function ProjectIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h7l2 3h9v11H3z" />
      <path d="M3 6V4h7l2 3h9v2" />
    </svg>
  )
}
function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

const projects = [
  {
    id: 'atlas',
    name: 'Atlas onboarding',
    summary: 'Watch new participants set up their profiles.'
  },
  { id: 'harbor', name: 'Harbor reading', summary: 'Compare recall after a short reading passage.' }
] as const

type Project = (typeof projects)[number]

function ProjectLinks({
  selected,
  onNavigate
}: {
  selected: Project
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, project: Project) => void
}) {
  const shell = useAppShell()
  if (!shell) throw new Error('Project links need an AppShell.')
  return (
    <div style={{ display: 'grid', gap: '0.375rem' }}>
      {projects.map(project => (
        <NavLink
          key={project.id}
          href={`#${shell.mainId}`}
          active={selected.id === project.id}
          icon={<ProjectIcon />}
          onClick={event => onNavigate(event, project)}
        >
          <SidebarLabel>{project.name}</SidebarLabel>
        </NavLink>
      ))}
    </div>
  )
}

export function AppShellExample(props: Pick<AppShellProps, 'defaultCollapsed' | 'dir' | 'motion'>) {
  const [project, setProject] = useState<Project>(projects[0])
  const [open, setOpen] = useState(false)
  const main = useRef<HTMLElement>(null)
  const focusAfterClose = useRef(false)

  useEffect(() => {
    if (!open && focusAfterClose.current) {
      focusAfterClose.current = false
      main.current?.focus()
    }
  }, [open])

  function navigate(event: MouseEvent<HTMLAnchorElement>, next: Project) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
      return
    event.preventDefault()
    setProject(next)
    if (open) {
      focusAfterClose.current = true
      setOpen(false)
    } else {
      main.current?.focus()
    }
  }

  return (
    <MotionProvider>
      <AppShell
        {...props}
        open={open}
        onOpenChange={setOpen}
      >
        <AppShellSkipLink>Skip to research content</AppShellSkipLink>
        <AppShellHeader
          style={{
            display: 'grid',
            gridTemplateColumns:
              'max(0px, calc(var(--rad-sidebar-collapsed-width, 5rem) - 2 * var(--rad-app-shell-header-padding, var(--rad-spacing-normal, 1rem)))) minmax(0, 1fr)'
          }}
        >
          <SidebarTrigger
            aria-label="Toggle project navigation"
            style={{ justifySelf: 'center' }}
            iconOnly
          >
            <MenuIcon />
          </SidebarTrigger>
          <span style={{ fontWeight: 600 }}>Research workspace</span>
        </AppShellHeader>
        <Sidebar label="Project navigation">
          <ProjectLinks
            selected={project}
            onNavigate={navigate}
          />
          <SidebarContent expandedOnly>
            <Field label="Project note">
              <Input placeholder="Add a reminder" />
            </Field>
          </SidebarContent>
        </Sidebar>
        <AppShellMain
          ref={main}
          aria-label="Research content"
        >
          <h1 style={{ fontSize: '1.5rem', lineHeight: 1.25, margin: '0 0 0.5rem' }}>
            {project.name}
          </h1>
          <p style={{ margin: 0 }}>
            <bdi>{project.summary}</bdi>
          </p>
        </AppShellMain>
      </AppShell>
    </MotionProvider>
  )
}
