import { Text } from '../../../../design-system/components/text/Text'
import styles from './MapAttribution.module.css'

export type MapAttributionProps = {
  showExampleNotice?: boolean
  liveBasemap?: boolean
  className?: string
}

export function MapAttribution({ showExampleNotice = false, liveBasemap = false, className = '' }: MapAttributionProps) {
  return (
    <div className={`${styles.attribution} ${liveBasemap ? styles.live : ''} ${className}`}>
      {showExampleNotice && <Text variant="caption" className={styles.notice}>Example marker locations</Text>}
      <div className={styles.sources}>
        {liveBasemap && <>
          <a href="https://openfreemap.org/" target="_blank" rel="noreferrer">OpenFreeMap</a>
          <a href="https://www.openmaptiles.org/" target="_blank" rel="noreferrer">© OpenMapTiles</a>
        </>}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">{liveBasemap ? '© OpenStreetMap' : '© OpenStreetMap contributors'}</a>
      </div>
    </div>
  )
}
