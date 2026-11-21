import { useState } from 'react'
import { useApp } from '../../app/routing/useApp'
import { TrackingBoardLayout } from '../../features/programs/components/tracking/TrackingBoardLayout'
import {
  buildTrackingBoardColumns,
  moveBoardCard,
} from '../../features/programs/data/tracking-board-storage'
import { Text } from '../../design-system/components/text/Text'
import { Button } from '../../design-system/components/button/Button'
import styles from './BoardPage.module.css'

export function BoardPage() {
  const { session, currentLocation, navigate } = useApp()
  const [columns, setColumns] = useState(() => buildTrackingBoardColumns())

  const handleMove = (id: string, destination: string) => {
    moveBoardCard(id, destination)
    setColumns(buildTrackingBoardColumns())
  }

  const handleOpenProfile = (id: string) => {
    navigate({
      route: 'provider-profile',
      providerId: id,
      origin: currentLocation,
    })
  }

  const handleAddDaycare = () => {
    navigate({
      route: 'results',
      origin: currentLocation,
    })
  }

  if (session === 'guest') {
    return (
      <div className={styles.guestContainer}>
        <div className={styles.guestCard}>
          <Text as="h2" variant="display-s">Daycare Tracking Board</Text>
          <Text as="p" tone="muted">
            Track inquiries, tour dates, and decisions across all your prospective providers.
            Sign in to access and manage your board.
          </Text>
          <div className={styles.guestActions}>
            <Button
              variant="primary"
              onClick={() => {
                navigate({ route: 'account', accountMode: 'login', accountPath: 'direct', afterSignIn: 'board' })
              }}
            >
              Sign in to view my board
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                navigate('guest-home')
              }}
            >
              Back to home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <TrackingBoardLayout
        columns={columns}
        onAddDaycare={handleAddDaycare}
        onOpenProfile={handleOpenProfile}
        onMove={handleMove}
      />
    </div>
  )
}
