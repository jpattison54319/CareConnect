import { useId, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import styles from './Tabs.module.css'

export type TabProps = ComponentProps<'button'> & {
  selected?: boolean
}

export function Tab({ className = '', selected = false, ...props }: TabProps) {
  return (
    <button
      {...props}
      type="button"
      role="tab"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      className={`${styles.tab} ${className}`}
    />
  )
}

export interface TabItem {
  id: string
  label: ReactNode
  accessibleLabel?: string
  panel: ReactNode
  disabled?: boolean
}

export interface TabGroupProps {
  label: string
  items: readonly TabItem[]
  activeId: string
  onChange: (id: string) => void
  className?: string
}

function moveTabFocus(event: KeyboardEvent<HTMLDivElement>) {
  if (!(event.target instanceof HTMLButtonElement) || event.altKey || event.ctrlKey || event.metaKey) {
    return
  }

  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:enabled'))
  const current = tabs.indexOf(event.target)
  if (current === -1) return

  const right = event.currentTarget.matches(':dir(rtl)') ? -1 : 1
  let next: number

  switch (event.key) {
    case 'ArrowRight':
      next = (current + right + tabs.length) % tabs.length
      break
    case 'ArrowLeft':
      next = (current - right + tabs.length) % tabs.length
      break
    case 'Home':
      next = 0
      break
    case 'End':
      next = tabs.length - 1
      break
    default:
      return
  }

  event.preventDefault()
  tabs[next].focus()
  if (next !== current) tabs[next].click()
}

export function TabGroup({ activeId, items, label, onChange, className = '' }: TabGroupProps) {
  const groupId = useId()
  const active = items.find((item) => item.id === activeId && !item.disabled)
    ?? items.find((item) => !item.disabled)

  return (
    <div className={className}>
      <div className={styles.tablist} role="tablist" aria-label={label} onKeyDown={moveTabFocus}>
        {items.map((item, index) => (
          <Tab
            key={item.id}
            id={`${groupId}-tab-${index}`}
            aria-controls={`${groupId}-panel-${index}`}
            aria-label={item.accessibleLabel}
            disabled={item.disabled}
            selected={item === active}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </Tab>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          id={`${groupId}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${groupId}-tab-${index}`}
          hidden={item !== active}
          tabIndex={item === active ? 0 : undefined}
          className={styles.panel}
        >
          {item.panel}
        </div>
      ))}
    </div>
  )
}
