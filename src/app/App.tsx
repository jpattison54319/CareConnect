import { useApp } from './routing/useApp'
import { AppShell } from './layout/AppShell'
import { HomePage } from '../pages/home/HomePage'
import { ProfilePage } from '../pages/profile/ProfilePage'
import { ComparisonPage } from '../pages/comparison/ComparisonPage'
import { BoardPage } from '../pages/board/BoardPage'
import { PrototypePage } from '../pages/prototype/PrototypePage'
import { InquiryContainer } from '../features/programs/components/inquiry/InquiryContainer'
import { Text } from '../design-system/components/text/Text'
import { Button } from '../design-system/components/button/Button'
import styles from './App.module.css'

export function App() {
  const { currentLocation, navigate, goBack } = useApp()

  const renderRouteContent = () => {
    switch (currentLocation.route) {
      case 'guest-home':
      case 'find-childcare':
        return <HomePage />

      case 'provider-profile':
      case 'expanded-reviews':
        return <ProfilePage />

      case 'comparison':
        return <ComparisonPage />

      case 'board':
        return <BoardPage />

      case 'prototype':
        return <PrototypePage />

      default:
        // Placeholder for feature stories (CC-205..CC-216) before their owning stories wire them
        return (
          <div className={styles.placeholderContainer}>
            <div className={styles.placeholderCard}>
              <Text as="h2" variant="display-s">
                Route: {currentLocation.route}
              </Text>
              <Text as="p" tone="muted">
                {currentLocation.providerId && `Provider ID: ${currentLocation.providerId}`}
                {currentLocation.searchZip && `Search ZIP: ${currentLocation.searchZip}`}
              </Text>
              <div className={styles.placeholderActions}>
                <Button variant="secondary" onClick={goBack}>
                  Go Back
                </Button>
                <Button variant="primary" onClick={() => navigate('guest-home')}>
                  Home
                </Button>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <AppShell>
      {renderRouteContent()}
      {currentLocation.overlay === 'inquiry' && <InquiryContainer />}
    </AppShell>
  )
}
