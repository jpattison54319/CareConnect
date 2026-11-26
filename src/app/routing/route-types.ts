import type { DemoAccount } from '../../features/account/data/demo-account-storage'
import type { AccountMode, AccountPath } from '../../features/account/components/access/AccountForm'
import type { CarePreferences } from '../../features/preferences/data/preferences'
import type { WizardStep } from '../../features/preferences/components/WizardProgress'
import type { SearchCriteriaValues } from '../../features/search/components/criteria/SearchCriteriaForm'

export const routeIds = [
  'guest-home', 'find-childcare', 'onboarding', 'account', 'account-complete', 'guest-search',
  'loading', 'results', 'map', 'matches', 'provider-profile', 'expanded-reviews', 'comparison',
  'board', 'settings', 'prototype',
] as const

export type RouteId = (typeof routeIds)[number]
export type OverlayType = 'inquiry' | 'criteria' | 'match-info' | null

export interface RouteLocation {
  route: RouteId
  providerId?: string
  providerIds?: string[]
  step?: WizardStep
  preferenceEdit?: 'care' | 'priorities'
  accountPath?: AccountPath
  accountMode?: AccountMode
  afterSignIn?: RouteId
  loadTarget?: 'results' | 'matches'
  searchZip?: string
  radius?: number
  criteria?: SearchCriteriaValues
  origin?: RouteLocation | null
  overlay?: OverlayType
  overlayProviderId?: string
}

export const guidedSearchStart = { route: 'onboarding', step: 1 } as const satisfies RouteLocation

export type SessionType = 'guest' | 'member'
export type UserSession = DemoAccount

export interface AppContextValue {
  session: SessionType
  user: UserSession | null
  startSession: (account: UserSession) => void
  endSession: () => void
  currentLocation: RouteLocation
  preferences: CarePreferences
  savedPreferences: CarePreferences | null
  resetPreferences: () => void
  hasPreferences: boolean
  updatePreferences: (changes: Partial<CarePreferences>) => void
  completePreferences: () => void
  navigate: (destination: RouteLocation | RouteId, options?: { replace?: boolean }) => void
  goBack: (fallback?: RouteLocation) => void
  openOverlay: (overlay: Exclude<OverlayType, null>, providerId?: string, searchZip?: string) => void
  closeOverlay: () => void
}
