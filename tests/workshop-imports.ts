import type { ThemeSectionExport } from '@cognitap/radiant'
import type { Configuration, ImportData } from '../examples/workshop/workshop-handoff.ts'

export function configurationOf(value: ImportData): Configuration {
  if (value.kind !== 'radiant-workshop') throw new TypeError('Expected a workshop configuration.')
  return value
}

export function sectionsOf(value: ImportData): ThemeSectionExport {
  if (value.kind !== 'radiant-theme-sections') throw new TypeError('Expected theme sections.')
  return value
}
