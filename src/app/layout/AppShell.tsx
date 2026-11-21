import { useState, type PropsWithChildren } from 'react'
import { SiteHeader } from '../../features/navigation/components/SiteHeader'
import type { HeaderNavigationItem } from '../../features/navigation/components/HeaderNavigation'
import { useApp } from '../routing/useApp'
import type { RouteId } from '../routing/route-types'
import styles from './AppShell.module.css'

export function AppShell({ children }: PropsWithChildren) {
  const { session, user, currentLocation, navigate, endSession } = useApp()
  const [profileOpen, setProfileOpen] = useState(false)
  const { route } = currentLocation
  const member = session === 'member'
  const compactGuestHeader = !member && (route === 'onboarding' || currentLocation.accountPath === 'guided')
    || route === 'account-complete' && currentLocation.accountPath === 'guided'
  const home: RouteId = member ? 'find-childcare' : 'guest-home'

  function navItem(id: string, label: string, appearance: HeaderNavigationItem['appearance'], destination: RouteId): HeaderNavigationItem {
    return {
      id, label, appearance, href: '#' + destination,
      onClick: (event) => {
        event.preventDefault()
        if (member && destination === 'find-childcare' && route === 'matches') {
          navigate({ ...currentLocation, overlay: 'criteria' })
        } else {
          navigate({ route: destination, origin: null })
        }
      },
    }
  }

  const items = member ? [
    navItem('matches', 'My matches', 'matches', 'matches'),
    navItem('board', 'My board', 'board', 'board'),
    navItem('find', 'Find childcare', 'find', 'find-childcare'),
  ] : route === 'guest-home' ? [] : [navItem('find', 'Find childcare', 'find', 'onboarding')]

  const activeId = route === 'matches' ? 'matches' : route === 'board' ? 'board'
    : route === 'find-childcare' || route === 'onboarding' ? 'find' : undefined

  return (
    <div className={styles.appContainer}>
      <SiteHeader
        variant={member && !compactGuestHeader ? 'member' : 'guest-light'}
        homeHref={'#' + home}
        onHome={() => navigate({ route: home, origin: null })}
        items={compactGuestHeader ? [] : items}
        activeId={activeId}
        profile={user && !compactGuestHeader ? {
          displayName: user.name,
          open: profileOpen,
          onOpenChange: setProfileOpen,
          onCareNeeds: () => navigate({ route: 'onboarding', step: 1, searchZip: currentLocation.searchZip }),
          onLogout: endSession,
        } : undefined}
        onLogin={!member && !compactGuestHeader
          ? () => navigate({ route: 'account', accountMode: 'login', accountPath: 'direct' }) : undefined}
        onJoin={!member && !compactGuestHeader
          ? () => navigate({ route: 'account', accountMode: 'signup', accountPath: 'direct' }) : undefined}
      />
      <main className={styles.main}>{children}</main>
    </div>
  )
}
