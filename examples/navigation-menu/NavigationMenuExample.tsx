'use client'

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuViewport,
  NavigationMenuContent
} from '@cognitap/radiant'
import { MotionProvider } from '@cognitap/radiant/motion/react'
import '@cognitap/radiant/styles.css'

export function NavigationMenuExample() {
  return (
    <NavigationMenu
      aria-label="Documentation sections"
      style={{ width: 'min(24rem, 100%)', alignSelf: 'start' }}
    >
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger value="learn">Learn</NavigationMenuTrigger>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger value="project">Project</NavigationMenuTrigger>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/">Overview</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
      <MotionProvider>
        <NavigationMenuViewport>
          <NavigationMenuContent value="learn">
            <div style={{ display: 'grid', gap: '.5rem' }}>
              <NavigationMenuLink href="/docs/getting-started/">Getting started</NavigationMenuLink>
              <NavigationMenuLink href="/docs/foundations/">Foundations</NavigationMenuLink>
            </div>
          </NavigationMenuContent>
          <NavigationMenuContent value="project">
            <NavigationMenuLink href="/docs/releases/">Release notes</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuViewport>
      </MotionProvider>
    </NavigationMenu>
  )
}
