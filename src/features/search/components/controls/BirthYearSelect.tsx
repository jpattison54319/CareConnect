import type { ComponentProps } from 'react'
import { SelectField } from '../../../../design-system/components/select-field/SelectField'

const years = Array.from({ length: 12 }, (_, index) => {
  const year = String(2026 - index)
  return { value: year, label: year }
})

type BirthYearSelectProps = Omit<ComponentProps<typeof SelectField>, 'label' | 'options' | 'appearance'> & {
  label?: string
}

export function BirthYearSelect({ label = 'Birth year', placeholder = 'Select year', ...props }: BirthYearSelectProps) {
  return <SelectField {...props} label={label} appearance="birthDate" options={years} placeholder={placeholder} />
}
