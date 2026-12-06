import type { Location } from 'react-router'
import { createSearchCriteria } from '../../features/search/data/search-criteria'
import { routeIds, type RouteId, type RouteLocation } from './route-types'

export type NavigationState = {
  careconnect: RouteLocation
  previousHref?: string
  overlayEntry?: boolean
}

const criteriaKeys = ['distance', 'childAge', 'careStart', 'careType', 'schedule', 'weeklyTuition'] as const

function routeId(value: string): RouteId | undefined {
  return routeIds.find((id) => id === value)
}

export function isComparisonDesignB(search = window.location.search) {
  return new URLSearchParams(search).get('design')?.toUpperCase() === 'B'
}

export function routeHref(location: RouteLocation) {
  const query = new URLSearchParams()
  if (isComparisonDesignB()) query.set('design', 'B')
  const { route, criteria } = location
  const zip = criteria?.zipCode || location.searchZip
  const params = {
    zip,
    radius: location.radius,
    provider: location.providerId,
    step: location.step,
    edit: location.preferenceEdit,
    flow: location.accountPath,
    mode: location.accountMode,
    after: location.afterSignIn,
    target: location.loadTarget,
    overlay: location.overlay,
    recipient: location.overlayProviderId,
    providers: location.providerIds?.join(','),
  }
  for (const [name, value] of Object.entries(params)) {
    if (value) query.set(name, String(value))
  }
  for (const key of criteriaKeys) {
    const value = criteria?.[key]
    if (value) query.set(key, value)
  }

  const path = route === 'guest-home' ? '/' : '/' + route
  const search = query.toString()
  return search ? `${path}?${search}` : path
}

export function readBrowserLocation(browser: Location<NavigationState | null>, home: RouteId): RouteLocation {
  const route = routeId(browser.pathname.replace(/^\/|\/$/g, ''))
    ?? routeId(browser.hash.replace(/^#\/?/, ''))
    ?? home
  const stored = browser.state?.careconnect
  if (stored?.route === route) return stored

  const query = new URLSearchParams(browser.search)
  const step = Number(query.get('step'))
  const mode = query.get('mode')
  const flow = query.get('flow')
  const edit = query.get('edit')
  const target = query.get('target')
  const overlay = query.get('overlay')
  const radius = query.get('radius')
  const searchZip = query.get('zip') || undefined
  const criteria = createSearchCriteria(searchZip)
  for (const key of criteriaKeys) criteria[key] = query.get(key) ?? ''

  return {
    route,
    origin: null,
    searchZip,
    criteria: criteriaKeys.some((key) => query.has(key)) ? criteria : undefined,
    radius: radius && Number.isFinite(Number(radius)) ? Number(radius) : undefined,
    providerId: query.get('provider') || undefined,
    providerIds: query.get('providers')?.split(','),
    step: step === 1 || step === 2 || step === 3 || step === 4 || step === 5 || step === 6 ? step : undefined,
    preferenceEdit: edit === 'care' || edit === 'priorities' ? edit : undefined,
    accountPath: flow === 'guided' || flow === 'direct' ? flow : undefined,
    accountMode: mode === 'signup' || mode === 'login' ? mode : undefined,
    afterSignIn: routeId(query.get('after') ?? ''),
    loadTarget: target === 'results' || target === 'matches' ? target : undefined,
    overlay: overlay === 'criteria' || overlay === 'inquiry' || overlay === 'match-info' ? overlay : undefined,
    overlayProviderId: query.get('recipient') || undefined,
  }
}
