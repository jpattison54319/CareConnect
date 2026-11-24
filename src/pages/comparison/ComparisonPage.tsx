import { useState } from 'react'
import { routeHref } from '../../app/routing/browser-location'
import { useApp } from '../../app/routing/useApp'
import { ComparisonMatrix } from '../../features/programs/components/comparison/ComparisonMatrix'
import {
  getProviderById,
  toComparisonProvider,
} from '../../features/programs/data/providers'
import {
  getComparisonProviderIds,
  removeComparisonProviderId,
} from '../../features/programs/data/comparison-storage'
import { Text } from '../../design-system/components/text/Text'
import { Button } from '../../design-system/components/button/Button'
import styles from './ComparisonPage.module.css'

export function ComparisonPage() {
  const { currentLocation, navigate, goBack, openOverlay } = useApp()
  const [selectedIds, setSelectedIds] = useState(() =>
    [...new Set(currentLocation.providerIds ?? getComparisonProviderIds())],
  )

  const comparisonProviders = selectedIds
    .map((id) => getProviderById(id))
    .filter((p): p is NonNullable<typeof p> => p !== undefined)
    .map((p) => toComparisonProvider(p))

  // Find the highest score provider among selected
  const strongestFitId = comparisonProviders.reduce<string | undefined>((bestId, current) => {
    const currentProvider = getProviderById(current.id)
    if (!currentProvider) return bestId
    if (!bestId) return current.id
    const bestProvider = getProviderById(bestId)
    if (!bestProvider) return current.id
    return currentProvider.score > bestProvider.score ? current.id : bestId
  }, undefined)

  const handleRemove = (id: string) => {
    const updated = selectedIds.filter((selected) => selected !== id)
    removeComparisonProviderId(id)
    setSelectedIds(updated)
    navigate({ ...currentLocation, providerIds: updated }, { replace: true })
  }

  const backLabel = currentLocation.origin?.route === 'matches' ? 'Back to matches'
    : currentLocation.origin?.route === 'map' ? 'Back to map'
    : 'Back to search results'

  if (comparisonProviders.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <div className={styles.emptyCard}>
          <Text as="h2" variant="display-s">No providers selected for comparison</Text>
          <Text as="p" tone="muted">
            Select providers from search results or matches to compare them side by side.
          </Text>
          <div className={styles.emptyActions}>
            <Button variant="primary" onClick={() => goBack(currentLocation.origin ?? { route: 'results' })}>
              {backLabel}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <ComparisonMatrix
      providers={comparisonProviders}
      strongestFitId={strongestFitId}
      backHref={routeHref(currentLocation.origin ?? { route: 'results' })}
      backLabel={backLabel}
      onBack={() => goBack(currentLocation.origin ?? { route: 'results' })}
      onViewProfile={(id) => {
        navigate({
          route: 'provider-profile',
          providerId: id,
          origin: currentLocation,
        })
      }}
      onRequestInfo={(id) => {
        openOverlay('inquiry', id)
      }}
      onRemove={handleRemove}
    />
  )
}
