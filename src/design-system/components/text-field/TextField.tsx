import type { ComponentProps, ReactNode } from 'react'
import { FormField } from '../form-field/FormField'
import styles from './TextField.module.css'

type FieldProps = {
  label: string
  labelHidden?: boolean
  description?: ReactNode
  fieldClassName?: string
}

export type InputFieldProps = ComponentProps<'input'> & FieldProps & { multiline?: false }
type MultilineFieldProps = ComponentProps<'textarea'> & FieldProps & { multiline: true }
type TextFieldProps = InputFieldProps | MultilineFieldProps

export function TextField({
  label,
  id,
  labelHidden,
  description,
  fieldClassName,
  className = '',
  placeholder = ' ',
  'aria-describedby': describedBy,
  ...props
}: TextFieldProps) {
  const inputClassName = `${styles.input} ${className}`

  return (
    <FormField
      label={label}
      id={id}
      labelHidden={labelHidden}
      description={description}
      describedBy={describedBy}
      className={fieldClassName}
    >
      {(control) => {
        if (props.multiline) {
          const { multiline, ...textareaProps } = props
          return <textarea rows={Number(multiline)} {...textareaProps} {...control} placeholder={placeholder} className={`${inputClassName} ${styles.multiline}`} />
        }
        const inputProps = { ...props }
        delete inputProps.multiline
        return <input {...inputProps} {...control} placeholder={placeholder} className={inputClassName} />
      }}
    </FormField>
  )
}
