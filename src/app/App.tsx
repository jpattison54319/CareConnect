import { useApp } from './routing/useApp'
import { AppShell } from './layout/AppShell'
import { HomePage } from '../pages/home/HomePage'
import { GuestSearchPage } from '../pages/home/GuestSearchPage'
import { ProfilePage } from '../pages/profile/ProfilePage'
import { ComparisonPage } from '../pages/comparison/ComparisonPage'
import { BoardPage } from '../pages/board/BoardPage'
import { PrototypePage } from '../pages/prototype/PrototypePage'
import { AccountCompletionPage, AccountPage } from '../pages/account/AccountPage'
import { SettingsPage } from '../pages/account/SettingsPage'
import { MatchInfoDialog } from '../features/programs/components/results/MatchInfoDialog'
import { GuidedPage } from '../pages/guided/GuidedPage'
import { DiscoveryPage } from '../pages/discovery/DiscoveryPage'
import { LoadingPage } from '../pages/discovery/LoadingPage'
import { SearchCriteriaRoute } from '../pages/discovery/SearchCriteriaRoute'
import { InquiryContainer } from '../features/programs/components/inquiry/InquiryContainer'

export function App() {
  const { currentLocation, closeOverlay } = useApp()
  const { route, overlay, providerId } = currentLocation

  function content() {
    switch (route) {
      case 'guest-home':
      case 'find-childcare':
        return <HomePage key={route} />
      case 'onboarding':
        return <GuidedPage />
      case 'account':
        return <AccountPage key={(currentLocation.accountPath ?? 'direct') + ':' + (currentLocation.accountMode ?? 'signup')} />
      case 'account-complete':
        return <AccountCompletionPage />
      case 'guest-search':
        return <GuestSearchPage />
      case 'loading':
        return <LoadingPage />
      case 'results':
      case 'map':
      case 'matches':
        return <DiscoveryPage key={route} />
      case 'provider-profile':
      case 'expanded-reviews':
        return <ProfilePage key={providerId} />
      case 'comparison':
        return <ComparisonPage />
      case 'settings':
        return <SettingsPage />
      case 'board':
        return <BoardPage />
      case 'prototype':
        return <PrototypePage />
    }
  }

  return (
    <AppShell>
      {content()}
      {overlay === 'criteria' && <SearchCriteriaRoute />}
      {overlay === 'inquiry' && <InquiryContainer key={'inquiry:' + currentLocation.overlayProviderId} />}
      {overlay === 'match-info' && <MatchInfoDialog onClose={closeOverlay} />}
    </AppShell>
  )
}
