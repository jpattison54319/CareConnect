import { mentorPoint } from '../../features/programs/data/mentor-map'
import type { MapMarkerPoint } from '../../features/programs/model/map-location'
import { libraryProviders } from './providers'

export const matchedProviders = libraryProviders.map(provider => ({
  ...provider,
  careType: 'Childcare center',
  ageRange: 'Ages 6 weeks–5 years',
  tuitionContext: 'Full-time toddler',
  reportDate: 'November 2026',
  availability: 'Availability unknown',
}))
export const guestMapProviders = matchedProviders.map((provider, index) => ({
  ...provider,
  name: index === 0 ? 'Primrose of Canal Winchester' : provider.name,
  location: 'Mentor, OH',
  miles: 2.4,
  weeklyTuition: 275,
}))

// I484:1721 contains ten authored marker positions in a 689 × 742 map.
const letterPositions = [
  ['A', 140, 205, 0], ['B', 275, 224, 1], ['C', 440, 200, 2],
  ['D', 183, 300, 1], ['E', 130, 423, 1], ['F', 348, 320, 1],
  ['G', 292, 458, 1], ['H', 512, 346, 1], ['I', 570, 265, 3], ['J', 469, 480, 1],
] as const
export const guestMarkers: readonly MapMarkerPoint[] = letterPositions.map(([letter, x, y, index]) => ({
  id: letter, letter, coordinates: mentorPoint(x / 689, (y + 48) / 742), provider: guestMapProviders[index],
}))

// 502:7900 places these four active instances over a 711 × 886 map.
const scorePositions = [[419, 289], [171, 390], [562, 704], [188, 652]] as const
const previewReportDates = {
  primrose: 'November 2026',
  'little-oaks': 'August 2026',
  'ridge-mill': 'October 2026',
  kiwi: 'September 2026',
} as const
export const memberMarkers: readonly MapMarkerPoint[] = matchedProviders.map((provider, index) => ({
  id: provider.id,
  provider: { ...provider, reportDate: previewReportDates[provider.id] },
  coordinates: mentorPoint(scorePositions[index][0] / 711, (scorePositions[index][1] + 60) / 886),
  score: provider.score, band: provider.band,
}))

// The desktop list alternates columns. The guest map uses a single column in source order.
export const directListProviders = [guestMapProviders[0], guestMapProviders[2], guestMapProviders[1], guestMapProviders[3]]
