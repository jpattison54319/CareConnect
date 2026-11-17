import type { MatchBand } from '../results/MatchIndicator'
import { Text } from '../../../../design-system/components/text/Text'
import letterPoint from './assets/letter-point.svg'
import letterTop from './assets/letter-top.svg'
import letterSide from './assets/letter-side.svg'
import letterFront from './assets/letter-front.svg'
import letterEdge from './assets/letter-edge.svg'
import highScoreRest from './assets/score-high-rest.svg'
import highScoreActive from './assets/score-high-active.svg'
import highInfoRest from './assets/info-high-rest.svg'
import highInfoSpin1 from './assets/info-high-spin-1.svg'
import highInfoSpin2 from './assets/info-high-spin-2.svg'
import mediumScoreRest from './assets/score-medium-rest.svg'
import mediumScoreActive from './assets/score-medium-active.svg'
import mediumInfoRest from './assets/info-medium-rest.svg'
import mediumInfoSpin1 from './assets/info-medium-spin-1.svg'
import mediumInfoSpin2 from './assets/info-medium-spin-2.svg'
import lowScoreRest from './assets/score-low-rest.svg'
import lowScoreActive from './assets/score-low-active.svg'
import lowInfoRest from './assets/info-low-rest.svg'
import lowInfoSpin1 from './assets/info-low-spin-1.svg'
import lowInfoSpin2 from './assets/info-low-spin-2.svg'
import styles from './PinArtwork.module.css'

export type MapInfoPhase = 'rest' | 'spin-1' | 'spin-2' | 'active'

const scoreArt = {
  high: { rest: highScoreRest, active: highScoreActive },
  medium: { rest: mediumScoreRest, active: mediumScoreActive },
  low: { rest: lowScoreRest, active: lowScoreActive },
}

const infoArt = {
  high: { rest: highInfoRest, 'spin-1': highInfoSpin1, 'spin-2': highInfoSpin2, active: highInfoRest },
  medium: { rest: mediumInfoRest, 'spin-1': mediumInfoSpin1, 'spin-2': mediumInfoSpin2, active: mediumInfoRest },
  low: { rest: lowInfoRest, 'spin-1': lowInfoSpin1, 'spin-2': lowInfoSpin2, active: lowInfoRest },
}

const letterLayers = [
  { asset: letterPoint, style: styles.letterPoint },
  { asset: letterTop, style: styles.letterTop },
  { asset: letterSide, style: styles.letterSide },
  { asset: letterFront, style: styles.letterFront },
  { asset: letterEdge, style: styles.letterEdge },
]

export function LetterArtwork({ letter }: { letter: string }) {
  return (
    <span className={`${styles.art} ${styles.letter}`} aria-hidden="true">
      {letterLayers.map(({ asset, style }) => <img key={asset} className={style} src={asset} alt="" />)}
      <Text variant="caption" weight="semibold" tone="on-action" className={styles.letterLabel}>{letter}</Text>
    </span>
  )
}

export function ScoreArtwork({ score, band, open }: { score: number; band: MatchBand; open: boolean }) {
  const phase = open ? 'active' : 'rest'
  return (
    <span className={`${styles.art} ${styles.score}`} data-pin-phase={phase} data-pin-band={band} aria-hidden="true">
      <img className={styles.scoreShape} src={scoreArt[band][phase]} alt="" />
      <Text variant="caption" weight={open ? 'bold' : 'regular'} tone="inherit" className={styles.scoreLabel}>{score}%</Text>
    </span>
  )
}

export function InfoArtwork({
  score, band, phase, animate = false,
}: {
  score: number; band: MatchBand; phase: MapInfoPhase; animate?: boolean
}) {
  const frames: readonly MapInfoPhase[] = animate ? ['rest', 'spin-1', 'spin-2', 'active'] : [phase]
  return (
    <span className={`${styles.art} ${styles.info}`} data-pin-band={band} data-intro={animate || undefined} aria-hidden="true">
      {frames.map(frame => (
        <span key={frame} className={styles.frame} data-pin-phase={frame}>
          <img className={styles.shape} src={infoArt[band][frame]} alt="" />
          {(frame === 'rest' || frame === 'active') && (
            <Text
              variant={frame === 'active' ? 'body-s' : 'caption'}
              weight={frame === 'active' ? 'semibold' : 'regular'}
              tone="inherit"
              className={styles.infoLabel}
            >
              {score}%
            </Text>
          )}
        </span>
      ))}
    </span>
  )
}
