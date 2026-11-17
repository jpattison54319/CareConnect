import { useLayoutEffect, useRef, useState } from 'react'
import { Text } from '../../../design-system/components/text/Text'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import { AddToBoard } from '../../../features/programs/components/tracking/AddToBoard'
import { SavedProviderAction } from '../../../features/programs/components/tracking/SavedProviderAction'
import { TrackingBoardLayout, type TrackingCardData, type TrackingColumnData } from '../../../features/programs/components/tracking/TrackingBoardLayout'
import { libraryProviders } from '../providers'
import styles from './CC111.module.css'

const columns = [
  { id: 'consideration', label: 'In consideration' },
  { id: 'toured', label: 'Toured' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'final-contenders', label: 'Final Contenders' },
  { id: 'chosen', label: 'Chosen' },
] as const

type SampleStage = 'consideration' | 'toured' | 'final-contenders' | 'chosen'
type Example = SampleStage | 'saved-controls'
type ProviderId = (typeof libraryProviders)[number]['id']

const fixture = {
  consideration: { note: 'Request sent ✓', forward: columns[1] },
  toured: { note: 'Tour completed ✓', back: columns[0], forward: columns[3] },
  'final-contenders': { note: 'Top 2 choice · $275/wk', back: columns[1], forward: columns[4] },
  chosen: { note: '⭐ Chose Caregiver!', appearance: 'chosen', back: columns[3] },
} as const satisfies Record<SampleStage, Partial<TrackingCardData>>

const primrose = { id: 'primrose', name: 'Primrose School', location: 'Canal Winchester, OH', matchText: '98% Match' }
const littleOaks = { id: 'little-oaks', name: 'Little Oaks Childcare', location: 'Reynoldsburg, OH', matchText: '87 % Match', note: 'Next: Request information' }
const savedExample = libraryProviders[2]
const homeHref = '/components/CC-103'

function readSavedIds(): ReadonlySet<ProviderId> {
  const requested = new URLSearchParams(window.location.search).get('saved')?.split(',').map(id => id.trim())
  return new Set(libraryProviders.filter(provider => requested?.includes(provider.id)).map(provider => provider.id))
}

function boardCards(stage: SampleStage, savedIds: ReadonlySet<ProviderId>): TrackingColumnData[] {
  const extraCards = libraryProviders
    .filter(({ id }) => savedIds.has(id) && id !== primrose.id && id !== littleOaks.id)
    .map(({ id, name, location, score }) => ({
      id, name, location, matchText: `${score}% Match`, note: 'Next: Request information',
    }))

  return columns.map(column => ({
    ...column,
    cards: [
      ...(column.id === stage ? [{ ...primrose, ...fixture[stage] }] : []),
      ...(column.id === 'consideration' ? [{ ...littleOaks, reserveMoveSpace: stage !== 'consideration' }] : []),
      ...(column.id === 'consideration' ? extraCards : []),
    ],
  }))
}

export default function CC111() {
  const [example, setExample] = useState<Example>('consideration')
  const [savedIds, setSavedIds] = useState(readSavedIds)
  const [profileOpen, setProfileOpen] = useState(false)
  const params = new URLSearchParams(window.location.search)
  const board = useRef<HTMLDivElement>(null)
  const pendingFocus = useRef<string | null>(params.has('saved') ? savedIds.values().next().value ?? '' : null)
  const saved = savedIds.has(savedExample.id)
  const savedControls = example === 'saved-controls'

  useLayoutEffect(() => {
    const id = pendingFocus.current
    if (example === 'saved-controls' || id === null) return
    pendingFocus.current = null
    const card = board.current?.querySelector(`[data-tracking-provider="${CSS.escape(id)}"]`)
    const target = card?.querySelector('button') ?? board.current?.querySelector('h1')
    target?.focus()
  }, [example])

  function setSaved(next: boolean) {
    setSavedIds(previous => {
      const ids = new Set(previous)
      if (next) ids.add(savedExample.id)
      else ids.delete(savedExample.id)
      return ids
    })
  }

  function showOnBoard(id: string) {
    pendingFocus.current = id
    setExample('consideration')
  }

  function boardSearch() {
    const query = new URLSearchParams()
    if (savedIds.size > 0) query.set('saved', [...savedIds].join(','))
    if (params.has('canvas')) query.set('canvas', '')
    return query
  }

  function openProfile(id: string) {
    const query = new URLSearchParams({ provider: id, session: 'member', from: 'board' })
    for (const [key, value] of boardSearch()) query.set(key, value)
    window.location.assign(`/components/CC-109?${query}`)
  }

  function move(id: string, destination: string) {
    if (id === primrose.id && Object.hasOwn(fixture, destination)) setExample(destination as SampleStage)
  }

  return (
    <>
      <div className={styles.controls}>
        <label htmlFor="cc111-example">Board example</label>
        <select id="cc111-example" value={example} onChange={event => setExample(event.currentTarget.value as Example)}>
          <option value="consideration">In consideration</option>
          <option value="toured">Toured</option>
          <option value="final-contenders">Final contenders</option>
          <option value="chosen">Chosen</option>
          <option value="saved-controls">Saved-provider controls</option>
        </select>
      </div>
      {savedControls ? (
        <div className={styles.savedControls}>
          <Text as="h1" variant="heading-1">Ridge Mill KinderCare</Text>
          <div className={styles.sample}>
            <Text as="h2" variant="heading-3">Result action</Text>
            <SavedProviderAction
              providerId={savedExample.id}
              saved={saved}
              onSave={() => setSaved(true)}
              onViewBoard={showOnBoard}
              onRemove={() => setSaved(false)}
            />
          </div>
          <div className={styles.sample}>
            <Text as="h2" variant="heading-3">Profile action</Text>
            <AddToBoard saved={saved} onAdd={() => setSaved(true)} onRemove={() => setSaved(false)} />
          </div>
        </div>
      ) : (
        <>
          <SiteHeader
            variant="member"
            homeHref={homeHref}
            items={[
              { id: 'matches', label: 'My matches', href: '/components/CC-108?canvas&state=member' },
              { id: 'board', label: 'My board', href: `/components/CC-111?${boardSearch()}` },
              { id: 'find', label: 'Find childcare', href: homeHref },
            ]}
            activeId="board"
            profile={{
              displayName: 'James P',
              open: profileOpen,
              onOpenChange: setProfileOpen,
              onLogout: () => window.location.assign(homeHref),
            }}
          />
          <div ref={board}>
            <TrackingBoardLayout
              columns={boardCards(example, savedIds)}
              title={example === 'chosen' ? 'My daycare board' : undefined}
              onAddDaycare={() => window.location.assign('/components/CC-107?canvas&state=member')}
              onOpenProfile={openProfile}
              onMove={move}
            />
          </div>
        </>
      )}
    </>
  )
}
