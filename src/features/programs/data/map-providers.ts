import type { MapMarkerPoint } from '../components/map/MapResultsLayout'
import type { KnownProviderId, Provider } from '../model/provider'

// Provider-linked markers from I484:1721 and 502:7900. Repeated example pins have no distinct provider destination.
const letterPositions = {
  primrose: ['A', 140, 205],
  'little-oaks': ['B', 275, 224],
  'ridge-mill': ['C', 440, 200],
  kiwi: ['I', 570, 265],
} as const satisfies Record<KnownProviderId, readonly [string, number, number]>
const scorePositions = {
  primrose: [419, 289],
  'little-oaks': [171, 390],
  'ridge-mill': [562, 704],
  kiwi: [188, 652],
} as const satisfies Record<KnownProviderId, readonly [number, number]>

export function makeMapMarkers(providers: readonly Provider[], scored: boolean): MapMarkerPoint[] {
  return providers.flatMap<MapMarkerPoint>((provider) => {
    const id = provider.id as KnownProviderId
    const point = letterPositions[id]
    if (!point) return []
    if (scored) {
      const [x, y] = scorePositions[id]
      return [{ id, provider, x: x / 711 * 100, y: y / 886 * 100, score: provider.score, band: provider.band }]
    }
    const [letter, x, y] = point
    return [{ id, provider, x: x / 689 * 100, y: y / 742 * 100, letter }]
  })
}
