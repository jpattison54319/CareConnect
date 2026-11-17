import { useState } from 'react'
import { ContextBackLink } from '../../../design-system/components/context-back-link/ContextBackLink'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import { MapAttribution } from '../../../features/programs/components/map/MapAttribution'
import { DaycareMarker, MapInfoCard, MapMatchScore, type MapInfoPhase } from '../../../features/programs/components/map/MapMarkers'
import { MapResultsLayout } from '../../../features/programs/components/map/MapResultsLayout'
import { DaycareCardList } from '../../../features/programs/components/results/DaycareCardList'
import { ResultsToolbar } from '../../../features/programs/components/results/ResultsToolbar'
import { ExampleInquiryDialog } from '../ExampleInquiryDialog'
import { guestMapProviders as direct, guestMarkers, matchedProviders as results, memberMarkers } from '../result-examples'
import styles from './CC108.module.css'

const modes = [
  ['guest', 'Guest map results'],
  ['member', 'Member match map'],
  ['letter', 'Lettered marker'],
  ['score', 'Score marker'],
  ['info', 'Map info card phases'],
] as const
type Mode = (typeof modes)[number][0]

const phases = [
  ['', 'Interactive'],
  ['rest', 'Rest'],
  ['spin-1', 'Spin 1'],
  ['spin-2', 'Spin 2'],
  ['active', 'Active'],
] as const


const colorExamples = [results[0], results[2], results[3]]
const activeMap = '/components/CC-108?canvas&state=member'
const search = '/components/CC-103'

export default function CC108() {
  const [mode, setMode] = useState<Mode>(() => {
    const value = new URLSearchParams(window.location.search).get('state')
    return modes.find(([id]) => id === value)?.[0] ?? 'guest'
  })
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [compared, setCompared] = useState<readonly string[]>([])
  const [phase, setPhase] = useState<MapInfoPhase | ''>('')
  const [profileOpen, setProfileOpen] = useState(false)
  const [requestId, setRequestId] = useState<string | null>(null)
  const [filters, setFilters] = useState([
    { id: 'care', label: 'Care type' },
    { id: 'ages', label: 'Ages served' },
    { id: 'schedule', label: 'Schedule' },
  ])
  const member = mode === 'member'
  const composite = mode === 'guest' || member
  const providers = mode === 'guest' ? direct : results
  const activeProvider = providers.find(provider => provider.id === requestId)
  const lettersProvider = direct[2]

  function viewProvider(id: string) {
    const session = member || mode === 'score' || mode === 'info' ? 'member' : 'guest'
    const params = new URLSearchParams({ provider: id, session, from: 'map' })
    if (new URLSearchParams(window.location.search).has('canvas')) params.set('canvas', '')
    window.location.assign(`/components/CC-109?${params}`)
  }

  function compareProviders() {
    const query = new URLSearchParams({ canvas: '', session: member ? 'member' : 'guest', selected: compared.join(',') })
    window.location.assign(`/components/CC-110?${query}`)
  }

  function selectMode(next: Mode) {
    setMode(next)
    setSelectedId(null)
    setPhase('')
    setProfileOpen(false)
  }

  const example = composite ? (
    <>
      <SiteHeader
        variant={member ? 'member' : 'guest-light'}
        homeHref={search}
        items={member ? [
          { id: 'matches', label: 'My matches', href: activeMap },
          { id: 'board', label: 'My board', href: '/components/CC-111' },
          { id: 'find', label: 'Find childcare', href: search },
        ] : [{ id: 'find', label: 'Find childcare', href: search }]}
        activeId={member ? 'matches' : 'find'}
        onLogin={() => window.location.assign('/components/CC-106')}
        onJoin={() => window.location.assign('/components/CC-106')}
        profile={member ? { displayName: 'James P', open: profileOpen, onOpenChange: setProfileOpen, onLogout: () => selectMode('guest') } : undefined}
      />
      <MapResultsLayout
        variant={member ? 'member' : 'guest'}
        markers={member ? memberMarkers : guestMarkers}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onViewProvider={viewProvider}
        toolbar={<ResultsToolbar
          variant={member ? 'matches' : 'direct'}
          view="map"
          filters={filters}
          onRemoveFilter={id => setFilters(items => items.filter(item => item.id !== id))}
          onAddFilter={() => window.location.assign('/components/CC-112')}
          onViewChange={() => window.location.assign('/components/CC-107?canvas&state=guest')}
          onCompare={compareProviders}
          back={member ? undefined : <ContextBackLink href={search}>Back to homepage</ContextBackLink>}
        />}
        results={<DaycareCardList
          variant={member ? 'match' : 'guest'}
          providers={providers}
          columns={1}
          openIdentity
          selectedIds={compared}
          onCompareChange={(id, checked) => setCompared(ids => checked ? [...ids, id] : ids.filter(item => item !== id))}
          onView={viewProvider}
          onRequest={setRequestId}
        />}
      />
    </>
  ) : (
    <div className={styles.examples}>
      {mode === 'score' && <MapAttribution showExampleNotice className={styles.credit} />}
      {mode === 'letter' && (
        <DaycareMarker
          provider={lettersProvider}
          letter="A"
          open={selectedId === lettersProvider.id}
          onOpenChange={open => setSelectedId(open ? lettersProvider.id : null)}
          onViewProvider={viewProvider}
        />
      )}
      {mode !== 'letter' && colorExamples.map(provider => {
        const marker = {
          provider, score: provider.score, band: provider.band,
          open: selectedId === provider.id,
          onOpenChange: (open: boolean) => {
            setSelectedId(open ? provider.id : null)
            setPhase('')
          },
          onViewProvider: viewProvider,
        }
        return mode === 'info'
          ? <MapInfoCard key={provider.id} phase={phase || undefined} {...marker} />
          : <MapMatchScore key={provider.id} {...marker} />
      })}
    </div>
  )

  return (
    <>
      <div className={styles.controls}>
        <label htmlFor="cc108-example">Map example</label>
        <select id="cc108-example" value={mode} onChange={event => selectMode(event.currentTarget.value as Mode)}>
          {modes.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
        {mode === 'info' && (
          <>
            <label htmlFor="cc108-phase">Animation phase</label>
            <select id="cc108-phase" value={phase} onChange={event => setPhase(event.currentTarget.value as MapInfoPhase | '')}>
              {phases.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </>
        )}
      </div>
      {example}
      {activeProvider && (
        <ExampleInquiryDialog
          key={activeProvider.id}
          recipient={activeProvider}
          onDismiss={() => setRequestId(null)}
          onReturn={() => setRequestId(null)}
        />
      )}
    </>
  )
}
