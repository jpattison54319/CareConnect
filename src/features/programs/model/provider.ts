import type { ReactNode } from 'react'
import type { MatchBand } from '../components/results/MatchIndicator'
import type { WeeklyHours } from '../components/profile/DaycareHours'
import type { ParentReviewData } from '../components/profile/ParentReview'
import type { ComparisonCriterion } from '../components/comparison/comparison-types'

export type KnownProviderId = 'primrose' | 'little-oaks' | 'ridge-mill' | 'kiwi'

export interface ProviderContactInfo {
  address: string
  phone: string
  email: string
  website: string
}

export interface Provider {
  id: string
  name: string
  shortName?: string
  imageSrc: string
  imageAlt: string
  about: string
  location: string
  miles: number
  contact: ProviderContactInfo
  careType: string
  ageRange: string
  weeklyTuition: number
  tuitionDisplay: string
  tuitionContext: string
  tuitionSource: string
  availability: string
  reportDate: string
  score: number
  band: MatchBand
  todayHours: string
  week: WeeklyHours
  openings: string
  schedule: string
  licenseBegin: string
  licenseExpiration: string
  licensingSummary: string
  rating: number
  reviewCount: number
  reviews: readonly ParentReviewData[]
  comparisonDetails: Record<ComparisonCriterion, ReactNode>
}
