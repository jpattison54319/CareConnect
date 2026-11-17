import { useId, type ComponentProps } from 'react'
import styles from './TextField.module.css'

type TextFieldProps = ComponentProps<'input'> & { label: string }

export function TextField({ label, id, className = '', ...props }: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={styles.field}>
      <label htmlFor={inputId}>{label}</label>
      <input {...props} id={inputId} className={`${styles.input} ${className}`} />
    </div>
  )
}
