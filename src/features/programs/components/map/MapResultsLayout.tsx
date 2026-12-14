import { lazy, Suspense, useSyncExternalStore, type ReactNode } from 'react'
import type { MapMarkerPoint } from '../../model/map-location'
import styles from './MapResultsLayout.module.css'

const InteractiveMap = lazy(() => import('./InteractiveMap'))
const compactQuery = window.matchMedia('(width < 62rem)')
const toolbarQuery = window.matchMedia('(width < 62rem), (height < 640px)')

function subscribeCompact(onChange: () => void) {
  compactQuery.addEventListener('change', onChange)
  return () => compactQuery.removeEventListener('change', onChange)
}

function subscribeToolbar(onChange: () => void) {
  toolbarQuery.addEventListener('change', onChange)
  return () => toolbarQuery.removeEventListener('change', onChange)
}

export type MapResultsLayoutProps = {
  variant: 'guest' | 'member'
  results: ReactNode
  toolbar?: ReactNode
  markers: readonly MapMarkerPoint[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  onViewProvider: (id: string) => void
  className?: string
  fitViewport?: boolean
}

export function MapResultsLayout({
  variant, results, toolbar, markers, selectedId, onSelect, onViewProvider, className = '', fitViewport = false,
}: MapResultsLayoutProps) {
  const compact = useSyncExternalStore(subscribeCompact, () => compactQuery.matches)
  const preferPaneToolbar = useSyncExternalStore(subscribeToolbar, () => toolbarQuery.matches)
  const toolbarInPane = fitViewport && (variant === 'member' || preferPaneToolbar)

  const map = (
    <section key="map" className={styles.mapShell} aria-label="Mentor childcare map">
      <div className={styles.scene}>
        <Suspense fallback={<span className={styles.loading} role="status">Loading map…</span>}>
          <InteractiveMap markers={markers} selectedId={selectedId} onSelect={onSelect}
            onViewProvider={onViewProvider} cooperativeGestures={!fitViewport} />
        </Suspense>
      </div>
    </section>
  )

  const list = (
    <div key="results" className={styles.resultList}>
      {toolbarInPane && toolbar}
      {results}
    </div>
  )

  return (
    <div className={`${styles.layout} ${className}`} data-map-variant={variant} data-fit-viewport={fitViewport || undefined}>
      {variant === 'guest' && !toolbarInPane && toolbar}
      <div className={styles.content} data-member-toolbar={variant === 'member' && toolbar && !toolbarInPane ? '' : undefined}>
        {variant === 'member' && toolbar && !fitViewport && <div className={styles.toolbar}>{toolbar}</div>}
        {compact ? [map, list] : [list, map]}
      </div>
    </div>
  )
}
