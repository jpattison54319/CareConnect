import { useEffect, useId, useRef, useState, type MouseEventHandler } from 'react'
import { IconButton } from '../../../design-system/components/button/Button'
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
  collapsible?: boolean
}

export function HeaderNavigation({ items, activeId, className = '', collapsible = false }: HeaderNavigationProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const button = trigger.current
    if (!open || !button) return

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }

    const observer = new ResizeObserver(() => {
      if (!button.getClientRects().length) setOpen(false)
    })
    observer.observe(button)
    document.addEventListener('pointerdown', dismissOutside)
    return () => {
      observer.disconnect()
      document.removeEventListener('pointerdown', dismissOutside)
    }
  }, [open])

  if (items.length === 0) return null

  function closeMenu() {
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  return (
    <nav
      ref={root}
      className={`${styles.navigation} ${className}`}
      data-collapsible={collapsible || undefined}
      aria-label="Primary navigation"
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (!open || event.key !== 'Escape') return
        event.preventDefault()
        event.stopPropagation()
        closeMenu()
      }}
    >
      {collapsible && (
        <IconButton
          ref={trigger}
          className={styles.trigger}
          size="compact"
          variant="secondary"
          icon={<span className={styles.menuIcon} />}
          label="Menu"
          aria-controls={id}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        />
      )}
      <ul id={id} className={styles.items} data-open={open || undefined}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              className={styles.link}
              data-appearance={item.appearance ?? item.id}
              href={item.href}
              aria-current={item.id === activeId ? 'page' : undefined}
              onClick={(event) => {
                if (open) closeMenu()
                item.onClick?.(event)
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
