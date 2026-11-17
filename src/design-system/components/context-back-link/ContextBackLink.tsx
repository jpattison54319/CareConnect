import type { ComponentProps, ReactNode } from 'react'
import { Icon } from '../icon/Icon'
import styles from './ContextBackLink.module.css'

export type ContextBackLinkProps = ComponentProps<'a'> & {
  href: string
  children: ReactNode
  variant?: 'results' | 'profile' | 'comparison'
}

export function ContextBackLink({
  children,
  className = '',
  variant = 'results',
  ...props
}: ContextBackLinkProps) {
  return (
    <a {...props} className={`${styles.link} ${styles[variant]} ${className}`}>
      {variant === 'profile' ? <Icon name="chevron" className={styles.chevron} /> : <span aria-hidden="true">{'< '}</span>}
      {children}
    </a>
  )
}
