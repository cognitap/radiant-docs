import { Field, NativeSelect } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

export function NativeSelectExample() {
  return (
    <Field
      label="Study phase"
      required
    >
      <NativeSelect
        name="phase"
        defaultValue=""
      >
        <option
          value=""
          disabled
        >
          Choose a phase
        </option>
        <option value="draft">Draft</option>
        <option value="recruiting">Recruiting</option>
        <option value="analysis">Analysis</option>
      </NativeSelect>
    </Field>
  )
}
