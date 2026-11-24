import { useCallback, useLayoutEffect, useMemo, useState, type PropsWithChildren } from 'react'
import { useLocation, useNavigate, type Location } from 'react-router'
import { readAccountSession, writeAccountSession } from '../../features/account/data/account-session'
import { createPreferences, readPreferences, savePreferences } from '../../features/preferences/data/preferences'
import { claimLegacyBoard } from '../../features/programs/data/board-storage-scope'
import { AppContext } from './app-context'
import { readBrowserLocation, routeHref, type NavigationState } from './browser-location'
import type { AppContextValue, RouteId, RouteLocation } from './route-types'

function withoutOverlay(location: RouteLocation): RouteLocation {
  return { ...location, overlay: null, overlayProviderId: undefined }
}

export function AppContextProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState(readAccountSession)
  const [savedPreferences, setSavedPreferences] = useState(() => readPreferences(user?.email))
  const [preferences, setPreferences] = useState(() => savedPreferences ?? createPreferences())
  const browser = useLocation() as Location<NavigationState | null>
  const browserNavigate = useNavigate()
  const home: RouteId = user ? 'find-childcare' : 'guest-home'
  const currentLocation = useMemo(() => readBrowserLocation(browser, home), [browser, home])

  useLayoutEffect(() => {
    claimLegacyBoard(user?.email.trim().toLowerCase() ?? 'guest')
  }, [user])

  const navigate = useCallback<AppContextValue['navigate']>((destination, options) => {
    const next = typeof destination === 'string' ? { route: destination } : destination
    const origin = next.origin === undefined
      ? next.route === currentLocation.route ? currentLocation.origin : currentLocation
      : next.origin
    const location = {
      searchZip: currentLocation.searchZip,
      ...next,
      origin: origin ? withoutOverlay(origin) : origin,
    }
    const state: NavigationState = {
      careconnect: location,
      previousHref: options?.replace ? browser.state?.previousHref : browser.pathname + browser.search,
      overlayEntry: !!location.overlay && (options?.replace ? browser.state?.overlayEntry : true),
    }
    browserNavigate(routeHref(location), { state, replace: options?.replace })
  }, [browser, browserNavigate, currentLocation])

  const goBack = useCallback<AppContextValue['goBack']>((fallback) => {
    const destination = fallback ?? currentLocation.origin ?? { route: home, searchZip: currentLocation.searchZip, origin: null }
    if (browser.state?.previousHref && (!fallback || browser.state.previousHref === routeHref(fallback))) {
      browserNavigate(-1)
    } else {
      navigate(destination, { replace: true })
    }
  }, [browser.state, browserNavigate, currentLocation, home, navigate])

  const openOverlay = useCallback<AppContextValue['openOverlay']>((overlay, providerId, searchZip) => {
    navigate({
      ...currentLocation,
      searchZip: searchZip ?? currentLocation.searchZip,
      overlay,
      overlayProviderId: providerId ?? currentLocation.providerId,
    }, {
      replace: !!currentLocation.overlay,
    })
  }, [currentLocation, navigate])

  const closeOverlay = useCallback(() => {
    if (!currentLocation.overlay) return
    if (browser.state?.overlayEntry) browserNavigate(-1)
    else navigate(withoutOverlay(currentLocation), { replace: true })
  }, [browser.state, browserNavigate, currentLocation, navigate])

  const startSession: AppContextValue['startSession'] = (account) => {
    claimLegacyBoard(user?.email.trim().toLowerCase() ?? 'guest')
    writeAccountSession(account)
    setUser(account)
    if (!savedPreferences) {
      const legacy = readPreferences(account.email)
      if (legacy) {
        savePreferences(legacy)
        setSavedPreferences(legacy)
        setPreferences(legacy)
      }
    }
  }

  function endSession() {
    if (savedPreferences) savePreferences(savedPreferences)
    writeAccountSession(null)
    setUser(null)
    setPreferences(savedPreferences ?? createPreferences())
    navigate({ route: 'guest-home', origin: null }, { replace: true })
  }

  const completePreferences = () => {
    savePreferences(preferences)
    setSavedPreferences(preferences)
  }

  const value: AppContextValue = {
    session: user ? 'member' : 'guest',
    user,
    startSession,
    endSession,
    currentLocation,
    preferences,
    savedPreferences,
    hasPreferences: savedPreferences !== null,
    updatePreferences: (changes) => setPreferences((current) => ({ ...current, ...changes })),
    resetPreferences: () => setPreferences(savedPreferences ?? createPreferences()),
    completePreferences,
    navigate,
    goBack,
    openOverlay,
    closeOverlay,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
