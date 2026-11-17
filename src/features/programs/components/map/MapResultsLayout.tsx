import { useSyncExternalStore, type ReactNode } from 'react'
import type { MatchBand } from '../results/MatchIndicator'
import { MapAttribution } from './MapAttribution'
import { DaycareMarker, MapInfoCard, type MapPosition } from './MapMarkers'
import type { MapProvider } from './MapProviderPreview'
import styles from './MapResultsLayout.module.css'

const mentorMap = `${import.meta.env.BASE_URL}assets/maps/mentor.png`
const compactMapQuery = '(width < 62rem)'

function subscribeToLayout(onChange: () => void) {
  const query = window.matchMedia(compactMapQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function isCompactLayout() {
  return window.matchMedia(compactMapQuery).matches
}

export type MapMarkerPoint = MapPosition & {
  id: string
  provider: MapProvider
} & ({ letter: string } | { score: number; band: MatchBand })

export type MapResultsLayoutProps = {
  variant: 'guest' | 'member'
  results: ReactNode
  toolbar?: ReactNode
  markers: readonly MapMarkerPoint[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  onViewProvider: (id: string) => void
  backgroundSrc?: string
  showAttribution?: boolean
  showExampleNotice?: boolean
  className?: string
}

export function MapResultsLayout({
  variant,
  results,
  toolbar,
  markers,
  selectedId,
  onSelect,
  onViewProvider,
  backgroundSrc = mentorMap,
  showAttribution = variant === 'guest',
  showExampleNotice = variant === 'guest',
  className = '',
}: MapResultsLayoutProps) {
  const compact = useSyncExternalStore(subscribeToLayout, isCompactLayout, () => false)
  const list = <div key="results" className={styles.resultList}>{results}</div>
  const map = (
    <section key="map" className={styles.mapShell} aria-label="Mentor childcare map">
      <div className={styles.scene} data-map-scene="">
        <img className={styles.mapBackground} src={backgroundSrc} alt="" />
        {showAttribution && <MapAttribution className={styles.credit} showExampleNotice={showExampleNotice} />}
        {markers.map(marker => {
          const shared = {
            provider: marker.provider,
            position: { x: marker.x, y: marker.y },
            open: selectedId === marker.id,
            onOpenChange: (open: boolean) => onSelect(open ? marker.id : null),
            onViewProvider,
          }

          return 'letter' in marker
            ? <DaycareMarker key={marker.id} letter={marker.letter} {...shared} />
            : <MapInfoCard key={marker.id} score={marker.score} band={marker.band} {...shared} />
        })}
      </div>
    </section>
  )

  return (
    <div className={`${styles.layout} ${className}`} data-map-variant={variant}>
      {variant === 'guest' && toolbar}
      <div className={styles.content} data-member-toolbar={variant === 'member' && toolbar ? '' : undefined}>
        {variant === 'member' && toolbar && <div className={styles.toolbar}>{toolbar}</div>}
        {compact ? [map, list] : [list, map]}
      </div>
    </div>
  )
}
