import { useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import type { MatchBand } from '../results/MatchIndicator'
import { MapAttribution } from './MapAttribution'
import { DaycareMarker, MapInfoCard, type MapPosition } from './MapMarkers'
import { MapProviderPreview, type MapProvider } from './MapProviderPreview'
import styles from './MapResultsLayout.module.css'

const mentorMap = `${import.meta.env.BASE_URL}assets/maps/mentor.png`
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

const directions: Record<string, MapPosition> = {
  ArrowLeft: { x: 1, y: 0 },
  ArrowRight: { x: -1, y: 0 },
  ArrowUp: { x: 0, y: 1 },
  ArrowDown: { x: 0, y: -1 },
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
  fitViewport?: boolean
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
  fitViewport = false,
}: MapResultsLayoutProps) {
  const compact = useSyncExternalStore(subscribeCompact, () => compactQuery.matches)
  const preferPaneToolbar = useSyncExternalStore(subscribeToolbar, () => toolbarQuery.matches)
  const toolbarInPane = fitViewport && (variant === 'member' || preferPaneToolbar)
  const selected = fitViewport ? markers.find((marker) => marker.id === selectedId) : undefined
  const previewId = useId()
  const preview = useRef<HTMLDivElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const world = useRef<HTMLDivElement>(null)
  const gesture = useRef<{ id: number; x: number; y: number; start: MapPosition } | null>(null)
  const [offset, setOffset] = useState<MapPosition>({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)

  useLayoutEffect(() => {
    if (selectedId) preview.current?.querySelector('button')?.focus({ preventScroll: true })
  }, [selectedId])

  function closePreview() {
    const marker = selected && world.current?.querySelector<HTMLElement>(`[data-map-marker="${CSS.escape(selected.provider.id)}"]`)
    onSelect(null)
    if (marker) marker.focus({ preventScroll: true })
  }

  function bounds() {
    return {
      x: Math.max(0, ((world.current?.offsetWidth ?? 0) - (scene.current?.clientWidth ?? 0)) / 2),
      y: Math.max(0, ((world.current?.offsetHeight ?? 0) - (scene.current?.clientHeight ?? 0)) / 2),
    }
  }

  function clamp(position: MapPosition) {
    const limit = bounds()
    return {
      x: Math.min(limit.x, Math.max(-limit.x, position.x)),
      y: Math.min(limit.y, Math.max(-limit.y, position.y)),
    }
  }

  const map = (
    <section key="map" className={styles.mapShell} aria-label="Mentor childcare map">
      <div
        ref={scene}
        className={styles.scene}
        data-map-scene=""
        data-dragging={dragging || undefined}
        tabIndex={fitViewport ? 0 : undefined}
        role={fitViewport ? 'group' : undefined}
        aria-label={fitViewport ? 'Map. Use the arrow keys to pan, or Home to recenter.' : undefined}
        onPointerDown={(event) => {
          if (!fitViewport || event.button !== 0 || !event.isPrimary
            || (event.target instanceof Element && event.target.closest('button, a'))) return
          event.currentTarget.setPointerCapture(event.pointerId)
          gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: clamp(offset) }
          setDragging(true)
        }}
        onPointerMove={(event) => {
          const drag = gesture.current
          if (drag?.id !== event.pointerId) return
          setOffset(clamp({ x: drag.start.x + event.clientX - drag.x, y: drag.start.y + event.clientY - drag.y }))
        }}
        onLostPointerCapture={() => {
          gesture.current = null
          setDragging(false)
        }}
        onKeyDown={(event) => {
          if (!fitViewport || event.target !== event.currentTarget) return
          const direction = directions[event.key]
          if (!direction && event.key !== 'Home') return
          event.preventDefault()
          setOffset(direction
            ? (previous) => {
                const start = clamp(previous)
                return clamp({ x: start.x + direction.x * 48, y: start.y + direction.y * 48 })
              }
            : { x: 0, y: 0 })
        }}
        onFocus={(event) => {
          if (!fitViewport || !world.current?.contains(event.target) || gesture.current) return
          const viewport = event.currentTarget.getBoundingClientRect()
          const control = event.target.getBoundingClientRect()
          const x = Math.max(0, viewport.left + 4 - control.left) + Math.min(0, viewport.right - 4 - control.right)
          const y = Math.max(0, viewport.top + 4 - control.top) + Math.min(0, viewport.bottom - 4 - control.bottom)
          if (x || y) {
            const start = clamp(offset)
            setOffset(clamp({ x: start.x + x, y: start.y + y }))
          }
        }}
      >
        <div ref={world} className={styles.world} style={{ '--map-x': `${offset.x}px`, '--map-y': `${offset.y}px` } as CSSProperties}>
          <img className={styles.mapBackground} src={backgroundSrc} alt="" draggable={false} />
          {markers.map(marker => {
            const shared = {
              provider: marker.provider,
              position: { x: marker.x, y: marker.y },
              open: selectedId === marker.id,
              externalPreviewId: fitViewport ? previewId : undefined,
              onOpenChange: (open: boolean) => onSelect(open ? marker.id : null),
              onViewProvider,
            }

            return 'letter' in marker
              ? <DaycareMarker key={marker.id} letter={marker.letter} {...shared} />
              : <MapInfoCard key={marker.id} score={marker.score} band={marker.band} {...shared} />
          })}
        </div>
        {showAttribution && <MapAttribution className={styles.credit} showExampleNotice={showExampleNotice} />}
      </div>
      {selected && (
        <div className={styles.previewOverlay} ref={preview} onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            closePreview()
          }
        }}>
          <MapProviderPreview
            id={previewId}
            provider={selected.provider}
            score={'score' in selected ? selected.score : undefined}
            variant={'letter' in selected ? 'letter' : 'info'}
            onClose={closePreview}
            onViewProvider={onViewProvider}
          />
        </div>
      )}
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
      <div className={styles.content} data-member-toolbar={variant === 'member' && toolbar ? '' : undefined}>
        {variant === 'member' && toolbar && !fitViewport && <div className={styles.toolbar}>{toolbar}</div>}
        {compact ? [map, list] : [list, map]}
      </div>
    </div>
  )
}
