import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { LngLatBounds, Map as MapLibreMap, Marker, setWorkerUrl, type LngLatBoundsLike } from 'maplibre-gl'
import mapWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { Button, IconButton } from '../../../../design-system/components/button/Button'
import { mentorCenter } from '../../data/mentor-map'
import type { MapMarkerPoint } from '../../model/map-location'
import { MapAttribution } from './MapAttribution'
import { DaycareMarker, MapInfoCard } from './MapMarkers'
import { MapProviderPreview } from './MapProviderPreview'
import styles from './InteractiveMap.module.css'

setWorkerUrl(mapWorker)

const basemap = 'https://tiles.openfreemap.org/styles/bright'
const defaultExtent = new LngLatBounds([-81.362, 41.650], [-81.318, 41.682])

type MapProps = {
  markers: readonly MapMarkerPoint[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  onViewProvider: (id: string) => void
  cooperativeGestures: boolean
}

function markerBounds(markers: readonly MapMarkerPoint[]) {
  if (markers.length === 0) return defaultExtent
  const bounds = new LngLatBounds()
  for (const marker of markers) bounds.extend(marker.coordinates)
  return bounds
}

function fitProviders(map: MapLibreMap, bounds: LngLatBoundsLike) {
  map.fitBounds(bounds, {
    padding: { top: 74, right: 60, bottom: 32, left: 32 },
    maxZoom: 15, duration: 0,
  })
}

function ProjectedMarker({ map, point, previewId, open, onOpenChange, onViewProvider }: {
  map: MapLibreMap
  point: MapMarkerPoint
  previewId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onViewProvider: (id: string) => void
}) {
  const [host] = useState(() => {
    const element = document.createElement('div')
    element.className = styles.marker
    element.setAttribute('role', 'presentation')
    return element
  })
  const [longitude, latitude] = point.coordinates

  useLayoutEffect(() => {
    const marker = new Marker({ element: host, anchor: 'bottom' }).setLngLat([longitude, latitude]).addTo(map)
    return () => { marker.remove() }
  }, [host, map, longitude, latitude])

  useLayoutEffect(() => {
    host.setAttribute('data-selected', String(open))
  }, [host, open])

  function revealFocusedMarker() {
    const { x, y } = map.project(point.coordinates)
    const { clientWidth, clientHeight } = map.getContainer()
    const dx = x - Math.min(Math.max(x, 28), clientWidth - 60)
    const dy = y - Math.min(Math.max(y, 72), clientHeight - 32)
    if (dx || dy) map.panBy([dx, dy], { duration: 0 })
  }

  const shared = { provider: point.provider, open, onOpenChange, onViewProvider, externalPreviewId: previewId }

  return createPortal(
    <div onFocus={revealFocusedMarker}>
      {'letter' in point
        ? <DaycareMarker letter={point.letter} {...shared} />
        : <MapInfoCard score={point.score} band={point.band} {...shared} />}
    </div>,
    host,
  )
}

function ProjectedPreview({ map, point, id, onClose, onViewProvider }: {
  map: MapLibreMap
  point: MapMarkerPoint
  id: string
  onClose: () => void
  onViewProvider: (id: string) => void
}) {
  const preview = useRef<HTMLDivElement>(null)
  const [longitude, latitude] = point.coordinates

  useLayoutEffect(() => {
    const panel = preview.current
    if (!panel) return

    function placePreview() {
      if (!panel) return
      const { x, y } = map.project([longitude, latitude])
      const { clientWidth, clientHeight } = map.getContainer()
      const { offsetWidth, offsetHeight } = panel
      const above = y - 68 - offsetHeight
      const below = y + 8
      const bottomLimit = clientHeight - offsetHeight - 30
      const top = above < 8 && below <= bottomLimit ? below : above
      panel.style.left = `${Math.max(8, Math.min(x - offsetWidth / 2, clientWidth - offsetWidth - 56))}px`
      panel.style.top = `${Math.max(8, Math.min(top, bottomLimit))}px`
    }

    const motion = map.on('move', placePreview)
    const resize = new ResizeObserver(placePreview)
    resize.observe(panel)
    placePreview()
    panel.querySelector('button')?.focus({ preventScroll: true })
    return () => {
      motion.unsubscribe()
      resize.disconnect()
    }
  }, [map, longitude, latitude])

  const scored = 'score' in point
  return (
    <div ref={preview} className={styles.preview} onKeyDown={event => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
      }
    }}>
      <MapProviderPreview id={id} provider={point.provider} variant={scored ? 'info' : 'letter'}
        score={scored ? point.score : undefined} onClose={onClose} onViewProvider={onViewProvider} />
    </div>
  )
}

