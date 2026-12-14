import type { MapMarkerPoint } from '../model/map-location'
import type { KnownProviderId, Provider } from '../model/provider'
import { mentorPoint } from './mentor-map'

// Provider-linked example markers from I484:1721 and 502:7900.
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
      return [{
        id, provider, coordinates: mentorPoint(x / 711, (y + 60) / 886),
        score: provider.score, band: provider.band,
      }]
    }
    const [letter, x, y] = point
    return [{ id, provider, coordinates: mentorPoint(x / 689, (y + 48) / 742), letter }]
  })
}
