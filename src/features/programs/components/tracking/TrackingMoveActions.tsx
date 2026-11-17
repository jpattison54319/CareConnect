import { Icon } from '../../../../design-system/components/icon/Icon'
import { Text } from '../../../../design-system/components/text/Text'
import type { TrackingDestination } from './tracking-board-types'
import styles from './TrackingMoveActions.module.css'

export type TrackingMoveActionsProps = {
  providerName: string
  back?: TrackingDestination
  forward?: TrackingDestination
  onMove: (destination: string) => void
}

export function TrackingMoveActions({ providerName, back, forward, onMove }: TrackingMoveActionsProps) {
  return (
    <div className={styles.moves}>
      {back && (
        <button className={styles.back} type="button" aria-label={`Move ${providerName} back to ${back.label}`} onClick={() => onMove(back.id)}>
          <Icon name="board-arrow-left" className={styles.backArtwork} />
        </button>
      )}
      {forward && (
        <button className={styles.forward} type="button" aria-label={`Move ${providerName} to ${forward.label}`} onClick={() => onMove(forward.id)}>
          {!back && <Text variant="caption" tone="inherit">Move</Text>}
          <Icon name="board-chevron" className={styles.forwardArtwork} />
        </button>
      )}
    </div>
  )
}
