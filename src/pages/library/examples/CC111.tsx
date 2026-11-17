import { useMemo, useState } from 'react'
import { AddToBoard } from '../../../features/programs/components/tracking/AddToBoard'
import { SavedProviderAction } from '../../../features/programs/components/tracking/SavedProviderAction'
import { BoardStatusCount, TrackingBoardLayout, TrackingColumn, type TrackingCardData, type TrackingColumnData } from '../../../features/programs/components/tracking/TrackingBoardLayout'
import { TrackingDaycareCard } from '../../../features/programs/components/tracking/TrackingDaycareCard'
import { TrackingMoveActions } from '../../../features/programs/components/tracking/TrackingMoveActions'
import { libraryProviders } from '../providers'
import styles from './CC111.module.css'

const components = [
  ['saved-action', 'SavedProviderAction'],
  ['add-to-board', 'AddToBoard'],
  ['card', 'TrackingDaycareCard'],
  ['column', 'TrackingColumn'],
  ['count', 'BoardStatusCount'],
  ['move', 'TrackingMoveActions'],
  ['board', 'TrackingBoardLayout'],
] as const

const columns = [
  { id: 'consideration', label: 'In consideration' },
  { id: 'toured', label: 'Toured' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'final-contenders', label: 'Final Contenders' },
  { id: 'chosen', label: 'Chosen' },
] as const

const sampleStages = [columns[0], columns[1], columns[3], columns[4]] as const

type Component = (typeof components)[number][0]
type SampleStage = (typeof sampleStages)[number]['id']

const stageProps: Record<SampleStage, Pick<TrackingCardData, 'note' | 'appearance' | 'back' | 'forward'>> = {
  consideration: { note: 'Request sent ✓', forward: columns[1] },
  toured: { note: 'Tour completed ✓', back: columns[0], forward: columns[3] },
  'final-contenders': { note: 'Top 2 choice · $275/wk', back: columns[1], forward: columns[4] },
  chosen: { note: '⭐ Chose Caregiver!', appearance: 'chosen', back: columns[3] },
}

const primrose = { id: 'primrose', name: 'Primrose School', location: 'Canal Winchester, OH', matchText: '98% Match' }
const littleOaks = { id: 'little-oaks', name: 'Little Oaks Childcare', location: 'Reynoldsburg, OH', matchText: '87 % Match', note: 'Next: Request information' }
const savedExample = libraryProviders[2]

function cardFor(stage: SampleStage): TrackingCardData {
  return { ...primrose, ...stageProps[stage] }
}

function boardColumns(stage: SampleStage): TrackingColumnData[] {
  return columns.map(column => ({
    ...column,
    cards: [
      ...(column.id === stage ? [cardFor(stage)] : []),
      ...(column.id === 'consideration' ? [{ ...littleOaks, reserveMoveSpace: stage !== 'consideration' }] : []),
    ],
  }))
}

export default function CC111() {
  const [component, setComponent] = useState<Component>('saved-action')
  const [stage, setStage] = useState<SampleStage>('consideration')
  const [resultSaved, setResultSaved] = useState(false)
  const [profileSaved, setProfileSaved] = useState(false)
  const [feedback, setFeedback] = useState('')
  const board = useMemo(() => boardColumns(stage), [stage])
  const activeColumn = board.find(column => column.id === stage)
  const card = cardFor(stage)
  const hasStage = component === 'card' || component === 'column' || component === 'move' || component === 'board'

  function openProvider(id: string) {
    setFeedback(`Open provider · ${id}`)
  }

  function move(id: string, destination: string) {
    setFeedback(`Move requested · ${id} → ${destination}`)
  }

  function specimen() {
    switch (component) {
      case 'saved-action':
        return (
          <SavedProviderAction
            providerId={savedExample.id}
            saved={resultSaved}
            onSave={id => { setResultSaved(true); setFeedback(`Saved · ${id}`) }}
            onViewBoard={id => setFeedback(`View on my board · ${id}`)}
            onRemove={id => { setResultSaved(false); setFeedback(`Removed from board · ${id}`) }}
          />
        )
      case 'add-to-board':
        return (
          <AddToBoard
            saved={profileSaved}
            onAdd={() => { setProfileSaved(true); setFeedback(`Saved · ${savedExample.id}`) }}
            onRemove={() => { setProfileSaved(false); setFeedback(`Removed from board · ${savedExample.id}`) }}
          />
        )
      case 'card':
        return <div className={styles.columnWidth}><TrackingDaycareCard card={card} onOpenProfile={openProvider} onMove={move} /></div>
      case 'column':
        return activeColumn && (
          <div className={styles.columnWidth}><TrackingColumn column={activeColumn} onOpenProfile={openProvider} onMove={move} /></div>
        )
      case 'count':
        return <div className={styles.counts}><BoardStatusCount count={2} compact /><BoardStatusCount count={1} /></div>
      case 'move':
        return <TrackingMoveActions providerName={card.name} back={card.back} forward={card.forward} onMove={destination => move(card.id, destination)} />
      case 'board':
        return (
          <TrackingBoardLayout
            key={stage}
            columns={board}
            title={stage === 'chosen' ? 'My daycare board' : undefined}
            onAddDaycare={() => setFeedback('Add daycare requested')}
            onOpenProfile={openProvider}
            onMove={move}
          />
        )
    }
  }

  return (
    <>
      <div className={styles.controls}>
        <label className={styles.field}>
          Component
          <select id="cc111-component" value={component} onChange={event => {
            setComponent(event.currentTarget.value as Component)
            setFeedback('')
          }}>
            {components.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        {hasStage && (
          <>
            <label className={styles.field}>
              Sample stage
              <select id="cc111-stage" value={stage} onChange={event => {
                setStage(event.currentTarget.value as SampleStage)
                setFeedback('')
              }}>
                {sampleStages.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
          </>
        )}
        <output className={styles.feedback}>{feedback}</output>
      </div>
      <div className={component === 'board' ? undefined : styles.specimen}>{specimen()}</div>
    </>
  )
}
