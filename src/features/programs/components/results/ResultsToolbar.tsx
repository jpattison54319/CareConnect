import type { ReactNode } from 'react'
import { Button, IconButton } from '../../../../design-system/components/button/Button'
import { Icon } from '../../../../design-system/components/icon/Icon'
import { Text } from '../../../../design-system/components/text/Text'
import { FilterPill } from './FilterPill'
import styles from './ResultsToolbar.module.css'

export { FilterPill } from './FilterPill'
export type ResultsView = 'list' | 'map'
export type AppliedFilter = { id: string; label: string }

export type ResultsToolbarProps = {
  variant: 'direct' | 'matches'
  view?: ResultsView
  filters?: readonly AppliedFilter[]
  onViewChange?: (view: ResultsView) => void
  onRemoveFilter?: (id: string) => void
  onAddFilter?: () => void
  compareCount: number
  onCompare?: () => void
  back?: ReactNode
  className?: string
}

export function ResultsToolbar({
  variant,
  view = 'list',
  filters = [],
  onViewChange,
  onRemoveFilter,
  onAddFilter,
  compareCount,
  onCompare,
  back,
  className = '',
}: ResultsToolbarProps) {
  const isDirect = variant === 'direct'
  const alternateView = view === 'list' ? 'map' : 'list'
  const hasFilters = filters.length > 0 || !!onAddFilter
  const compare = onCompare && compareCount >= 2
    ? <Button className={styles.compare} onClick={onCompare}>Compare {compareCount} providers</Button>
    : null

  return (
    <div className={`${styles.toolbar} ${className}`} data-toolbar-variant={variant}>
      {back && <div className={styles.back}>{back}</div>}
      <div className={styles.titleRow}>
        {isDirect
          ? <Text as="h1" variant="display-l" tone="inherit" className={styles.title}>Search results</Text>
          : <h1 className={`${styles.title} ${styles.matchTitle}`}>Your matches</h1>}
        {isDirect && onViewChange && (
          <Button className={styles.view} onClick={() => onViewChange(alternateView)}>
            {alternateView === 'map' ? 'Map view' : 'List view'}
          </Button>
        )}
        {!isDirect && compare}
      </div>
      {isDirect && (hasFilters || compare) && (
        <div className={styles.filterRow}>
          {hasFilters && (
            <div className={styles.filters} role="group" aria-label="Applied filters">
              <Text variant="heading-1" tone="inherit">Filters:</Text>
              {filters.length > 0 && (
                <ul className={styles.pills}>
                  {filters.map(filter => (
                    <li key={filter.id}>
                      <FilterPill label={filter.label} onRemove={onRemoveFilter && (() => onRemoveFilter(filter.id))} />
                    </li>
                  ))}
                </ul>
              )}
              {onAddFilter && (
                <IconButton label="Add filter" variant="tertiary" icon={<Icon name="add" />} onClick={onAddFilter} />
              )}
            </div>
          )}
          {compare}
        </div>
      )}
    </div>
  )
}
