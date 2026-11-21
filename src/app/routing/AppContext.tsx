import { useCallback, useState, type PropsWithChildren } from 'react'
import { readAccountSession, writeAccountSession } from '../../features/account/data/account-session'
import { createPreferences, readPreferences, savePreferences } from '../../features/preferences/data/preferences'
import { AppContext } from './app-context'
import { routeIds, type AppContextValue, type RouteId, type RouteLocation } from './route-types'

function baseLocation(route: RouteId): RouteLocation {
  return { route, origin: null }
}

function withoutOverlay(location: RouteLocation): RouteLocation {
  return { ...location, overlay: null, overlayProviderId: undefined }
}

export function AppContextProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState(readAccountSession)
  const [savedPreferences, setSavedPreferences] = useState(() => user ? readPreferences(user.email) : null)
  const [preferences, setPreferences] = useState(() => savedPreferences ?? createPreferences())
  const [currentLocation, setCurrentLocation] = useState<RouteLocation>(() => {
    const hashRoute = window.location.hash.replace(/^#[/]?/, '') as RouteId
    if (routeIds.includes(hashRoute)) return baseLocation(hashRoute)
    return baseLocation(user ? 'find-childcare' : 'guest-home')
  })

  const navigate = useCallback<AppContextValue['navigate']>((destination) => {
    const next = typeof destination === 'string' ? { route: destination } : destination
    setCurrentLocation((previous) => {
      const origin = next.origin === undefined
        ? next.route === previous.route ? previous.origin : previous
        : next.origin
      return {
        searchZip: previous.searchZip,
        ...next,
        origin: origin ? withoutOverlay(origin) : origin,
      }
    })
  }, [])

  const goBack = useCallback(() => {
    setCurrentLocation((location) => location.origin
      ?? { ...baseLocation(user ? 'find-childcare' : 'guest-home'), searchZip: location.searchZip })
  }, [user])

  const openOverlay = useCallback<AppContextValue['openOverlay']>((overlay, providerId) => {
    setCurrentLocation((location) => ({
      ...location,
      overlay,
      overlayProviderId: providerId ?? location.providerId,
    }))
  }, [])

  const closeOverlay = useCallback(() => setCurrentLocation(withoutOverlay), [])

  const startSession: AppContextValue['startSession'] = (account, inheritPreferences) => {
    const existing = inheritPreferences ? preferences : readPreferences(account.email)
    if (inheritPreferences) savePreferences(account.email, preferences)
    writeAccountSession(account)
    setUser(account)
    setSavedPreferences(existing)
    setPreferences(existing ?? createPreferences(currentLocation.searchZip))
  }

  function endSession() {
    writeAccountSession(null)
    setUser(null)
    setSavedPreferences(null)
    setPreferences(createPreferences())
    setCurrentLocation(baseLocation('guest-home'))
  }

  const completePreferences = () => {
    if (user) savePreferences(user.email, preferences)
    setSavedPreferences(preferences)
  }

  const value: AppContextValue = {
    session: user ? 'member' : 'guest',
    user,
    startSession,
    endSession,
    currentLocation,
    preferences,
    hasPreferences: savedPreferences !== null,
    updatePreferences: (changes) => setPreferences((current) => ({ ...current, ...changes })),
    completePreferences,
    navigate,
    goBack,
    openOverlay,
    closeOverlay,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
