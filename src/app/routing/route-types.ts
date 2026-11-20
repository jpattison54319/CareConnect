export type RouteId =
  | 'guest-home'
  | 'find-childcare'
  | 'onboarding'
  | 'results'
  | 'map'
  | 'matches'
  | 'provider-profile'
  | 'expanded-reviews'
  | 'comparison'
  | 'board'
  | 'prototype'

export type OverlayType = 'inquiry' | 'criteria' | 'account' | null

export interface RouteLocation {
  route: RouteId
  providerId?: string
  providerIds?: string[]
  step?: number
  searchZip?: string
  origin?: RouteLocation
  overlay?: OverlayType
  overlayProviderId?: string
}

export type SessionType = 'guest' | 'member'

export interface UserSession {
  name: string
  email: string
}

export interface AppContextValue {
  session: SessionType
  setSession: (session: SessionType) => void
  user: UserSession | null
  setUser: (user: UserSession | null) => void
  currentLocation: RouteLocation
  navigate: (destination: RouteLocation | RouteId) => void
  goBack: () => void
  openOverlay: (overlay: Exclude<OverlayType, null>, providerId?: string) => void
  closeOverlay: () => void
}
