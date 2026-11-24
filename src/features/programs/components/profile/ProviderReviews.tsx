import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useBackdropDismiss } from '../../../../design-system/components/dialog/useBackdropDismiss'
import { Icon } from '../../../../design-system/components/icon/Icon'
import { Text } from '../../../../design-system/components/text/Text'
import { ParentReview, type ParentReviewData } from './ParentReview'
import collapseIcon from './assets/collapse-reviews.svg'
import styles from './ProviderReviews.module.css'

type ProviderReviewsProps = {
  reviews: readonly ParentReviewData[]
  expanded: boolean
  onExpandedChange: (expanded: boolean) => void
  controlAlignment?: 'start' | 'end'
  session?: 'guest' | 'member'
}

function keepFocusInside(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== 'Tab') return
  const controls = event.currentTarget.querySelectorAll<HTMLElement>('button:enabled, [tabindex="0"]')
  const first = controls[0]
  const last = controls[controls.length - 1]
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault()
    const next = event.shiftKey ? last : first
    next?.focus()
  }
}

export function ProviderReviews({
  reviews,
  expanded,
  onExpandedChange,
  controlAlignment = 'end',
  session = 'member',
}: ProviderReviewsProps) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const collapse = useRef<HTMLButtonElement>(null)
  const backdrop = useBackdropDismiss(() => onExpandedChange(false))
  const [openReviews, setOpenReviews] = useState<ReadonlySet<string>>(new Set())

  useLayoutEffect(() => {
    const element = dialog.current
    if (!expanded || !element) return
    const opener = document.activeElement
    const documentStyle = document.documentElement.style
    const overflowY = documentStyle.overflowY
    const gutter = documentStyle.scrollbarGutter
    if (window.innerWidth > document.documentElement.clientWidth) documentStyle.scrollbarGutter = 'stable'
    documentStyle.overflowY = 'hidden'
    element.showModal()
    element.scrollTop = 0
    collapse.current?.focus({ preventScroll: true })
    return () => {
      element.close()
      documentStyle.overflowY = overflowY
      documentStyle.scrollbarGutter = gutter
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [expanded])

  function renderReviews() {
    return (
      <div className={styles.list}>
        {reviews.map((review) => (
          <ParentReview
            key={review.id}
            review={review}
            expanded={openReviews.has(review.id)}
            onExpandedChange={(next) => setOpenReviews((current) => {
              const changed = new Set(current)
              if (next) changed.add(review.id)
              else changed.delete(review.id)
              return changed
            })}
          />
        ))}
      </div>
    )
  }

  return (
    <>
      <section className={styles.embedded} data-session={session} aria-labelledby={`${id}-embedded`} tabIndex={0}>
        <div className={styles.header} data-alignment={controlAlignment}>
          <Text as="h2" id={`${id}-embedded`} variant="body-l" weight="bold" className={styles.title}>Reviews by parents</Text>
          <button
            type="button"
            className={styles.toggle}
            aria-label="Expand reviews"
            aria-haspopup="dialog"
            aria-controls={`${id}-dialog`}
            onClick={() => onExpandedChange(true)}
          >
            <Icon name="expand" />
          </button>
        </div>
        {renderReviews()}
      </section>
      <dialog
        id={`${id}-dialog`}
        className={styles.dialog}
        ref={dialog}
        aria-labelledby={`${id}-expanded`}
        {...backdrop}
        onKeyDown={keepFocusInside}
        onCancel={(event) => {
          event.preventDefault()
          onExpandedChange(false)
        }}
      >
        <div className={styles.header}>
          <Text as="h2" id={`${id}-expanded`} variant="display-s" className={styles.title}>Reviews by parents</Text>
          <button ref={collapse} type="button" className={styles.toggle} aria-label="Collapse reviews" onClick={() => onExpandedChange(false)}>
            <img src={collapseIcon} alt="" />
          </button>
        </div>
        {expanded && renderReviews()}
      </dialog>
    </>
  )
}
