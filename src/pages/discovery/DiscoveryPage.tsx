import { useState, type MouseEvent } from 'react'
import { useLocation } from 'react-router'
import { isComparisonDesignB, routeHref } from '../../app/routing/browser-location'
import { useApp } from '../../app/routing/useApp'
import { Text } from '../../design-system/components/text/Text'
import { filterProviders } from '../../features/programs/data/filter-providers'
import { ContextBackLink } from '../../design-system/components/context-back-link/ContextBackLink'
import { DaycareCardList } from '../../features/programs/components/results/DaycareCardList'
import { ComparisonTray } from '../../features/programs/components/results/ComparisonTray'
import { useComparisonMotion } from '../../features/programs/components/results/useComparisonMotion'
import trayStyles from '../../features/programs/components/results/ComparisonTray.module.css'
import { EmptyMatches } from '../../features/programs/components/results/LoadingResults'
import { ResultsToolbar, type ResultsView } from '../../features/programs/components/results/ResultsToolbar'
import { MapResultsLayout } from '../../features/programs/components/map/MapResultsLayout'
import { addComparisonProviderId, getComparisonProviderIds, removeComparisonProviderId } from '../../features/programs/data/comparison-storage'
import { makeMapMarkers } from '../../features/programs/data/map-providers'
import { getAllProviders, getMatchedProviders, toDaycareCardData } from '../../features/programs/data/providers'
import { createSearchCriteria, describeCriteria } from '../../features/search/data/search-criteria'
import type { SearchCriteriaField } from '../../features/search/components/criteria/SearchCriteriaForm'
import styles from './DiscoveryPage.module.css'

const directOrder = ['primrose', 'ridge-mill', 'little-oaks', 'kiwi']
const directProviders = [...getAllProviders()].sort((first, second) => directOrder.indexOf(first.id) - directOrder.indexOf(second.id))

export function DiscoveryPage() {
  const { session, currentLocation, hasPreferences, updatePreferences, navigate, openOverlay } = useApp()
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState(getComparisonProviderIds)
  const designB = isComparisonDesignB(useLocation().search)
  const { root, layer, flyingId, change } = useComparisonMotion(designB)
  const member = session === 'member'
  const matches = currentLocation.route === 'matches'
  const view: ResultsView = currentLocation.route === 'map' || matches ? 'map' : 'list'
  const home = member ? 'find-childcare' : 'guest-home'
  const criteria = currentLocation.criteria ?? createSearchCriteria(currentLocation.searchZip)
  const filters = matches ? [] : describeCriteria(criteria)
  const providers = matches ? getMatchedProviders() : filterProviders(view === 'map' ? getAllProviders() : directProviders, criteria)

  if (matches && !hasPreferences) {
    return <EmptyMatches onFindMatches={() => {
      if (currentLocation.searchZip) updatePreferences({ zipCode: currentLocation.searchZip })
      navigate({ route: 'onboarding', step: 1 })
    }} />
  }

  function changeView(next: ResultsView) {
    navigate({ ...currentLocation, route: next === 'map' ? 'map' : 'results', origin: currentLocation.origin })
  }

  function removeFilter(id: string) {
    const next = { ...criteria, [id as SearchCriteriaField]: '' }
    navigate({ ...currentLocation, criteria: next, searchZip: next.zipCode })
  }

  function viewProvider(providerId: string) {
    navigate({ route: 'provider-profile', providerId, origin: currentLocation })
  }

  function changeSelection(id: string, checked: boolean, fromTray = false) {
    change(id, checked, () => {
      setSelectedIds(checked ? addComparisonProviderId(id) : removeComparisonProviderId(id))
    }, fromTray)
  }

  function compare() {
    navigate({ route: 'comparison', providerIds: selectedIds, origin: currentLocation })
  }

  const tray = designB && selectedIds.length > 0 && <ComparisonTray
    ids={selectedIds}
    flyingId={flyingId}
    onRemove={id => changeSelection(id, false, true)}
    onCompare={compare}
  />

  const toolbar = (
    <ResultsToolbar
      variant={matches ? 'matches' : 'direct'}
      view={view}
      filters={filters}
      onViewChange={changeView}
      onRemoveFilter={removeFilter}
      onAddFilter={view === 'list' ? () => openOverlay('criteria') : undefined}
      compareCount={selectedIds.length}
      onCompare={designB ? undefined : compare}
    />
  )

  const list = providers.length === 0
    ? <Text as="p" variant="body-l" role="status" className={styles.empty}>No providers match your filters.</Text>
    : <DaycareCardList
      providers={providers.map((provider) => toDaycareCardData(provider))}
      variant={matches ? 'match' : session}
      columns={view === 'map' ? 1 : 2}
      selectedIds={selectedIds}
      uniformHeight={!matches}
      openIdentity={view === 'map'}
      onCompareChange={changeSelection}
      onView={viewProvider}
      onRequest={(id) => openOverlay('inquiry', id)}
      onMatchInfo={matches ? () => openOverlay('match-info') : undefined}
    />

  return <div ref={root} className={styles.page} data-view={view}>
    {!matches && <ContextBackLink className={styles.back} href={routeHref({ route: home })}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault()
        navigate({ route: home, origin: null })
      }}>Back to homepage</ContextBackLink>}
    {view === 'map' && tray}
    {view === 'map' ? <MapResultsLayout
      variant={matches ? 'member' : 'guest'}
      fitViewport
      toolbar={toolbar}
      results={list}
      markers={makeMapMarkers(providers, matches)}
      selectedId={selectedMarker}
      onSelect={setSelectedMarker}
      onViewProvider={viewProvider}
    /> : <>{toolbar}{tray}{list}</>}
    {designB && <div ref={layer} className={trayStyles.layer} aria-hidden="true" inert />}
  </div>
}
