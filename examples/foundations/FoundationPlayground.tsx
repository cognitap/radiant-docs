'use client'

import { Checkbox } from '@cognitap/radiant'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import { DemoControls, DemoPreview } from '@/components/demo/DemoFrame'
import { garden, gardenWithButtonCorners } from './garden'

const FollowButton = dynamic(() => import('./FollowButton').then(module => module.FollowButton))
const ThemeExample = dynamic(() => import('./ThemeExample').then(module => module.ThemeExample))
const NestedScopes = dynamic(() => import('./NestedScopes').then(module => module.NestedScopes))

export type FoundationKind = 'setup' | 'presets' | 'authoring' | 'scopes'

export function FoundationPlayground({ kind }: { kind: FoundationKind }) {
  const [buttonCorners, setButtonCorners] = useState(false)
  return (
    <>
      {kind !== 'setup' && (
        <DemoControls themePicker={kind !== 'authoring'}>
          {kind === 'authoring' && (
            <Checkbox
              label="Button-only corners"
              checked={buttonCorners}
              onChange={event => setButtonCorners(event.target.checked)}
            />
          )}
        </DemoControls>
      )}
      <DemoPreview>
        {kind === 'setup' ? (
          <FollowButton />
        ) : kind === 'scopes' ? (
          <NestedScopes />
        ) : (
          <ThemeExample
            theme={
              kind === 'authoring' ? (buttonCorners ? gardenWithButtonCorners : garden) : undefined
            }
          />
        )}
      </DemoPreview>
    </>
  )
}
