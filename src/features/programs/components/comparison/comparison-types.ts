import type { ReactNode } from 'react'

export const comparisonCriteria = [
  ['match', 'Match for you'],
  ['availability', 'Availability'],
  ['tuition', 'Tuition & fees'],
  ['ages', 'Ages served'],
  ['hours', 'Hours'],
  ['facility', 'Facility type'],
  ['license', 'Licensing & safety'],
  ['rating', 'Rating'],
] as const

export type ComparisonCriterion = (typeof comparisonCriteria)[number][0]

export type ComparisonProvider = {
  id: string
  name: string
  imageSrc: string
  imageAlt: string
  location: string
  miles?: number
  details: Record<ComparisonCriterion, ReactNode>
  canRemove?: boolean
}
