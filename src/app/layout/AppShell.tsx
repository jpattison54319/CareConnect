import { useState, type PropsWithChildren } from 'react'
import { SiteHeader } from '../../features/navigation/components/SiteHeader'
import type { HeaderNavigationItem } from '../../features/navigation/components/HeaderNavigation'
import { useApp } from '../routing/useApp'
import styles from './AppShell.module.css'

export function AppShell({ children }: PropsWithChildren) {
  const { session, setSession, user, setUser, currentLocation, navigate } = useApp()
  const [profileOpen, setProfileOpen] = useState(false)

  const isMember = session === 'member'

  const memberItems: HeaderNavigationItem[] = [
    {
      id: 'matches',
      label: 'My matches',
      href: '#matches',
      appearance: 'matches',
      onClick: (e) => {
        e.preventDefault()
        navigate('matches')
      },
    },
    {
      id: 'board',
      label: 'My board',
      href: '#board',
      appearance: 'board',
      onClick: (e) => {
        e.preventDefault()
        navigate('board')
      },
    },
    {
      id: 'find',
      label: 'Find childcare',
      href: '#find-childcare',
      appearance: 'find',
      onClick: (e) => {
        e.preventDefault()
        navigate('find-childcare')
      },
    },
  ]

  const guestItems: HeaderNavigationItem[] = [
    {
      id: 'find',
      label: 'Find childcare',
      href: '#onboarding',
      appearance: 'find',
      onClick: (e) => {
        e.preventDefault()
        navigate('onboarding')
      },
    },
  ]

  const activeId =
    currentLocation.route === 'matches'
      ? 'matches'
      : currentLocation.route === 'board'
        ? 'board'
        : currentLocation.route === 'find-childcare' || currentLocation.route === 'onboarding'
          ? 'find'
          : undefined

  const profile = isMember
    ? {
        displayName: user?.name || 'Caitlin Zimmerman',
        open: profileOpen,
        onOpenChange: setProfileOpen,
        onAccountSettings: () => {
          setProfileOpen(false)
        },
        onCareNeeds: () => {
          setProfileOpen(false)
          navigate('onboarding')
        },
        onLogout: () => {
          setProfileOpen(false)
          setUser(null)
          setSession('guest')
          navigate('guest-home')
        },
      }
    : undefined

  return (
    <div className={styles.appContainer}>
      <SiteHeader
        variant={isMember ? 'member' : 'guest-light'}
        homeHref={isMember ? '#find-childcare' : '#guest-home'}
        items={isMember ? memberItems : currentLocation.route === 'guest-home' ? [] : guestItems}
        activeId={activeId}
        profile={profile}
        onLogin={() => {
          setSession('member')
          navigate('find-childcare')
        }}
        onJoin={() => {
          navigate('onboarding')
        }}
      />
      <main className={styles.main}>{children}</main>
    </div>
  )
}
