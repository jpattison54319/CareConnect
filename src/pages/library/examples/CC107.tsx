import { useState } from 'react'
import { ContextBackLink } from '../../../design-system/components/context-back-link/ContextBackLink'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import { MapResultsLayout } from '../../../features/programs/components/map/MapResultsLayout'
import type { DaycareCardVariant } from '../../../features/programs/components/results/DaycareCard'
import { DaycareCardList } from '../../../features/programs/components/results/DaycareCardList'
import { EmptyMatches, LoadingResults, type LoadingResultsVariant } from '../../../features/programs/components/results/LoadingResults'
import { ResultsToolbar, type AppliedFilter, type ResultsView } from '../../../features/programs/components/results/ResultsToolbar'
import { SavedProviderAction } from '../../../features/programs/components/tracking/SavedProviderAction'
import { SearchCriteriaDialog } from '../../../features/search/components/criteria/SearchCriteriaDialog'
import type { SearchCriteriaField, SearchCriteriaValues } from '../../../features/search/components/criteria/SearchCriteriaForm'
import { createCriteriaExampleValues, criteriaExampleOptions } from '../criteria-demo'
import { ExampleInquiryDialog } from '../ExampleInquiryDialog'
import { directListProviders, guestMapProviders, guestMarkers, matchedProviders, memberMarkers } from '../result-examples'
import styles from './CC107.module.css'

const cases = [
  ['guest', 'Guest search results'],
  ['member', 'Member search results'],
  ['match', 'Ranked matches'],
  ['signed-in-reference', 'Signed-in card reference'],
  ['guest-search', 'Loading guest search'],
  ['member-search', 'Loading member search'],
  ['member-matches', 'Loading member matches'],
  ['empty', 'Before onboarding'],
] as const

type ExampleMode = (typeof cases)[number][0]
const filterNames: Record<SearchCriteriaField, string> = {
  zipCode: 'ZIP code', distance: 'Distance', childAge: 'Ages served', careStart: 'Care start',
  careType: 'Care type', schedule: 'Schedule', weeklyTuition: 'Weekly tuition',
}
const initialFilters = ['careType', 'childAge', 'schedule'] as const

function getInitialMode(): ExampleMode {
  const requested = new URLSearchParams(window.location.search).get('state')
  return cases.find(([id]) => id === requested)?.[0] ?? 'guest'
}

function toggleId(ids: readonly string[], id: string, include: boolean) {
  if (!include) return ids.filter(item => item !== id)
  return ids.includes(id) ? ids : [...ids, id]
}

function isLoading(mode: ExampleMode): mode is LoadingResultsVariant {
  return mode === 'guest-search' || mode === 'member-search' || mode === 'member-matches'
}

