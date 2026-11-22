import { useState } from 'react'
import { useApp } from '../../app/routing/useApp'
import { TrackingBoardLayout } from '../../features/programs/components/tracking/TrackingBoardLayout'
import { buildTrackingBoardColumns, moveBoardCard } from '../../features/programs/data/tracking-board-storage'
import styles from './BoardPage.module.css'

export function BoardPage() {
  const { currentLocation, navigate } = useApp()
  const [columns, setColumns] = useState(buildTrackingBoardColumns)

  return (
    <div className={styles.page}>
      <TrackingBoardLayout
        columns={columns}
        onAddDaycare={() => navigate({ route: 'results', origin: currentLocation })}
        onOpenProfile={(providerId) => navigate({ route: 'provider-profile', providerId, origin: currentLocation })}
        onMove={(id, destination) => {
          moveBoardCard(id, destination)
          setColumns(buildTrackingBoardColumns())
        }}
      />
    </div>
  )
}
