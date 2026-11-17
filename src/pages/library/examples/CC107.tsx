import { useState } from 'react'
import { Button } from '../../../design-system/components/button/Button'
import { ContextBackLink } from '../../../design-system/components/context-back-link/ContextBackLink'
import { Dialog } from '../../../design-system/components/dialog/Dialog'
import { Icon } from '../../../design-system/components/icon/Icon'
import { Text } from '../../../design-system/components/text/Text'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import type { DaycareCardData, DaycareCardVariant } from '../../../features/programs/components/results/DaycareCard'
import { DaycareCardList } from '../../../features/programs/components/results/DaycareCardList'
import { EmptyMatches, LoadingResults, type LoadingResultsVariant } from '../../../features/programs/components/results/LoadingResults'
import { ProviderAttributes } from '../../../features/programs/components/results/ProviderAttributes'
import { ResultsToolbar, type ResultsView } from '../../../features/programs/components/results/ResultsToolbar'
import { libraryProviders } from '../providers'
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
type DemoPanel = { kind: 'compare' | 'filters' } | { kind: 'provider' | 'inquiry'; providerId: string }

const matchedProviders: readonly DaycareCardData[] = libraryProviders.map(provider => ({
  ...provider,
  careType: 'Childcare center',
  ageRange: 'Ages 6 weeks–5 years',
  tuitionContext: 'Full-time toddler',
  reportDate: 'November 2026',
  availability: 'Availability unknown',
}))

const directProviders = [0, 2, 1, 3].map(index => ({
  ...matchedProviders[index],
  name: index === 0 ? 'Primrose of Canal Winchester' : matchedProviders[index].name,
  location: 'Mentor, OH',
  miles: 2.4,
  weeklyTuition: 275,
}))

const filterOptions = [
  { id: 'care', label: 'Care type', description: 'Childcare centers' },
  { id: 'age', label: 'Ages served', description: 'Infant through preschool' },
  { id: 'schedule', label: 'Schedule', description: 'Full-time care' },
]

const home = '/components/CC-103'
const guestNavigation = [{ id: 'find', label: 'Find childcare', href: home }]
const memberNavigation = [
  { id: 'matches', label: 'My matches', href: '/components/CC-107?canvas&state=match' },
  { id: 'board', label: 'My board', href: '/components/CC-111' },
  ...guestNavigation,
]

function getInitialMode(): ExampleMode {
  const requested = new URLSearchParams(window.location.search).get('state')
  return cases.find(([id]) => id === requested)?.[0] ?? 'guest'
}

function setSelected(ids: readonly string[], id: string, checked: boolean) {
  if (!checked) return ids.filter(item => item !== id)
  return ids.includes(id) ? ids : [...ids, id]
}

function isLoading(mode: ExampleMode): mode is LoadingResultsVariant {
  return mode === 'guest-search' || mode === 'member-search' || mode === 'member-matches'
}

