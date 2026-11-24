import { TextField, type InputFieldProps } from '../../../../design-system/components/text-field/TextField'
import styles from './ZipCodeField.module.css'

type ZipCodeFieldProps = Omit<InputFieldProps, 'label' | 'value' | 'defaultValue' | 'onChange' | 'type' | 'fieldClassName'> & {
  label?: string
  value: string
  onValueChange: (value: string) => void
  appearance?: 'standalone' | 'hero' | 'hero-guest' | 'input' | 'from'
}

export function ZipCodeField({
  label,
  value,
  onValueChange,
  appearance = 'standalone',
  labelHidden,
  placeholder,
  className = '',
  ...props
}: ZipCodeFieldProps) {
  const standalone = appearance === 'standalone'
  const hero = appearance === 'hero' || appearance === 'hero-guest'
  const fieldLabel = label ?? (hero ? 'Zip Code' : 'Zip code')

  return (
    <TextField
      {...props}
      label={fieldLabel}
      labelHidden={labelHidden ?? standalone}
      type="text"
      inputMode="numeric"
      autoComplete="postal-code"
      pattern="[0-9]{5}"
      maxLength={5}
      value={value}
      placeholder={placeholder ?? (standalone ? fieldLabel : 'Enter your zip code')}
      onChange={(event) => onValueChange(event.target.value)}
      fieldClassName={`${styles[appearance]} ${className}`}
    />
  )
}
