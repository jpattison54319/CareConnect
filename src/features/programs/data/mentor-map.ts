import type { MapCoordinates } from '../model/map-location'

export const mentorCenter: MapCoordinates = [-81.34, 41.666]

// Calibrated against Center Street at Tyler Boulevard and Johnnycake Ridge Road.
// Inputs describe the authored example pin tips as fractions of the Mentor artwork.
export function mentorPoint(x: number, y: number): MapCoordinates {
  return [-81.33941 + (x * 705 - 354) * 0.000086, 41.682856 - (y * 694 - 88) * 0.0000644]
}