export default function CC107() {
  const [mode, setMode] = useState<ExampleMode>(getInitialMode)
  const [view, setView] = useState<ResultsView>('list')
  const [profileOpen, setProfileOpen] = useState(false)
  const [selectedIds, setSelectedIds] = useState<readonly string[]>([])
  const [filterIds, setFilterIds] = useState<readonly string[]>(filterOptions.map(filter => filter.id))
  const [boardIds, setBoardIds] = useState<readonly string[]>([])
  const [panel, setPanel] = useState<DemoPanel | null>(null)
  const guest = mode === 'guest' || mode === 'guest-search' || mode === 'empty'
  const isRanked = mode === 'match'
  const isReference = mode === 'signed-in-reference'
  const withMap = isRanked || view === 'map'
  const providers = isRanked ? matchedProviders : directProviders
  const selectedProvider = panel && 'providerId' in panel
    ? providers.find(provider => provider.id === panel.providerId)
    : undefined
  const selectedProviders = providers.filter(provider => selectedIds.includes(provider.id))

  function changeMode(next: ExampleMode) {
    setMode(next)
    setView('list')
    setProfileOpen(false)
  }

  const header = (
    <SiteHeader
      variant={guest ? 'guest-light' : 'member'}
      homeHref={home}
      items={guest ? guestNavigation : memberNavigation}
      activeId={isRanked || mode === 'member-matches' || mode === 'member-search' ? 'matches' : 'find'}
      profile={guest ? undefined : {
        displayName: 'James P',
        open: profileOpen,
        onOpenChange: setProfileOpen,
        onLogout: () => changeMode('guest'),
      }}
      onLogin={() => window.location.assign('/components/CC-106')}
      onJoin={() => window.location.assign('/components/CC-106')}
    />
  )

  function cardList(variant: DaycareCardVariant) {
    return (
      <DaycareCardList
        providers={isReference ? [directProviders[2]] : providers}
        variant={variant}
        columns={isReference || withMap ? 1 : 2}
        openIdentity={withMap}
        selectedIds={selectedIds}
        onCompareChange={(id, checked) => setSelectedIds(ids => setSelected(ids, id, checked))}
        onView={providerId => setPanel({ kind: 'provider', providerId })}
        onRequest={providerId => setPanel({ kind: 'inquiry', providerId })}
        boardAction={id => {
          const saved = boardIds.includes(id)
          return (
            <Button
              className={styles.boardButton}
              variant="tertiary"
              leadingIcon={<Icon name="card-add" />}
              aria-pressed={saved}
              onClick={() => setBoardIds(ids => setSelected(ids, id, !saved))}
            >
              {saved ? 'Saved to board' : 'Add to board'}
            </Button>
          )
        }}
      />
    )
  }

  const toolbar = (
    <ResultsToolbar
      variant={isRanked ? 'matches' : 'direct'}
      view={view}
      filters={filterOptions.filter(filter => filterIds.includes(filter.id))}
      onViewChange={setView}
      onAddFilter={() => setPanel({ kind: 'filters' })}
      onRemoveFilter={id => setFilterIds(ids => ids.filter(item => item !== id))}
      onCompare={() => setPanel({ kind: 'compare' })}
      back={isRanked ? undefined : <ContextBackLink href={home}>Back to homepage</ContextBackLink>}
    />
  )

  const map = (
    <img
      className={styles.map}
      src={`${import.meta.env.BASE_URL}assets/maps/mentor.png`}
      alt="Map of Mentor, Ohio"
    />
  )

  let example
  if (isLoading(mode)) {
    example = <LoadingResults variant={mode} header={header} />
  } else if (mode === 'empty') {
    example = <EmptyMatches header={header} onFindMatches={() => window.location.assign('/components/CC-105')} />
  } else {
    example = (
      <div className={styles.page}>
        {header}
        {isReference
          ? <div className={styles.reference}>{cardList(mode)}</div>
          : isRanked
            ? <div className={`${styles.split} ${styles.ranked}`}><div>{toolbar}{cardList(mode)}</div>{map}</div>
            : <>{toolbar}{withMap ? <div className={styles.split}>{cardList(mode)}{map}</div> : cardList(mode)}</>}
      </div>
    )
  }

  return (
    <>
      <div className={styles.controls}>
        <label htmlFor="cc107-state">Results example</label>
        <select id="cc107-state" value={mode} onChange={event => changeMode(event.currentTarget.value as ExampleMode)}>
          {cases.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </div>
      {example}
      <Dialog
        open={panel !== null}
        title={panel?.kind === 'filters' ? 'Filters' : panel?.kind === 'compare' ? 'Compare providers' : panel?.kind === 'inquiry' ? 'Request info' : selectedProvider?.name}
        description={panel?.kind === 'inquiry' ? selectedProvider?.name : undefined}
        variant={panel?.kind === 'inquiry' ? 'inquiry' : 'search'}
        onClose={() => setPanel(null)}
      >
        {panel?.kind === 'filters' && filterOptions.map(filter => (
          <label className={styles.filterOption} key={filter.id}>
            <input
              type="checkbox"
              checked={filterIds.includes(filter.id)}
              onChange={event => {
                const checked = event.currentTarget.checked
                setFilterIds(ids => setSelected(ids, filter.id, checked))
              }}
            />
            <Text variant="body-m">{filter.description}</Text>
          </label>
        ))}
        {panel?.kind === 'compare' && (
          selectedProviders.length > 0
            ? <ul className={styles.comparisonNames}>{selectedProviders.map(provider => <li key={provider.id}>{provider.name}</li>)}</ul>
            : <Text as="p" variant="body-m">Choose providers using the Compare checkboxes.</Text>
        )}
        {selectedProvider && panel?.kind === 'provider' && <ProviderAttributes {...selectedProvider} />}
        {selectedProvider && panel?.kind === 'inquiry' && (
          <Button variant="primary" onClick={() => window.location.assign('/components/CC-106')}>Open inquiry</Button>
        )}
      </Dialog>
    </>
  )
}
