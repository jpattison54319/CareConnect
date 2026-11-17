import type { ComponentProps, ReactNode } from 'react'
import styles from './OptionGroup.module.css'

type OptionProps = Omit<ComponentProps<'input'>, 'children' | 'type'> & {
  label: ReactNode
  type?: 'radio' | 'checkbox'
}

export function Option({ label, type = 'radio', className = '', ...props }: OptionProps) {
  return (
    <label className={`${styles.option} ${className}`}>
      <input {...props} className={styles.input} type={type} />
      <span className={styles.surface}>{label}</span>
    </label>
  )
}
