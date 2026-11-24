import { useEffect, useId, useLayoutEffect, useRef, useState, type DragEvent, type PointerEvent } from 'react'
import { Button } from '../../../../design-system/components/button/Button'
import { RemoveConfirmation } from '../../../../design-system/components/dialog/RemoveConfirmation'
import { Icon } from '../../../../design-system/components/icon/Icon'
import { Text } from '../../../../design-system/components/text/Text'
import { TrackingDaycareCard } from './TrackingDaycareCard'
import type { TrackingCardData, TrackingColumnData, TrackingDestination } from './tracking-board-types'
import styles from './TrackingBoardLayout.module.css'

export type { TrackingCardData, TrackingColumnData, TrackingDestination } from './tracking-board-types'

export function BoardStatusCount({ count, compact = false }: { count: number; compact?: boolean }) {
  const label = `${count} ${count === 1 ? 'provider' : 'providers'}`
  return compact
    ? <Text variant="body-m" weight="medium" tone="inherit" aria-label={label} role="status" className={styles.count}>{count}</Text>
    : <Text variant="heading-3" tone="inherit" aria-label={label} role="status" className={styles.count}>{count}</Text>
}

export type TrackingColumnProps = {
  column: TrackingColumnData
  onOpenProfile: (id: string) => void
  onMove: (id: string, destination: string) => void
}

type BoardDrag = { id: string; source: string; target: string | null }

type InteractiveColumnProps = TrackingColumnProps & {
  destinations?: readonly TrackingDestination[]
  drag?: BoardDrag | null
  onDragStart?: (event: DragEvent<HTMLElement>, id: string, stage: string) => void
  onDragEnd?: () => void
  onTouchStart?: (event: PointerEvent<HTMLElement>, id: string, stage: string) => void
  onTarget?: (stage: string) => void
  onDrop?: (stage: string) => void
  onRequestRemoval?: (card: TrackingCardData) => void
}

