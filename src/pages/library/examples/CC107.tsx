import { useState } from 'react'
import { ABCNewtonCradle } from '../../../features/programs/components/results/ABCNewtonCradle'
import { CompareSelection } from '../../../features/programs/components/results/CompareSelection'
import { DaycareCard, type DaycareCardVariant } from '../../../features/programs/components/results/DaycareCard'
import { DaycareCardList } from '../../../features/programs/components/results/DaycareCardList'
import { FilterPill } from '../../../features/programs/components/results/FilterPill'
import { EmptyMatches, LoadingResults, type LoadingResultsVariant } from '../../../features/programs/components/results/LoadingResults'
import { MatchIndicator } from '../../../features/programs/components/results/MatchIndicator'
import { ProviderAttributes, ProviderInfoRow } from '../../../features/programs/components/results/ProviderAttributes'
import { ProviderIdentity } from '../../../features/programs/components/results/ProviderIdentity'
import { ResultsToolbar, type AppliedFilter, type ResultsToolbarProps, type ResultsView } from '../../../features/programs/components/results/ResultsToolbar'
import { SavedProviderAction } from '../../../features/programs/components/tracking/SavedProviderAction'
import { directListProviders, matchedProviders } from '../result-examples'
import styles from './CC107.module.css'

const components = [
  ['card', 'DaycareCard'],
  ['list', 'DaycareCardList'],
  ['toolbar', 'ResultsToolbar'],
  ['filter', 'FilterPill'],
  ['compare', 'CompareSelection'],
  ['identity', 'ProviderIdentity'],
  ['attributes', 'ProviderAttributes'],
  ['info-row', 'ProviderInfoRow'],
  ['match', 'MatchIndicator'],
  ['loading', 'LoadingResults'],
  ['cradle', 'ABCNewtonCradle'],
  ['empty', 'EmptyMatches'],
] as const

const cardVariants = [
  ['guest', 'Direct guest'],
  ['member', 'Direct member'],
  ['match', 'Ranked match'],
  ['signed-in-reference', 'Signed-in reference'],
] as const

const loadingVariants = [
  ['guest-search', 'Guest search'],
  ['member-search', 'Member search'],
  ['member-matches', 'Member matches'],
] as const

const sampleFilters = [
  { id: 'care', label: 'Care type' },
  { id: 'ages', label: 'Ages served' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'distance', label: 'Distance' },
] as const

type Component = (typeof components)[number][0]
type Report = (message: string) => void

function Cards({ list, variant, report }: { list: boolean; variant: DaycareCardVariant; report: Report }) {
  const [selectedIds, setSelectedIds] = useState<readonly string[]>([])
  const [savedId, setSavedId] = useState<string | null>(null)
  const ranked = variant === 'match'
  const reference = variant === 'signed-in-reference'
  const providers = ranked ? matchedProviders : reference ? [directListProviders[2]] : directListProviders

  const actions = {
    onCompareChange: (id: string, checked: boolean) => {
      setSelectedIds(ids => checked ? [...ids, id] : ids.filter(key => key !== id))
      report(`${checked ? 'Selected' : 'Cleared'} · ${id}`)
    },
    onView: (id: string) => report(`View daycare · ${id}`),
    onRequest: (id: string) => report(`Request info · ${id}`),
    onMatchInfo: (id: string) => report(`Match info · ${id}`),
  }

  function boardAction(id: string) {
    return (
      <SavedProviderAction
        providerId={id}
        saved={savedId === id}
        onSave={key => { setSavedId(key); report(`Saved · ${key}`) }}
        onViewBoard={key => report(`View on my board · ${key}`)}
        onRemove={key => { setSavedId(null); report(`Removed from board · ${key}`) }}
      />
    )
  }

  if (list) {
    return <DaycareCardList providers={providers} variant={variant} selectedIds={selectedIds} boardAction={boardAction} {...actions} />
  }

  const [provider] = providers
  return (
    <div className={ranked ? styles.rankedCard : styles.card}>
      <DaycareCard
        provider={provider}
        variant={variant}
        compared={selectedIds.includes(provider.id)}
        boardAction={reference ? boardAction(provider.id) : undefined}
        {...actions}
      />
    </div>
  )
}

