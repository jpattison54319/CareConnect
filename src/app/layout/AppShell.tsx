import { useLayoutEffect, useState, type PropsWithChildren } from 'react'
import { useNavigationType } from 'react-router'
import { SiteHeader } from '../../features/navigation/components/SiteHeader'
import type { HeaderNavigationItem } from '../../features/navigation/components/HeaderNavigation'
import { routeHref } from '../routing/browser-location'
import { useApp } from '../routing/useApp'
import type { RouteId } from '../routing/route-types'
import { Breadcrumbs } from './Breadcrumbs'
import styles from './AppShell.module.css'

export function AppShell({ children }: PropsWithChildren) {
  const { user, currentLocation, navigate, endSession } = useApp()
  const [profileOpen, setProfileOpen] = useState(false)
  const navigationType = useNavigationType()
  const { route, step, providerId, accountMode } = currentLocation
  const compactGuestHeader = (!user && (route === 'onboarding' || currentLocation.accountPath === 'guided'))
    || (route === 'account-complete' && currentLocation.accountPath === 'guided')
  const home: RouteId = user ? 'find-childcare' : 'guest-home'

  useLayoutEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [route, step, providerId, accountMode, navigationType])

  function navItem(id: string, label: string, appearance: HeaderNavigationItem['appearance'], destination: RouteId): HeaderNavigationItem {
    return {
      id, label, appearance, href: routeHref({ route: destination }),
      onClick: (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        if (route !== destination || currentLocation.overlay) navigate({ route: destination, origin: null })
      },
    }
  }

  const items = [
    navItem('matches', 'My matches', 'matches', 'matches'),
    navItem('board', 'My board', 'board', 'board'),
    navItem('find', 'Find childcare', 'find', user ? 'find-childcare' : 'onboarding'),
  ]
  const activeId = route === 'matches' ? 'matches' : route === 'board' ? 'board'
    : route === 'find-childcare' || route === 'onboarding' ? 'find' : undefined

  function openSettings() {
    setProfileOpen(false)
    if (route !== 'settings') navigate({ route: 'settings', origin: null })
  }

  return (
    <div className={styles.appContainer} data-fit={['onboarding', 'map', 'matches'].includes(route) ? route : undefined}>
      <div className={styles.sticky}>
        <SiteHeader
          variant={user && !compactGuestHeader ? 'member' : 'guest-light'}
          homeHref={routeHref({ route: home })}
          onHome={() => {
            if (route !== home || currentLocation.overlay) navigate({ route: home, origin: null })
          }}
          items={compactGuestHeader ? [] : items}
          activeId={activeId}
          profile={user && !compactGuestHeader ? {
            displayName: user.name,
            open: profileOpen,
            onOpenChange: setProfileOpen,
            onOpenProfile: openSettings,
            onAccountSettings: openSettings,
            onLogout: () => {
              setProfileOpen(false)
              endSession()
            },
          } : undefined}
          onLogin={!user && !compactGuestHeader
            ? () => navigate({ route: 'account', accountMode: 'login', accountPath: 'direct' }) : undefined}
          onJoin={!user && !compactGuestHeader
            ? () => navigate({ route: 'account', accountMode: 'signup', accountPath: 'direct' }) : undefined}
        />
        <Breadcrumbs location={currentLocation} home={home} />
      </div>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
