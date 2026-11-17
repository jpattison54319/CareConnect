import { useId, useLayoutEffect, useRef } from 'react'
import { Button } from '../../../../design-system/components/button/Button'
import { Icon } from '../../../../design-system/components/icon/Icon'
import { Text } from '../../../../design-system/components/text/Text'
import { TrackingDaycareCard } from './TrackingDaycareCard'
import type { TrackingColumnData } from './tracking-board-types'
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

export function TrackingColumn({ column, onOpenProfile, onMove }: TrackingColumnProps) {
  const heading = useId()
  return (
    <section className={styles.column} aria-labelledby={heading} data-tracking-stage={column.id}>
      <div className={styles.columnHead}>
        <Text id={heading} as="h2" variant="heading-3" tone="inherit">{column.label}</Text>
        <BoardStatusCount count={column.count ?? column.cards.length} compact={column.id === 'consideration'} />
      </div>
      {column.cards.length > 0 && (
        <ul className={styles.cards}>
          {column.cards.map(card => (
            <li key={card.id}>
              <TrackingDaycareCard card={card} onOpenProfile={onOpenProfile} onMove={onMove} />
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
  title?: string
  className?: string
}

export function TrackingBoardLayout({
  columns, onAddDaycare, onOpenProfile, onMove, title = 'My daycare tracking board', className = '',
}: TrackingBoardLayoutProps) {
  const grid = useRef<HTMLDivElement>(null)
  const movedCard = useRef<string | null>(null)

  useLayoutEffect(() => {
    if (movedCard.current === null) return
    const card = grid.current?.querySelector<HTMLElement>(`[data-tracking-provider="${CSS.escape(movedCard.current)}"]`)
    card?.querySelector('button')?.focus()
    movedCard.current = null
  }, [columns])

  function move(id: string, destination: string) {
    movedCard.current = id
    onMove(id, destination)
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
            Move cards between stages as you make decisions.
          </Text>
        </div>
        <Button variant="primary" leadingIcon={<Icon name="add-inverse" />} onClick={onAddDaycare}>Add daycare</Button>
      </header>
      <div className={styles.columns} ref={grid}>
        {columns.map(column => <TrackingColumn key={column.id} column={column} onOpenProfile={onOpenProfile} onMove={move} />)}
      </div>
    </div>
  )
}
