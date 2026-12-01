import { defineTheme, type ThemeDefinition } from '@cognitap/radiant'
import { themeDefinitions } from '@cognitap/radiant/examples'

const radiant = themeDefinitions.find(definition => definition.id === 'radiant')
if (!radiant?.tokens) throw new Error('The site theme builds on the Radiant preset.')

// The mark's graphite plates frame a peach light on one side and blue-violet on the other.
export const siteTheme = defineTheme({
  ...radiant,
  id: 'radiant-site',
  name: 'Radiant docs',
  tokens: {
    ...radiant.tokens,
    color: {
      surface: '#ffffff',
      foreground: '#24222c',
      mutedForeground: '#625e70',
      border: '#aba6b7',
      accent: '#a04423',
      accentForeground: '#ffffff',
      neutral: '#eeebf4',
      neutralForeground: '#36333f',
      warning: '#efc355',
      warningForeground: '#44300c',
      danger: '#b52c34',
      dangerForeground: '#ffffff',
      focus: '#514caa',
      placeholder: '#625e70',
      disabledBackground: '#eeebf4',
      disabledBorder: '#aba6b7',
      invalid: '#b52c34'
    },
    typography: {
      ...radiant.tokens.typography,
      family: "'Geist', ui-sans-serif, system-ui, sans-serif",
      labelWeight: 500,
      headingWeight: 500,
      letterSpacing: '-0.012em',
      roles: {
        'prose-body': { size: '1rem', fluidSize: '1rem', measure: '70ch' },
        'prose-lead': { size: '1.0625rem', fluidSize: '1.0625rem' },
        'prose-heading': { size: '1.375rem', fluidSize: '1.375rem' },
        'prose-subheading': { size: '1.125rem', fluidSize: '1.125rem' },
        code: { family: "'Geist Mono', ui-monospace, monospace" }
      },
      flow: { paragraph: '0.875em', headingBefore: '1.5em', headingAfter: '0.5em' }
    },
    control: {
      ...radiant.tokens.control,
      action: {
        fontWeight: 500,
        shadow: '0 1px 2px 0 rgb(36 34 43 / 0.08)',
        shadowPressed: '0 0 0 0 rgb(36 34 43 / 0)'
      },
      field: { shadow: '0 1px 1px 0 rgb(36 34 43 / 0.04)' },
      indicator: { thumbShadow: '0 1px 3px rgb(36 34 43 / 0.25)' },
      selected: {
        ...radiant.tokens.control?.selected,
        shadow: '0 1px 2px rgb(36 34 43 / 0.1), 0 0 0 1px rgb(36 34 43 / 0.06)'
      }
    },
    surface: {
      ...radiant.tokens.surface,
      canvas: '#f8f7fb'
    }
  },
  components: {
    link: { color: 'var(--rad-color-focus)' },
    navLink: {
      activeColor: 'var(--rad-color-accent)',
      activeBackground: 'color-mix(in oklab, var(--rad-color-accent) 10%, var(--rad-color-surface))'
    }
  },
  modes: {
    dark: {
      tokens: {
        color: {
          surface: '#1b1a23',
          foreground: '#f3f0f7',
          mutedForeground: '#b9b3c5',
          border: '#736c81',
          accent: '#ffa880',
          accentForeground: '#291910',
          neutral: '#2c2938',
          neutralForeground: '#eeeaf6',
          warning: '#efc355',
          warningForeground: '#352507',
          danger: '#ff9298',
          dangerForeground: '#3c111a',
          focus: '#b1acff',
          placeholder: '#b9b3c5',
          disabledBackground: '#2c2938',
          disabledBorder: '#736c81',
          invalid: '#ff9298'
        },
        surface: {
          canvas: '#141319',
          shadow: '0 1px 4px rgb(0 0 0 / 0.4)',
          overlayShadow: '0 20px 60px rgb(0 0 0 / 0.65)',
          backdrop: 'rgb(0 0 0 / 0.65)'
        }
      }
    }
  }
} satisfies ThemeDefinition)
