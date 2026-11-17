import { Text } from '../../../../design-system/components/text/Text'
import { TrackingMoveActions } from './TrackingMoveActions'
import type { TrackingCardData } from './tracking-board-types'
import styles from './TrackingDaycareCard.module.css'

export type TrackingDaycareCardProps = {
  card: TrackingCardData
  onOpenProfile: (id: string) => void
  onMove: (id: string, destination: string) => void
}

export function TrackingDaycareCard({ card, onOpenProfile, onMove }: TrackingDaycareCardProps) {
  const hasMoves = card.back || card.forward
  return (
    <article className={styles.card} data-tracking-provider={card.id} data-appearance={card.appearance ?? 'standard'}>
      <h3 className={styles.heading}>
        <button type="button" className={styles.profile} onClick={() => onOpenProfile(card.id)}>
          <Text variant="body-m" weight="bold" tone="inherit">{card.name}</Text>
          <Text variant="body-m" weight="bold" tone="inherit" aria-hidden="true">⋯</Text>
        </button>
      </h3>
      <Text as="p" variant="body-s" tone="muted" className={styles.place}>
        {card.location}{card.matchText && <>{' · '}<br />{card.matchText}</>}
      </Text>
      <hr className={styles.divider} />
      <div className={styles.footer}>
        <Text as="p" variant="caption" tone="inherit" className={styles.note}>{card.note}</Text>
        {hasMoves && (
          <TrackingMoveActions
            providerName={card.name}
            back={card.back}
            forward={card.forward}
            onMove={next => onMove(card.id, next)}
          />
        )}
        {!hasMoves && card.reserveMoveSpace && <span className={styles.reservedSlot} aria-hidden="true" />}
      </div>
    </article>
  )
}
