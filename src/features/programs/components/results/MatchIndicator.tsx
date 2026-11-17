import { Text } from '../../../../design-system/components/text/Text'
import highTop from './assets/match-high-top.svg'
import highSide from './assets/match-high-side.svg'
import highFront from './assets/match-high-front.svg'
import highEdge from './assets/match-high-edge.svg'
import mediumTop from './assets/match-medium-top.svg'
import mediumSide from './assets/match-medium-side.svg'
import mediumFront from './assets/match-medium-front.svg'
import mediumEdge from './assets/match-medium-edge.svg'
import lowTop from './assets/match-low-top.svg'
import lowSide from './assets/match-low-side.svg'
import lowFront from './assets/match-low-front.svg'
import lowEdge from './assets/match-low-edge.svg'
import info from './assets/match-info.svg'
import styles from './MatchIndicator.module.css'

export type MatchBand = 'high' | 'medium' | 'low'

// Figma 502:7115, 502:7122, 502:7129. The score remains editable text.
const blockFaces = {
  high: { top: highTop, side: highSide, front: highFront, edge: highEdge },
  medium: { top: mediumTop, side: mediumSide, front: mediumFront, edge: mediumEdge },
  low: { top: lowTop, side: lowSide, front: lowFront, edge: lowEdge },
}

export type MatchIndicatorProps = {
  score: number
  band: MatchBand
  onInfo?: () => void
  showLabel?: boolean
  className?: string
}

export function MatchIndicator({ score, band, onInfo, showLabel = true, className = '' }: MatchIndicatorProps) {
  const faces = blockFaces[band]
  const infoIcon = <img className={styles.infoIcon} src={info} alt="" width={16} height={16} />

  return (
    <div className={`${styles.indicator} ${className}`} data-match-band={band}>
      <span className={styles.block} role="img" aria-label={`${score}% match`}>
        <img src={faces.top} className={`${styles.face} ${styles.top}`} alt="" />
        <span className={styles.side}><img src={faces.side} alt="" /></span>
        <span className={styles.front}><img src={faces.front} alt="" /></span>
        <Text variant="caption" weight="bold" tone="inherit" className={styles.score} aria-hidden="true">
          {score}%
        </Text>
        <span className={styles.edge}><img src={faces.edge} alt="" /></span>
      </span>
      {showLabel && (
        <span className={styles.label}>
          <Text variant="caption" tone="inherit" aria-hidden="true">Match</Text>
          {onInfo ? (
            <button type="button" className={styles.infoAction} aria-label={`About the ${score}% match`} onClick={onInfo}>
              {infoIcon}
            </button>
          ) : infoIcon}
        </span>
      )}
    </div>
  )
}
