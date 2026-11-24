import { useState } from 'react'
import { useApp } from '../../app/routing/useApp'
import { TrackingBoardLayout } from '../../features/programs/components/tracking/TrackingBoardLayout'
import { buildTrackingBoardColumns, moveBoardCard } from '../../features/programs/data/tracking-board-storage'
import { removeSavedProviderId } from '../../features/programs/data/saved-providers-storage'
import styles from './BoardPage.module.css'

export function BoardPage() {
  const { currentLocation, navigate, user } = useApp()
  const email = user?.email
  const [columns, setColumns] = useState(() => buildTrackingBoardColumns(email))

  return (
    <div className={styles.page}>
      <TrackingBoardLayout
        columns={columns}
        onAddDaycare={() => navigate({ route: 'matches', origin: currentLocation })}
        onOpenProfile={(providerId) => navigate({ route: 'provider-profile', providerId, origin: currentLocation })}
        onRemove={(id) => {
          removeSavedProviderId(id, email)
          setColumns(buildTrackingBoardColumns(email))
        }}
        onMove={(id, destination) => {
          moveBoardCard(id, destination, email)
          setColumns(buildTrackingBoardColumns(email))
        }}
      />
    </div>
  )
}
