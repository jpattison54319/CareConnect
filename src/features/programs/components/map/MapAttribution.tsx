import { Text } from '../../../../design-system/components/text/Text'
import styles from './MapAttribution.module.css'

export type MapAttributionProps = {
  showExampleNotice?: boolean
  className?: string
}

export function MapAttribution({ showExampleNotice = false, className = '' }: MapAttributionProps) {
  return (
    <div className={`${styles.attribution} ${className}`}>
      {showExampleNotice && <Text variant="caption" className={styles.notice}>Example marker locations</Text>}
      <a className={styles.source} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
        © OpenStreetMap contributors
      </a>
    </div>
  )
}