export function TrackingColumn({
  column, onOpenProfile, onMove, destinations, drag, onDragStart, onDragEnd, onTouchStart, onTarget, onDrop, onRequestRemoval,
}: InteractiveColumnProps) {
  const heading = useId()
  return (
    <section
      className={styles.column}
      aria-labelledby={heading}
      data-tracking-stage={column.id}
      data-drop-target={drag?.target === column.id && drag.source !== column.id || undefined}
      onDragOver={(event) => {
        if (!drag || !onTarget) return
        onTarget(column.id)
        if (drag.source === column.id) return
        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'
      }}
      onDrop={(event) => {
        if (!drag || !onDrop) return
        event.preventDefault()
        onDrop(column.id)
      }}
    >
      <div className={styles.columnHead}>
        <Text id={heading} as="h2" variant="heading-3" tone="inherit">{column.label}</Text>
        <BoardStatusCount count={column.count ?? column.cards.length} compact={column.id === 'consideration'} />
      </div>
      {column.cards.length > 0 && (
        <ul className={styles.cards}>
          {column.cards.map(card => (
            <li key={card.id}>
              <TrackingDaycareCard
                card={card}
                onOpenProfile={onOpenProfile}
                onMove={onMove}
                destinations={destinations}
                moving={drag?.id === card.id}
                onRemove={onRequestRemoval && (() => onRequestRemoval(card))}
                onDragStart={onDragStart && ((event) => onDragStart(event, card.id, column.id))}
                onDragEnd={onDragEnd}
                onTouchStart={onTouchStart && ((event) => onTouchStart(event, card.id, column.id))}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export type TrackingBoardLayoutProps = {
  columns: readonly TrackingColumnData[]
  onAddDaycare: () => void
  onOpenProfile: (id: string) => void
  onMove: (id: string, destination: string) => void
  onRemove?: (id: string) => void
  title?: string
  className?: string
}

export function TrackingBoardLayout({
  columns, onAddDaycare, onOpenProfile, onMove, onRemove, title = 'My daycare tracking board', className = '',
}: TrackingBoardLayoutProps) {
  const grid = useRef<HTMLDivElement>(null)
  const movedCard = useRef<string | null>(null)
  const addButton = useRef<HTMLButtonElement>(null)
  const [pendingRemoval, setPendingRemoval] = useState<TrackingCardData | null>(null)
  const touchDrag = useRef<{ pointerId: number; x: number; y: number; frame: number } | null>(null)
  const [drag, setDrag] = useState<BoardDrag | null>(null)

  useLayoutEffect(() => {
    if (movedCard.current === null) return
    const card = grid.current?.querySelector<HTMLElement>(`[data-tracking-provider="${CSS.escape(movedCard.current)}"]`)
    card?.querySelector<HTMLElement>('select')?.focus()
    movedCard.current = null
  }, [columns])

  function move(id: string, destination: string) {
    movedCard.current = id
    onMove(id, destination)
  }

  useEffect(() => () => {
    if (touchDrag.current) cancelAnimationFrame(touchDrag.current.frame)
  }, [])

  function finishDrag(stage: string | null) {
    if (drag && stage && stage !== drag.source) move(drag.id, stage)
    if (touchDrag.current) cancelAnimationFrame(touchDrag.current.frame)
    touchDrag.current = null
    setDrag(null)
  }

  function stageAt(x: number, y: number) {
    const column = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-tracking-stage]')
    return column && grid.current?.contains(column) ? column.dataset.trackingStage ?? null : null
  }

  function updateTarget(target: string | null) {
    setDrag((current) => current && current.target !== target ? { ...current, target } : current)
  }

  function followTouch() {
    const touch = touchDrag.current
    if (!touch) return
    const top = grid.current?.closest('main')?.parentElement?.querySelector('header')?.getBoundingClientRect().bottom ?? 0
    const bottom = window.visualViewport?.height ?? window.innerHeight
    const towardTop = Math.min(28, Math.max(0, top + 52 - touch.y) / 2)
    const towardBottom = Math.min(28, Math.max(0, touch.y - bottom + 52) / 2)
    if (towardTop || towardBottom) {
      window.scrollBy(0, towardBottom - towardTop)
      updateTarget(stageAt(touch.x, touch.y))
    }
    touch.frame = requestAnimationFrame(followTouch)
  }

  return (
    <div className={`${styles.board} ${className}`}>
      <header className={styles.intro}>
        <div className={styles.introCopy}>
          <Text as="h1" variant="display-l" tone="inherit" className={styles.title} tabIndex={-1}>{title}</Text>
          <Text as="p" variant="body-l" tone="inherit" className={styles.description}>
            Keep track of your options as your search progresses.
          </Text>
          <Text as="p" variant="body-m" tone="inherit" className={styles.instruction}>
            Drag cards
          </Text>
        </div>
        <Button ref={addButton} variant="primary" leadingIcon={<Icon name="add-inverse" />} onClick={onAddDaycare}>Add a daycare</Button>
      </header>
      <div
        className={styles.columns}
        ref={grid}
        onDragLeave={(event) => {
          if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
            setDrag((current) => current && { ...current, target: null })
          }
        }}
        onPointerMove={(event) => {
          const touch = touchDrag.current
          if (touch?.pointerId !== event.pointerId) return
          touch.x = event.clientX
          touch.y = event.clientY
          updateTarget(stageAt(touch.x, touch.y))
        }}
        onPointerUp={(event) => {
          if (touchDrag.current?.pointerId === event.pointerId) finishDrag(stageAt(event.clientX, event.clientY))
        }}
        onLostPointerCapture={(event) => {
          if (touchDrag.current?.pointerId === event.pointerId) finishDrag(null)
        }}
      >
        {columns.map(column => <TrackingColumn
          key={column.id}
          column={column}
          destinations={columns.filter(({ id }) => id !== column.id)}
          onOpenProfile={onOpenProfile}
          onMove={move}
          drag={drag}
          onDragStart={(event, id, source) => {
            if ((event.target as HTMLElement).closest('select')) {
              event.preventDefault()
              return
            }
            event.dataTransfer.setData('text/plain', id)
            event.dataTransfer.effectAllowed = 'move'
            setDrag({ id, source, target: null })
          }}
          onDragEnd={() => setDrag(null)}
          onTouchStart={(event, id, source) => {
            if (event.pointerType === 'mouse' || !event.isPrimary) return
            grid.current?.setPointerCapture(event.pointerId)
            touchDrag.current = {
              pointerId: event.pointerId,
              x: event.clientX,
              y: event.clientY,
              frame: requestAnimationFrame(followTouch),
            }
            setDrag({ id, source, target: null })
          }}
          onTarget={updateTarget}
          onDrop={finishDrag}
          onRequestRemoval={onRemove && setPendingRemoval}
        />)}
      </div>
      {pendingRemoval && (
        <RemoveConfirmation
          title="Are you sure you want to remove this daycare?"
          description={`${pendingRemoval.name} will be removed from your board.`}
          onCancel={() => setPendingRemoval(null)}
          onConfirm={() => {
            onRemove?.(pendingRemoval.id)
            setPendingRemoval(null)
            requestAnimationFrame(() => addButton.current?.focus())
          }}
        />
      )}
    </div>
  )
}
