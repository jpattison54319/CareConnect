import type { ComponentProps } from 'react'
import { Icon } from '../icon/Icon'
import styles from './ContextBackLink.module.css'

export type ContextBackLinkProps =
  | (ComponentProps<'a'> & { href: string })
  | (ComponentProps<'button'> & { href?: never })

export function ContextBackLink(props: ContextBackLinkProps) {
  const className = `${styles.link} ${props.className ?? ''}`
  const content = <>
    <Icon name="chevron" className={styles.chevron} />
    <span>{props.children}</span>
  </>

  return props.href !== undefined
    ? <a {...props} className={className}>{content}</a>
    : <button type="button" {...props} className={className}>{content}</button>
}
