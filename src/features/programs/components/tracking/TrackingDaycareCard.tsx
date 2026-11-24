import type { DragEvent, PointerEvent } from 'react'
import { Text } from '../../../../design-system/components/text/Text'
import { TrackingCardMenu } from './TrackingCardMenu'
import { TrackingMoveActions } from './TrackingMoveActions'
import type { TrackingCardData, TrackingDestination } from './tracking-board-types'
import styles from './TrackingDaycareCard.module.css'

export type TrackingDaycareCardProps = {
  card: TrackingCardData
  onOpenProfile: (id: string) => void
  onMove: (id: string, destination: string) => void
  destinations?: readonly TrackingDestination[]
  onDragStart?: (event: DragEvent<HTMLElement>) => void
  onDragEnd?: () => void
  onTouchStart?: (event: PointerEvent<HTMLElement>) => void
  moving?: boolean
  onRemove?: () => void
}

export function TrackingDaycareCard({
  card, onOpenProfile, onMove, destinations, onDragStart, onDragEnd, onTouchStart, moving, onRemove,
}: TrackingDaycareCardProps) {
  const hasExampleMoves = !destinations && (card.back || card.forward)

  return (
    <article
      className={styles.card}
      data-tracking-provider={card.id}
      data-appearance={card.appearance ?? 'standard'}
      data-moving={moving || undefined}
      draggable={!!onDragStart}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <div className={styles.cardHead}>
        <h3 className={styles.heading}>
          <button type="button" className={styles.profile} onClick={() => onOpenProfile(card.id)}>
            <Text variant="body-m" weight="bold" tone="inherit">{card.name}</Text>
          </button>
        </h3>
        <div className={styles.cardActions}>
          {onTouchStart && <span className={styles.grip} aria-hidden="true" onPointerDown={onTouchStart} />}
          {onRemove && <TrackingCardMenu providerName={card.name} onView={() => onOpenProfile(card.id)} onRemove={onRemove} />}
        </div>
      </div>
      <Text as="p" variant="body-s" tone="muted" className={styles.place}>
        {card.location}{card.matchText && <>{' · '}<br />{card.matchText}</>}
      </Text>
      <hr className={styles.divider} />
      <div className={styles.footer}>
        <Text as="p" variant="caption" tone="inherit" className={styles.note}>{card.note}</Text>
        {hasExampleMoves && (
          <TrackingMoveActions providerName={card.name} back={card.back} forward={card.forward} onMove={(next) => onMove(card.id, next)} />
        )}
        {!destinations && !hasExampleMoves && card.reserveMoveSpace && <span className={styles.reservedSlot} aria-hidden="true" />}
      </div>
      {!!destinations?.length && (
        <select
          className={styles.move}
          aria-label={`Move ${card.name} to stage`}
          value=""
          onChange={(event) => onMove(card.id, event.currentTarget.value)}
        >
          <option value="" disabled>Move card</option>
          {destinations.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select>
      )}
    </article>
  )
}
