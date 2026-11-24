import { useState } from 'react'
import { useApp } from '../../app/routing/useApp'
import { SearchCriteriaDialog } from '../../features/search/components/criteria/SearchCriteriaDialog'
import { createSearchCriteria, searchCriteriaOptions } from '../../features/search/data/search-criteria'

export function SearchCriteriaRoute() {
  const { currentLocation, session, navigate, closeOverlay } = useApp()
  const [values, setValues] = useState(() => currentLocation.criteria ?? createSearchCriteria(currentLocation.searchZip))

  return (
    <SearchCriteriaDialog
      open
      context={session}
      values={values}
      options={searchCriteriaOptions}
      onFieldChange={(field, value) => setValues((previous) => ({ ...previous, [field]: value }))}
      onSubmit={(criteria) => navigate({
        route: 'loading',
        loadTarget: 'results',
        criteria,
        searchZip: criteria.zipCode,
        origin: { ...currentLocation, overlay: null, overlayProviderId: undefined },
      }, { replace: true })}
      onBack={closeOverlay}
      onDismiss={closeOverlay}
    />
  )
}
