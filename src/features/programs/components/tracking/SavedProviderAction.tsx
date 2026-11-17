import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Icon } from '../../../../design-system/components/icon/Icon'
import { Text } from '../../../../design-system/components/text/Text'
import check from './assets/saved-check.svg'
import menuIndicator from './assets/saved-menu-indicator.svg'
import styles from './SavedProviderAction.module.css'

export type SavedProviderActionProps = {
  providerId: string
  saved: boolean
  onSave: (id: string) => void
  onViewBoard: (id: string) => void
  onRemove: (id: string) => void
  className?: string
}

export function SavedProviderAction({
  providerId, saved, onSave, onViewBoard, onRemove, className = '',
}: SavedProviderActionProps) {
  const [openFor, setOpenFor] = useState<string | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const open = saved && openFor === providerId

  useLayoutEffect(() => {
    const panel = menu.current
    if (!open || !panel) return

    const keepMenuInView = () => {
      panel.style.translate = ''
      const { left, right } = panel.getBoundingClientRect()
      const edge = document.documentElement.clientWidth - 8
      const offset = left < 8 ? 8 - left : Math.min(0, edge - right)
      if (offset !== 0) panel.style.translate = `${offset}px`
    }

    keepMenuInView()
    window.addEventListener('resize', keepMenuInView)
    return () => window.removeEventListener('resize', keepMenuInView)
  }, [open])

  useEffect(() => {
    if (!open) return

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpenFor(null)
    }

    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [open])

  function dismissAndFocus() {
    setOpenFor(null)
    trigger.current?.focus()
  }

  return (
    <div
      ref={root}
      className={`${styles.action} ${className}`}
      data-board-action={open ? 'menu-open' : saved ? 'saved' : 'not-saved'}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          event.stopPropagation()
          dismissAndFocus()
        }
      }}
      onBlur={event => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) setOpenFor(null)
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        aria-expanded={saved ? open : undefined}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
          if (saved) setOpenFor(open ? null : providerId)
          else {
            setOpenFor(null)
            onSave(providerId)
          }
        }}
      >
        {saved ? <img src={check} alt="" width={16} height={16} /> : <Icon name="card-add" />}
        <Text variant="body-m" weight="medium" tone="inherit">{saved ? 'On your board' : 'Add to board'}</Text>
        {saved && <img src={menuIndicator} alt="" width={16} height={16} />}
      </button>
      {open && (
        <div className={styles.menu} id={menuId} ref={menu} role="group" aria-label="Saved provider actions">
          <button type="button" onClick={() => { dismissAndFocus(); onViewBoard(providerId) }}>
            <Text variant="body-s" weight="medium">View on my board</Text>
          </button>
          <button type="button" onClick={() => { dismissAndFocus(); onRemove(providerId) }}>
            <Text variant="body-s" weight="medium">Remove from board</Text>
          </button>
        </div>
      )}
    </div>
  )
}
