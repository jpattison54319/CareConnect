import { useState, type PropsWithChildren } from 'react'
import { SiteHeader } from '../../features/navigation/components/SiteHeader'
import type { HeaderNavigationItem } from '../../features/navigation/components/HeaderNavigation'
import { useApp } from '../routing/useApp'
import type { RouteId } from '../routing/route-types'
import styles from './AppShell.module.css'

export function AppShell({ children }: PropsWithChildren) {
  const { user, currentLocation, navigate, resetPreferences, endSession } = useApp()
  const [profileOpen, setProfileOpen] = useState(false)
  const { route } = currentLocation
  const compactGuestHeader = (!user && (route === 'onboarding' || currentLocation.accountPath === 'guided'))
    || (route === 'account-complete' && currentLocation.accountPath === 'guided')
  const home: RouteId = user ? 'find-childcare' : 'guest-home'

  function navItem(id: string, label: string, appearance: HeaderNavigationItem['appearance'], destination: RouteId): HeaderNavigationItem {
    return {
      id, label, appearance, href: '#' + destination,
      onClick: (event) => {
        event.preventDefault()
        if (user && destination === 'find-childcare' && route === 'matches') {
          navigate({ ...currentLocation, overlay: 'criteria' })
        } else {
          navigate({ route: destination, origin: null })
        }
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
    navigate({ route: 'settings', origin: null })
  }

  return (
    <div className={styles.appContainer}>
      <SiteHeader
        variant={user && !compactGuestHeader ? 'member' : 'guest-light'}
        homeHref={'#' + home}
        onHome={() => navigate({ route: home, origin: null })}
        items={compactGuestHeader ? [] : items}
        activeId={activeId}
        profile={user && !compactGuestHeader ? {
          displayName: user.name,
          open: profileOpen,
          onOpenChange: setProfileOpen,
          onOpenProfile: openSettings,
          onAccountSettings: openSettings,
          onCareNeeds: () => {
            resetPreferences()
            navigate({ route: 'onboarding', step: 1 })
          },
          onLogout: endSession,
        } : undefined}
        onLogin={!user && !compactGuestHeader
          ? () => navigate({ route: 'account', accountMode: 'login', accountPath: 'direct' }) : undefined}
        onJoin={!user && !compactGuestHeader
          ? () => navigate({ route: 'account', accountMode: 'signup', accountPath: 'direct' }) : undefined}
      />
      <main className={styles.main}>{children}</main>
    </div>
  )
}
