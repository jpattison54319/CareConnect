import { Link, useLocation } from 'react-router'
import { getProviderById } from '../../features/programs/data/providers'
import { routeHref, type NavigationState } from '../routing/browser-location'
import type { RouteId, RouteLocation } from '../routing/route-types'
import styles from './AppShell.module.css'

const labels: Record<RouteId, string> = {
  'guest-home': 'Home',
  'find-childcare': 'Home',
  onboarding: 'Care preferences',
  account: 'Sign up',
  'account-complete': 'Sign up complete',
  'guest-search': 'Find childcare',
  loading: 'Searching',
  results: 'Search results',
  map: 'Map view',
  matches: 'My matches',
  'provider-profile': 'Provider details',
  'expanded-reviews': 'Reviews',
  comparison: 'Compare providers',
  board: 'My board',
  settings: 'Account settings',
  prototype: 'Prototype',
}

function labelFor(location: RouteLocation) {
  if (location.route === 'account' && location.accountMode === 'login') return 'Log in'
  if (location.route === 'provider-profile' && location.providerId) {
    const provider = getProviderById(location.providerId)
    return provider?.shortName || provider?.name || labels[location.route]
  }
  return labels[location.route]
}

export function Breadcrumbs({ location, home }: { location: RouteLocation; home: RouteId }) {
  const browser = useLocation()
  const isHome = (route: RouteId) => route === 'guest-home' || route === 'find-childcare'
  if (isHome(location.route)) return null

  const parents: RouteLocation[] = []
  const seen = new Set<RouteId>([location.route])
  for (let origin = location.origin; origin; origin = origin.origin) {
    if (!isHome(origin.route) && origin.route !== 'loading' && !seen.has(origin.route)) {
      seen.add(origin.route)
      parents.unshift(origin)
    }
  }

  if (location.route === 'map' && !seen.has('results')) {
    parents.push({ ...location, route: 'results', overlay: null, overlayProviderId: undefined })
  }
  if (location.route === 'expanded-reviews' && !seen.has('provider-profile')) {
    parents.push({ route: 'provider-profile', providerId: location.providerId })
  }

  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <ol>
        {[{ route: home }, ...parents].map((parent) => {
          const href = routeHref(parent)
          const state: NavigationState = { careconnect: parent, previousHref: browser.pathname + browser.search }
          return <li key={href}><Link to={href} state={state}>{labelFor(parent)}</Link></li>
        })}
        <li aria-current="page">{labelFor(location)}</li>
      </ol>
    </nav>
  )
}