export default function CC107() {
  const [mode, setMode] = useState<ExampleMode>(getInitialMode)
  const [view, setView] = useState<ResultsView>('list')
  const [pinId, setPinId] = useState<string | null>(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [selectedIds, setSelectedIds] = useState<readonly string[]>([])
  const [boardIds, setBoardIds] = useState<readonly string[]>([])
  const [inquiryId, setInquiryId] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [criteria, setCriteria] = useState<SearchCriteriaValues>(() => ({
    ...createCriteriaExampleValues(), careType: 'daycare-centers', childAge: 'infant', schedule: 'weekdays',
  }))
  const [filters, setFilters] = useState<readonly AppliedFilter[]>(
    initialFilters.map(id => ({ id, label: filterNames[id] })),
  )

  const session = mode === 'guest' || mode === 'guest-search' || mode === 'empty' ? 'guest' : 'member'
  const guest = session === 'guest'
  const ranked = mode === 'match'
  const reference = mode === 'signed-in-reference'
  const withMap = ranked || view === 'map'
  const home = `/components/CC-103?canvas&view=${guest ? 'guest' : 'member'}`
  const board = `/components/CC-111?canvas&saved=${encodeURIComponent(boardIds.join(','))}`
  const find = { id: 'find', label: 'Find childcare', href: home }
  const links = guest ? [find] : [
    { id: 'matches', label: 'My matches', href: '/components/CC-107?canvas&state=match' },
    { id: 'board', label: 'My board', href: board }, find,
  ]
  const providers = ranked ? matchedProviders : withMap ? guestMapProviders : directListProviders
  const recipient = providers.find(provider => provider.id === inquiryId)

  function changeMode(next: ExampleMode) {
    setMode(next)
    setView('list')
    setPinId(null)
    setProfileOpen(false)
  }

  function viewProvider(id: string) {
    const query = new URLSearchParams({ canvas: '', session, provider: id, saved: boardIds.join(',') })
    if (withMap) query.set('from', 'map')
    window.location.assign(`/components/CC-109?${query}`)
  }

  function applyCriteria(values: SearchCriteriaValues) {
    const fields = Object.keys(filterNames) as SearchCriteriaField[]
    setFilters(fields.filter(id => values[id]).map(id => ({ id, label: filterNames[id] })))
    setSearchOpen(false)
  }

  const header = (
    <SiteHeader
      variant={guest ? 'guest-light' : 'member'}
      homeHref={home}
      items={links}
      activeId={ranked || mode === 'member-matches' || mode === 'member-search' ? 'matches' : 'find'}
      profile={guest ? undefined : {
        displayName: 'James P', open: profileOpen, onOpenChange: setProfileOpen, onLogout: () => changeMode('guest'),
      }}
      onLogin={() => window.location.assign('/components/CC-106?canvas&view=direct-login')}
      onJoin={() => window.location.assign('/components/CC-106?canvas&view=direct-signup')}
    />
  )

  function results(variant: DaycareCardVariant) {
    return (
      <DaycareCardList
        providers={reference ? [directListProviders[2]] : providers}
        variant={variant}
        columns={reference || withMap ? 1 : 2}
        openIdentity={withMap}
        selectedIds={selectedIds}
        onCompareChange={(id, checked) => setSelectedIds(ids => toggleId(ids, id, checked))}
        onView={viewProvider}
        onRequest={setInquiryId}
        boardAction={id => (
          <SavedProviderAction
            providerId={id}
            saved={boardIds.includes(id)}
            onSave={key => setBoardIds(ids => toggleId(ids, key, true))}
            onRemove={key => setBoardIds(ids => toggleId(ids, key, false))}
            onViewBoard={() => window.location.assign(board)}
          />
        )}
      />
    )
  }

  const toolbar = (
    <ResultsToolbar
      variant={ranked ? 'matches' : 'direct'}
      view={view}
      filters={filters}
      onViewChange={next => {
        if (!guest && next === 'map') changeMode('match')
        else setView(next)
      }}
      onAddFilter={() => setSearchOpen(true)}
      onRemoveFilter={id => {
        setFilters(items => items.filter(item => item.id !== id))
        setCriteria(previous => ({ ...previous, [id]: '' }))
      }}
      onCompare={() => {
        const query = new URLSearchParams({ canvas: '', session, selected: selectedIds.join(',') })
        window.location.assign(`/components/CC-110?${query}`)
      }}
      back={ranked ? undefined : <ContextBackLink href={home}>Back to homepage</ContextBackLink>}
    />
  )

  let example
  if (isLoading(mode)) {
    example = <LoadingResults variant={mode} header={header} />
  } else if (mode === 'empty') {
    example = <EmptyMatches header={header} onFindMatches={() => window.location.assign('/components/CC-105')} />
  } else if (reference) {
    example = <>{header}<div className={styles.reference}>{results(mode)}</div></>
  } else if (withMap) {
    example = (
      <>{header}
        <MapResultsLayout
          variant={ranked ? 'member' : 'guest'}
          markers={ranked ? memberMarkers : guestMarkers}
          selectedId={pinId}
          onSelect={setPinId}
          onViewProvider={viewProvider}
          toolbar={toolbar}
          results={results(mode)}
        />
      </>
    )
  } else {
    example = <>{header}{toolbar}{results(mode)}</>
  }

  return (
    <>
      <div className={styles.controls}>
        <label htmlFor="cc107-state">Results example</label>
        <select id="cc107-state" value={mode} onChange={event => changeMode(event.currentTarget.value as ExampleMode)}>
          {cases.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </div>
      <div className={styles.page}>{example}</div>
      {recipient && (
        <ExampleInquiryDialog
          key={recipient.id} recipient={recipient}
          onDismiss={() => setInquiryId(null)} onReturn={() => setInquiryId(null)}
        />
      )}
      <SearchCriteriaDialog
        open={searchOpen} context={session} values={criteria} options={criteriaExampleOptions}
        onFieldChange={(field, value) => setCriteria(previous => ({ ...previous, [field]: value }))}
        onSubmit={applyCriteria} onBack={() => setSearchOpen(false)} onDismiss={() => setSearchOpen(false)}
      />
    </>
  )
}
