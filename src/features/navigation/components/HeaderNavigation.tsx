import type { MouseEventHandler } from 'react'
import styles from './HeaderNavigation.module.css'

export interface HeaderNavigationItem {
  id: string
  label: string
  href: string
  appearance?: 'matches' | 'board' | 'find'
  onClick?: MouseEventHandler<HTMLAnchorElement>
}

export interface HeaderNavigationProps {
  items: readonly HeaderNavigationItem[]
  activeId?: string
  className?: string
}

export function HeaderNavigation({ items, activeId, className = '' }: HeaderNavigationProps) {
  if (items.length === 0) return null

  return (
    <nav className={className} aria-label="Primary navigation">
      <ul className={styles.items}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              className={styles.link}
              data-appearance={item.appearance ?? item.id}
              href={item.href}
              aria-current={item.id === activeId ? 'page' : undefined}
              onClick={item.onClick}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
