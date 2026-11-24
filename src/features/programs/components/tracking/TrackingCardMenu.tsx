import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { IconButton } from '../../../../design-system/components/button/Button'
import styles from './TrackingCardMenu.module.css'

type TrackingCardMenuProps = {
  providerName: string
  onView: () => void
  onRemove: () => void
}

export function TrackingCardMenu({ providerName, onView, onRemove }: TrackingCardMenuProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  useLayoutEffect(() => {
    const menu = panel.current
    if (!open || !menu) return

    function keepVisible() {
      if (!menu) return
      menu.dataset.placeAbove = ''
      const anchor = trigger.current?.getBoundingClientRect()
      const view = window.visualViewport
      const bottom = (view?.offsetTop ?? 0) + (view?.height ?? window.innerHeight)
      if (anchor && anchor.bottom + menu.offsetHeight + 8 > bottom && anchor.top > menu.offsetHeight + 8) {
        menu.dataset.placeAbove = 'true'
      }
    }
    keepVisible()
    window.addEventListener('resize', keepVisible)
    window.addEventListener('scroll', keepVisible, { passive: true })
    return () => {
      window.removeEventListener('resize', keepVisible)
      window.removeEventListener('scroll', keepVisible)
    }
  }, [open])

  function closeWithFocus(action?: () => void) {
    setOpen(false)
    trigger.current?.focus()
    action?.()
  }

  return (
    <div
      className={styles.menu}
      ref={root}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          closeWithFocus()
        }
      }}
    >
      <IconButton
        ref={trigger}
        label={`More options for ${providerName}`}
        icon={<span className={styles.dots}>â‹¯</span>}
        variant="tertiary"
        className={styles.trigger}
        aria-controls={open ? id : undefined}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div className={styles.panel} id={id} ref={panel} role="group" aria-label={`Options for ${providerName}`}>
          <button type="button" onClick={() => closeWithFocus(onView)}>View provider</button>
          <button type="button" onClick={() => closeWithFocus(onRemove)}>Remove from board</button>
        </div>
      )}
    </div>
  )
}
