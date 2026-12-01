'use client'

import { createContext, useContext, useRef, useState, type ReactNode } from 'react'
import {
  Field,
  NativeSelect,
  Popover,
  PopoverContent,
  PopoverTrigger,
  ThemeScope,
  type ThemeMode
} from '@cognitap/radiant'
import { themes } from '@cognitap/radiant/examples'
import { MotionProvider } from '@cognitap/radiant/motion/react'
import { useHydrated } from '@/examples/profile/useHydrated'
import { siteTheme } from '@/lib/site-theme'

type Preferences = {
  appearance: ThemeMode
  preset: string
  previewMode: 'site' | 'light' | 'dark'
}

const previewThemes = [siteTheme, ...themes]
const defaults: Preferences = { appearance: 'system', preset: siteTheme.id, previewMode: 'site' }
const storageKey = 'radiant-docs-preferences'
const Context = createContext<{
  preferences: Preferences
  update: (next: Preferences) => void
} | null>(null)

function usePreferences() {
  const value = useContext(Context)
  if (!value) throw new Error('Documentation preferences need SiteTheme.')
  return value
}

export function usePreviewTheme() {
  const { preferences } = usePreferences()
  return {
    theme: previewThemes.find(theme => theme.id === preferences.preset) ?? siteTheme,
    mode: preferences.previewMode === 'site' ? undefined : preferences.previewMode
  }
}

function readPreferences(): Preferences {
  if (typeof window === 'undefined') return defaults
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (!saved) return defaults
    return {
      appearance: ['light', 'dark'].includes(saved.appearance) ? saved.appearance : 'system',
      preset: previewThemes.find(theme => theme.id === saved.preset)?.id ?? defaults.preset,
      previewMode: ['light', 'dark'].includes(saved.previewMode) ? saved.previewMode : 'site'
    }
  } catch {
    return defaults
  }
}

export function SiteTheme({ children }: { children: ReactNode }) {
  const [saved, setPreferences] = useState(readPreferences)
  const preferences = useHydrated() ? saved : defaults

  function update(next: Preferences) {
    setPreferences(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      /* Keep the session choice. */
    }
  }

  return (
    <Context.Provider value={{ preferences, update }}>
      <ThemeScope
        theme={siteTheme}
        mode={preferences.appearance}
        className="site-theme"
        data-docs-mode={preferences.appearance}
      >
        <MotionProvider>{children}</MotionProvider>
      </ThemeScope>
    </Context.Provider>
  )
}

export function AppearanceControl({ previews = false }: { previews?: boolean }) {
  const { preferences, update } = usePreferences()
  const first = useRef<HTMLSelectElement>(null)
  return (
    <Popover>
      <PopoverTrigger
        tone="neutral"
        variant="ghost"
        controlSize="small"
        aria-label="Display settings"
        title="Display settings"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          width="18"
          height="18"
        >
          <circle
            cx="12"
            cy="12"
            r="8"
          />
          <path
            d="M12 4a8 8 0 0 1 0 16z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
        <span className="settings-label">Display</span>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="display-settings"
        aria-label="Display settings"
        initialFocusRef={first}
      >
        <Field label="Site appearance">
          <NativeSelect
            ref={first}
            value={preferences.appearance}
            onChange={event =>
              update({ ...preferences, appearance: event.target.value as ThemeMode })
            }
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </NativeSelect>
        </Field>
        {previews && (
          <>
            <Field label="Preview theme">
              <NativeSelect
                value={preferences.preset}
                onChange={event => update({ ...preferences, preset: event.target.value })}
              >
                {previewThemes.map(theme => (
                  <option
                    key={theme.id}
                    value={theme.id}
                  >
                    {theme.name}
                  </option>
                ))}
              </NativeSelect>
            </Field>
            <Field label="Preview mode">
              <NativeSelect
                value={preferences.previewMode}
                onChange={event =>
                  update({
                    ...preferences,
                    previewMode: event.target.value as Preferences['previewMode']
                  })
                }
              >
                <option value="site">Match site</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </NativeSelect>
            </Field>
          </>
        )}
      </PopoverContent>
    </Popover>
  )
}
