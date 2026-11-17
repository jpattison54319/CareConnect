import { useId, type ReactNode } from 'react'
import styles from './FormField.module.css'

type FieldControl = {
  id: string
  'aria-describedby'?: string
}

type FormFieldProps = {
  label: ReactNode
  id?: string
  labelHidden?: boolean
  description?: ReactNode
  describedBy?: string
  className?: string
  children: (control: FieldControl) => ReactNode
}

export function FormField({
  label,
  id,
  labelHidden,
  description,
  describedBy,
  className = '',
  children,
}: FormFieldProps) {
  const generatedId = useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? `${controlId}-description` : undefined
  const control = {
    id: controlId,
    'aria-describedby': [describedBy, descriptionId].filter(Boolean).join(' ') || undefined,
  }

  return (
    <div className={`${styles.field} ${className}`}>
      <label id={`${controlId}-label`} className={labelHidden ? styles.hiddenLabel : styles.label} htmlFor={controlId}>
        {label}
      </label>
      {children(control)}
      {descriptionId && <div id={descriptionId} className={styles.description}>{description}</div>}
    </div>
  )
}
