import { Field, Input, ThemeScope, defaultTheme } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'
import './foundation-example.css'

export function NestedScopes() {
  return (
    <ThemeScope
      style={{ '--rad-input-radius': '1.5rem' }}
      className="foundation-example foundation-scopes"
    >
      <ScopeField label="Outer scope" />
      <ThemeScope
        mode="dark"
        className="foundation-scope"
      >
        <ScopeField label="Dark mode only" />
      </ThemeScope>
      <ThemeScope
        theme={defaultTheme}
        className="foundation-scope"
      >
        <ScopeField label="Default theme reset" />
      </ThemeScope>
    </ThemeScope>
  )
}

function ScopeField({ label }: { label: string }) {
  return (
    <Field label={label}>
      <Input defaultValue="Sample text" />
    </Field>
  )
}
