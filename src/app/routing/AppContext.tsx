import {
  useCallback,
  useState,
  type PropsWithChildren,
} from 'react'
import {
  clearDemoAccount,
  readDemoAccount,
  saveDemoAccount,
} from '../../features/account/data/demo-account-storage'
import { AppContext } from './app-context'
import type {
  AppContextValue,
  OverlayType,
  RouteId,
  RouteLocation,
  SessionType,
  UserSession,
} from './route-types'

const defaultLocation: RouteLocation = {
  route: 'guest-home',
  searchZip: '43110',
}

export function AppContextProvider({ children }: PropsWithChildren) {
  const [currentLocation, setCurrentLocation] = useState<RouteLocation>(() => {
    // Check if initial hash specifies a route
    if (typeof window !== 'undefined' && window.location.hash) {
      const hashRoute = window.location.hash.replace(/^#\/?/, '') as RouteId
      if (hashRoute) {
        return { route: hashRoute, searchZip: '43110' }
      }
    }
    return defaultLocation
  })

  const [session, setSessionState] = useState<SessionType>('guest')
  const [user, setUserState] = useState<UserSession | null>(() => {
    const existing = readDemoAccount()
    return existing ? { name: existing.name, email: existing.email } : null
  })

  const setSession = useCallback((newSession: SessionType) => {
    setSessionState(newSession)
    if (newSession === 'member') {
      if (!user) {
        const defaultMember = { name: 'Caitlin Zimmerman', email: 'caitlin@example.com' }
        setUserState(defaultMember)
        saveDemoAccount(defaultMember)
      }
    }
  }, [user])

  const setUser = useCallback((newUser: UserSession | null) => {
    setUserState(newUser)
    if (newUser) {
      saveDemoAccount(newUser)
    } else {
      clearDemoAccount()
    }
  }, [])

  const navigate = useCallback((destination: RouteLocation | RouteId) => {
    const nextLoc: RouteLocation =
      typeof destination === 'string' ? { route: destination } : destination

    // Automatically attach origin if none specified and moving between views
    setCurrentLocation((prev) => {
      const resolvedOrigin = nextLoc.origin !== undefined ? nextLoc.origin : prev
      const updated: RouteLocation = {
        searchZip: prev.searchZip,
        ...nextLoc,
        origin: nextLoc.route !== prev.route ? resolvedOrigin : prev.origin,
      }
      return updated
    })
  }, [])

  const goBack = useCallback(() => {
    setCurrentLocation((prev) => {
      if (prev.origin) {
        return prev.origin
      }
      return {
        route: session === 'member' ? 'find-childcare' : 'guest-home',
        searchZip: prev.searchZip,
      }
    })
  }, [session])

  const openOverlay = useCallback((overlay: Exclude<OverlayType, null>, providerId?: string) => {
    setCurrentLocation((prev) => ({
      ...prev,
      overlay,
      overlayProviderId: providerId ?? prev.providerId,
    }))
  }, [])

  const closeOverlay = useCallback(() => {
    setCurrentLocation((prev) => ({
      ...prev,
      overlay: null,
      overlayProviderId: undefined,
    }))
  }, [])

  const value: AppContextValue = {
    session,
    setSession,
    user,
    setUser,
    currentLocation,
    navigate,
    goBack,
    openOverlay,
    closeOverlay,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
