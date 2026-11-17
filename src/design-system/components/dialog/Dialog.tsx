import { useId, useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { DialogHeader, type DialogVariant } from './DialogHeader'
import styles from './Dialog.module.css'

export type DialogCloseReason = 'closeButton' | 'escape' | 'outside'

export interface DialogProps {
  open: boolean
  onClose: (reason: DialogCloseReason) => void
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  variant?: DialogVariant
  dismissOnOutside?: boolean
  dismissOnEscape?: boolean
  closeLabel?: string
  className?: string
}

let scrollLocks = 0
let previousOverflowY = ''
let previousGutter = ''

function lockPageScroll() {
  const root = document.documentElement
  if (scrollLocks === 0) {
    previousOverflowY = root.style.overflowY
    previousGutter = root.style.scrollbarGutter
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable'
    root.style.overflowY = 'hidden'
  }
  scrollLocks += 1

  return () => {
    scrollLocks -= 1
    if (scrollLocks === 0) {
      root.style.overflowY = previousOverflowY
      root.style.scrollbarGutter = previousGutter
    }
  }
}

function wrapTabFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== 'Tab' || event.defaultPrevented) return

  const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
    'a[href], button, input, select, textarea, summary, iframe, [tabindex], [contenteditable="true"]',
  )).filter((element) => element.tabIndex >= 0
    && !element.matches(':disabled')
    && !element.closest('[inert]')
    && element.getClientRects().length > 0
    && getComputedStyle(element).visibility === 'visible')
  const first = controls[0]
  const last = controls.at(-1)
  const boundary = event.shiftKey ? first : last

  // Browsers with native modal inertness can still tab out to their chrome.
  if (event.target === boundary) {
    event.preventDefault()
    const next = event.shiftKey ? last : first
    next?.focus()
  }
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  variant = 'search',
  dismissOnOutside = variant !== 'confirmation',
  dismissOnEscape = true,
  closeLabel,
  className = '',
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const pointerStartedOutside = useRef(false)
  const titleId = useId()
  const descriptionId = useId()

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return

    const opener = document.activeElement
    dialog.showModal()
    const unlock = lockPageScroll()

    return () => {
      dialog.close()
      unlock()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [open])

  useLayoutEffect(() => {
    if (open) {
      dialogRef.current?.scrollTo(0, 0)
      closeButtonRef.current?.focus({ preventScroll: true })
    }
  }, [open, variant])

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${className}`}
      data-variant={variant}
      aria-labelledby={titleId}
      aria-describedby={description == null ? undefined : descriptionId}
      onKeyDown={wrapTabFocus}
      onCancel={(event) => {
        event.preventDefault()
        if (dismissOnEscape) onClose('escape')
      }}
      onPointerDown={(event) => {
        pointerStartedOutside.current = event.button === 0 && event.target === event.currentTarget
      }}
      onPointerCancel={() => {
        pointerStartedOutside.current = false
      }}
      onClick={(event) => {
        const startedOutside = pointerStartedOutside.current
        pointerStartedOutside.current = false
        if (!dismissOnOutside || !startedOutside || event.target !== event.currentTarget) return

        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX >= bounds.right
          || event.clientY < bounds.top || event.clientY >= bounds.bottom) {
          onClose('outside')
        }
      }}
    >
      <div className={styles.surface}>
        <DialogHeader
          title={title}
          titleId={titleId}
          description={description}
          descriptionId={descriptionId}
          variant={variant}
          onClose={() => onClose('closeButton')}
          closeLabel={closeLabel}
          closeButtonRef={closeButtonRef}
        />
        {children}
      </div>
    </dialog>
  )
}
