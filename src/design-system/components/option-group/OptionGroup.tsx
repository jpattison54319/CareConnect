import { useId, type ReactNode } from 'react'
import { Option } from './Option'
import styles from './OptionGroup.module.css'

type Choice = {
  value: string
  label: ReactNode
  disabled?: boolean
  className?: string
}

type CommonOptionGroupProps = {
  label: ReactNode
  name?: string
  options: readonly Choice[]
  disabled?: boolean
  labelHidden?: boolean
  error?: string
  className?: string
}

type OptionGroupProps = CommonOptionGroupProps & (
  { multiple?: false; value: string; onValueChange: (value: string) => void; required?: boolean }
  | { multiple: true; value: readonly string[]; onValueChange: (value: string[]) => void; required?: never }
)

export function OptionGroup({ name, options, label, disabled, labelHidden, error, className = '', ...selection }: OptionGroupProps) {
  const generatedName = useId()
  const errorId = generatedName + '-error'

  return (
    <fieldset disabled={disabled} className={`${styles.group} ${className}`}>
      <legend className={labelHidden ? styles.hidden : styles.legend}>{label}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <Option
            key={option.value}
            className={option.className}
            type={selection.multiple ? 'checkbox' : 'radio'}
            name={name ?? generatedName}
            value={option.value}
            label={option.label}
            disabled={option.disabled}
            checked={selection.multiple ? selection.value.includes(option.value) : selection.value === option.value}
            aria-invalid={!!error || undefined}
            aria-describedby={error ? errorId : undefined}
            required={!selection.multiple && selection.required}
            onChange={(event) => {
              if (!selection.multiple) {
                selection.onValueChange(option.value)
              } else if (event.target.checked) {
                selection.onValueChange([...selection.value, option.value])
              } else {
                selection.onValueChange(selection.value.filter((item) => item !== option.value))
              }
            }}
          />
        ))}
      </div>
      {error && <p className={styles.error} id={errorId} role="alert">{error}</p>}
    </fieldset>
  )
}
