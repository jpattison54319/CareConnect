import type { ComponentProps, ReactNode } from 'react'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'

export type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant
  size?: 'standard' | 'compact'
  leadingIcon?: ReactNode
}

export function Button({
  className = '',
  type = 'button',
  variant = 'secondary',
  size = 'standard',
  leadingIcon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
    >
      {leadingIcon != null && <span className={styles.icon} aria-hidden="true">{leadingIcon}</span>}
      {children}
    </button>
  )
}

export type IconButtonProps = Omit<ButtonProps, 'children' | 'leadingIcon' | 'aria-label' | 'aria-labelledby'> & {
  label: string
  icon: ReactNode
}

export function IconButton({ className = '', icon, label, ...props }: IconButtonProps) {
  return (
    <Button {...props} className={`${styles.iconOnly} ${className}`} aria-label={label}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
    </Button>
  )
}