export default function InteractiveMap({ markers, selectedId, onSelect, onViewProvider, cooperativeGestures }: MapProps) {
  const mapElement = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<MapLibreMap | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const [attempt, setAttempt] = useState(0)
  const [zoom, setZoom] = useState(13)
  const overview = useRef(true)
  const previewId = useId()
  const selected = markers.find(point => point.id === selectedId)
  const bounds = markerBounds(markers)
  const west = bounds.getWest()
  const south = bounds.getSouth()
  const east = bounds.getEast()
  const north = bounds.getNorth()

  useEffect(() => {
    const container = mapElement.current
    if (!container) return
    let instance: MapLibreMap | undefined
    let timeout: number | undefined
    const frame = requestAnimationFrame(() => {
      try {
        instance = new MapLibreMap({
          container, style: basemap, center: mentorCenter, zoom: 13,
          attributionControl: false, renderWorldCopies: false, trackResize: false,
          maxZoom: 19, dragRotate: false, pitchWithRotate: false, maxPitch: 0, touchPitch: false,
          cooperativeGestures,
          locale: { 'Map.Title': 'Map. Use arrow keys to pan, plus or minus to zoom, or Home to show providers.' },
        })
      } catch {
        setStatus('unavailable')
        return
      }
      const liveMap = instance
      liveMap.touchZoomRotate.disableRotation()
      liveMap.on('movestart', event => {
        if (event.originalEvent) overview.current = false
      })
      liveMap.on('zoomend', () => setZoom(liveMap.getZoom()))
      const tileLoad = liveMap.on('sourcedata', event => {
        if (event.sourceId === 'openmaptiles' && event.tile?.state === 'loaded') {
          tileLoad.unsubscribe()
          window.clearTimeout(timeout)
          setStatus('ready')
        }
      })
      liveMap.on('error', () => {
        if (!liveMap.getStyle()?.layers?.length) setStatus('unavailable')
      })
      timeout = window.setTimeout(() => setStatus('unavailable'), 8000)
      overview.current = true
      setMap(liveMap)
    })

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timeout)
      instance?.remove()
    }
  }, [attempt, cooperativeGestures])

  useLayoutEffect(() => {
    if (!map) return
    const extent: LngLatBoundsLike = [[west, south], [east, north]]
    overview.current = true
    fitProviders(map, extent)
    const resize = new ResizeObserver(() => {
      map.resize()
      if (overview.current) fitProviders(map, extent)
    })
    resize.observe(map.getContainer())
    return () => resize.disconnect()
  }, [map, west, south, east, north])

  function resetMap() {
    if (!map) return
    overview.current = true
    fitProviders(map, bounds)
  }

  function closePreview() {
    const buttons = mapElement.current?.querySelectorAll<HTMLButtonElement>('[data-map-marker]')
    Array.from(buttons ?? []).find(button => button.getAttribute('aria-controls') === previewId)
      ?.focus({ preventScroll: true })
    onSelect(null)
  }

  function changeZoom(delta: number) {
    if (!map) return
    overview.current = false
    map.zoomTo(map.getZoom() + delta)
  }

  function retry() {
    setMap(null)
    setStatus('loading')
    setAttempt(previous => previous + 1)
  }

  return (
    <div className={styles.stage} data-map-state={status} onKeyDown={event => {
      if (event.key === 'Escape' && selected) {
        event.stopPropagation()
        closePreview()
      }
      if (event.key === 'Home' && event.target === map?.getCanvas()) {
        event.preventDefault()
        resetMap()
      }
    }}>
      <div key={attempt} ref={mapElement} className={styles.canvas} data-map-scene onClick={event => {
        if (selected && event.target === map?.getCanvas()) onSelect(null)
      }} />
      {map && markers.map(point => <ProjectedMarker key={point.id} map={map} point={point} previewId={previewId}
        open={point.id === selectedId} onOpenChange={open => onSelect(open ? point.id : null)} onViewProvider={onViewProvider} />)}
      <MapAttribution className={styles.credit} showExampleNotice liveBasemap />
      {map && <div className={styles.controls} role="group" aria-label="Map controls">
        <IconButton className={styles.control} size="compact" label="Zoom in" icon="+" disabled={zoom >= map.getMaxZoom()}
          onClick={() => changeZoom(1)} />
        <IconButton className={styles.control} size="compact" label="Zoom out" icon="−" disabled={zoom <= map.getMinZoom()}
          onClick={() => changeZoom(-1)} />
        <IconButton className={styles.control} size="compact" label="Show all providers" title="Show all providers"
          icon={<span className={styles.recenterIcon} />} onClick={resetMap} />
      </div>}
      {status === 'loading' && <span className={styles.loading} role="status">Loading map…</span>}
      {status === 'unavailable' && <div className={styles.unavailable}>
        <span role="status">{map ? 'Map details unavailable.' : 'Map unavailable. Browse providers in the results list.'}</span>
        <Button size="compact" className={styles.retry} onClick={retry}>Retry map</Button>
      </div>}
      {map && selected && <ProjectedPreview key={selected.id} map={map} point={selected} id={previewId}
        onClose={closePreview} onViewProvider={onViewProvider} />}
    </div>
  )
}
