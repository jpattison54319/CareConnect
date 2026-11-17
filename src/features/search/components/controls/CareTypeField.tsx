import type { ComponentProps } from 'react'
import { SelectField } from '../../../../design-system/components/select-field/SelectField'

const careTypes = [
  { value: 'any', label: 'Any type' },
  { value: 'daycare-centers', label: 'Daycare Centers' },
  { value: 'in-home-daycare', label: 'In-Home Daycare' },
  { value: 'nanny-recurring-sitter', label: 'Nanny or Recurring Sitter' },
]

type CareTypeFieldProps = Omit<ComponentProps<typeof SelectField>, 'label' | 'options' | 'appearance'> & {
  label?: string
  appearance?: 'careType' | 'input'
}

export function CareTypeField({ label = 'Care type', ...props }: CareTypeFieldProps) {
  return <SelectField {...props} label={label} options={careTypes} />
}
