import { useState } from 'react'
import { SearchHero } from '../../features/search/components/entry/SearchHero'
import { SearchBenefits } from '../../features/search/components/entry/SearchBenefits'
import { SearchCriteriaDialog } from '../../features/search/components/criteria/SearchCriteriaDialog'
import type {
  CriteriaOverlayContext,
  SearchCriteriaField,
  SearchCriteriaValues,
} from '../../features/search/components/criteria/SearchCriteriaForm'
import {
  createCriteriaExampleValues,
  criteriaExampleOptions,
} from '../library/criteria-demo'
import { useApp } from '../../app/routing/useApp'
import styles from './HomePage.module.css'

export function HomePage() {
  const { session, currentLocation, navigate, openOverlay, closeOverlay } = useApp()
  const [zip, setZip] = useState(currentLocation.searchZip || '43110')
  const [criteria, setCriteria] = useState<SearchCriteriaValues>(() =>
    createCriteriaExampleValues(session === 'member' ? 'member' : 'guest')
  )

  const isMember = session === 'member'
  const isSearchDialogOpen = currentLocation.overlay === 'criteria'
  const dialogContext: CriteriaOverlayContext = isMember ? 'member' : 'guest'

  const handleFieldChange = (field: SearchCriteriaField, value: string) => {
    setCriteria((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className={styles.page}>
      <SearchHero
        variant={isMember ? 'member' : 'guest'}
        zipCode={zip}
        onZipCodeChange={setZip}
        onSubmit={() => {
          navigate({
            route: 'onboarding',
            searchZip: zip,
            origin: currentLocation,
          })
        }}
        onAdvancedSearch={() => {
          openOverlay('criteria')
        }}
      />
      <SearchBenefits />

      {isSearchDialogOpen && (
        <SearchCriteriaDialog
          open={true}
          context={dialogContext}
          values={criteria}
          options={criteriaExampleOptions}
          onFieldChange={handleFieldChange}
          onSubmit={() => {
            closeOverlay()
            navigate({
              route: 'results',
              searchZip: zip,
              origin: currentLocation,
            })
          }}
          onBack={() => {
            closeOverlay()
          }}
          onDismiss={() => {
            closeOverlay()
          }}
        />
      )}
    </div>
  )
}
