import type { ComponentProps } from 'react'
import { SelectField } from '../../../../design-system/components/select-field/SelectField'

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
].map((month) => ({ value: month, label: month }))

type BirthMonthSelectProps = Omit<ComponentProps<typeof SelectField>, 'label' | 'options' | 'appearance'> & {
  label?: string
}

export function BirthMonthSelect({ label = 'Birth month', placeholder = 'Select month', ...props }: BirthMonthSelectProps) {
  return <SelectField {...props} label={label} appearance="birthDate" options={months} placeholder={placeholder} />
}
