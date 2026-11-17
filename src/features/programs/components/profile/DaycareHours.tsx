import { useEffect, useId, useLayoutEffect, useRef } from 'react'
import { Icon } from '../../../../design-system/components/icon/Icon'
import { Text } from '../../../../design-system/components/text/Text'
import styles from './DaycareHours.module.css'

type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'
export type WeeklyHours = readonly { day: Day; hours: string }[]

type DaycareHoursProps = {
  today: string
  week: WeeklyHours
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DaycareHours({ today, week, open, onOpenChange }: DaycareHoursProps) {
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const popup = useRef<HTMLElement>(null)
  const id = useId()

  useLayoutEffect(() => {
    if (!open) return
    const viewport = window.visualViewport

    function keepInsideViewport() {
      const panel = popup.current
      const bounds = root.current?.getBoundingClientRect()
      if (!panel || !bounds) return

      const viewportLeft = viewport?.offsetLeft ?? 0
      const viewportTop = viewport?.offsetTop ?? 0
      const viewportRight = viewportLeft + (viewport?.width ?? document.documentElement.clientWidth)
      const viewportBottom = viewportTop + (viewport?.height ?? window.innerHeight)
      const left = Math.max(viewportLeft + 12, Math.min(bounds.left, viewportRight - panel.offsetWidth - 12))
      const fullHeight = panel.scrollHeight + panel.offsetHeight - panel.clientHeight
      const above = bounds.top - viewportTop - 18
      const below = viewportBottom - bounds.bottom - 18
      const placeAbove = below < fullHeight && above > below

      panel.style.translate = `${left - bounds.left}px`
      panel.style.maxBlockSize = `${Math.max(1, Math.floor(placeAbove ? above : below))}px`
      panel.dataset.placement = placeAbove ? 'above' : 'below'
    }

    keepInsideViewport()
    window.addEventListener('scroll', keepInsideViewport, true)
    window.addEventListener('resize', keepInsideViewport)
    viewport?.addEventListener('resize', keepInsideViewport)
    viewport?.addEventListener('scroll', keepInsideViewport)
    return () => {
      window.removeEventListener('scroll', keepInsideViewport, true)
      window.removeEventListener('resize', keepInsideViewport)
      viewport?.removeEventListener('resize', keepInsideViewport)
      viewport?.removeEventListener('scroll', keepInsideViewport)
    }
  }, [open, today, week])

  useEffect(() => {
    if (!open) return
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) onOpenChange(false)
    }
    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [onOpenChange, open])

  return (
    <div
      className={styles.hours}
      ref={root}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) onOpenChange(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault()
          event.stopPropagation()
          trigger.current?.focus({ preventScroll: true })
          onOpenChange(false)
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => onOpenChange(!open)}
      >
        <span className={styles.today}>
          <Icon name="clock" />
          <span>Today · {today}</span>
        </span>
        <Icon name={open ? 'hours-collapse' : 'hours-expand'} />
      </button>
      {open && (
        <section className={styles.popover} id={id} aria-labelledby={`${id}-heading`} ref={popup} tabIndex={0}>
          <Text as="h3" variant="body-s" weight="semibold" id={`${id}-heading`} className={styles.title}>Weekly hours</Text>
          <dl className={styles.week}>
            {week.map(({ day, hours }) => (
              <div key={day} className={styles.day}>
                <dt>{day}</dt>
                <dd>{hours}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  )
}