function Toolbar({ variant, report }: { variant: ResultsToolbarProps['variant']; report: Report }) {
  const [view, setView] = useState<ResultsView>('list')
  const [filters, setFilters] = useState<readonly AppliedFilter[]>(sampleFilters.slice(0, 3))
  const nextFilter = sampleFilters.find(filter => !filters.some(item => item.id === filter.id))

  return (
    <ResultsToolbar
      variant={variant}
      view={view}
      filters={filters}
      onViewChange={next => { setView(next); report(next === 'map' ? 'Map view selected' : 'List view selected') }}
      onRemoveFilter={id => {
        setFilters(items => items.filter(filter => filter.id !== id))
        report(`Removed filter · ${id}`)
      }}
      onAddFilter={() => {
        if (nextFilter) {
          setFilters(items => [...items, nextFilter])
          report(`Added filter · ${nextFilter.id}`)
        } else {
          report('All sample filters are applied')
        }
      }}
      compareCount={2}
      onCompare={() => report('Compare providers requested')}
    />
  )
}

function Compare({ report }: { report: Report }) {
  const [checked, setChecked] = useState(false)
  const provider = matchedProviders[0]
  return (
    <CompareSelection checked={checked} providerName={provider.name} onChange={next => {
      setChecked(next)
      report(`${next ? 'Selected' : 'Cleared'} · ${provider.id}`)
    }} />
  )
}

export default function CC107() {
  const [component, setComponent] = useState<Component>('card')
  const [cardVariant, setCardVariant] = useState<DaycareCardVariant>('guest')
  const [toolbarVariant, setToolbarVariant] = useState<ResultsToolbarProps['variant']>('direct')
  const [loadingVariant, setLoadingVariant] = useState<LoadingResultsVariant>('guest-search')
  const [feedback, setFeedback] = useState('')
  const provider = matchedProviders[0]
  const cards = component === 'card' || component === 'list'

  function specimen() {
    switch (component) {
      case 'card':
      case 'list':
        return <Cards key={`${component}-${cardVariant}`} variant={cardVariant} list={component === 'list'} report={setFeedback} />
      case 'toolbar':
        return <Toolbar key={toolbarVariant} variant={toolbarVariant} report={setFeedback} />
      case 'filter':
        return <FilterPill label="Care type" onRemove={() => setFeedback('Remove filter requested · care')} />
      case 'compare':
        return <Compare report={setFeedback} />
      case 'identity':
        return <ProviderIdentity {...provider} onOpen={() => setFeedback(`Open provider · ${provider.id}`)} />
      case 'attributes':
        return <ProviderAttributes {...provider} />
      case 'info-row':
        return <ProviderInfoRow label="Availability" value={provider.availability} />
      case 'match':
        return (
          <div className={styles.matchExamples}>
            {[matchedProviders[0], matchedProviders[2], matchedProviders[3]].map(({ id, score, band }) => (
              <MatchIndicator key={id} score={score} band={band} onInfo={() => setFeedback(`Match info · ${id}`)} />
            ))}
          </div>
        )
      case 'loading':
        return <LoadingResults variant={loadingVariant} />
      case 'cradle':
        return <ABCNewtonCradle />
      case 'empty':
        return <EmptyMatches onFindMatches={() => setFeedback('Find your matches requested')} />
    }
  }

  return (
    <>
      <div className={styles.controls}>
        <label className={styles.field}>
          Component
          <select id="cc107-component" value={component} onChange={event => {
            setComponent(event.currentTarget.value as Component)
            setFeedback('')
          }}>
            {components.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        {cards && (
          <>
            <label className={styles.field}>
              Card variant
              <select id="cc107-card-variant" value={cardVariant} onChange={event => {
                setCardVariant(event.currentTarget.value as DaycareCardVariant)
                setFeedback('')
              }}>
                {cardVariants.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
          </>
        )}
        {component === 'toolbar' && (
          <>
            <label className={styles.field}>
              Toolbar variant
              <select id="cc107-toolbar-variant" value={toolbarVariant} onChange={event => {
                setToolbarVariant(event.currentTarget.value as ResultsToolbarProps['variant'])
                setFeedback('')
              }}>
                <option value="direct">Direct results</option>
                <option value="matches">Matches</option>
              </select>
            </label>
          </>
        )}
        {component === 'loading' && (
          <>
            <label className={styles.field}>
              Loading variant
              <select id="cc107-loading-variant" value={loadingVariant} onChange={event => setLoadingVariant(event.currentTarget.value as LoadingResultsVariant)}>
                {loadingVariants.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
          </>
        )}
        <output className={styles.feedback}>{feedback}</output>
      </div>
      <div className={styles.specimen} data-component={component}>{specimen()}</div>
    </>
  )
}
