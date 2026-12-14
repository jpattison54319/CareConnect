import type { MatchBand } from '../components/results/MatchIndicator'
import type { MapProvider } from '../components/map/MapProviderPreview'

export type MapCoordinates = [longitude: number, latitude: number]

export type MapMarkerPoint = {
  id: string
  provider: MapProvider
  coordinates: MapCoordinates
} & ({ letter: string } | { score: number; band: MatchBand })
