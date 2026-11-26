import { useState } from 'react'
import { SearchHero } from '../../features/search/components/entry/SearchHero'
import { SearchBenefits } from '../../features/search/components/entry/SearchBenefits'
import { guidedSearchStart } from '../../app/routing/route-types'
import { useApp } from '../../app/routing/useApp'
import styles from './HomePage.module.css'

export function HomePage() {
  const { session, currentLocation, preferences, navigate, openOverlay } = useApp()
  const [zip, setZip] = useState(currentLocation.searchZip ?? preferences.zipCode)
  const isMember = session === 'member'
  const openSearch = () => openOverlay('criteria', undefined, zip)

  return (
    <div className={styles.page}>
      {isMember ? (
        <SearchHero
          variant="member"
          zipCode={zip}
          onZipCodeChange={setZip}
          onSubmit={({ zipCode }) => navigate({ route: 'matches', searchZip: zipCode })}
          onAdvancedSearch={openSearch}
        />
      ) : (
        <SearchHero
          variant="guest"
          onFindMatches={() => navigate({ ...guidedSearchStart, origin: null })}
          onAdvancedSearch={openSearch}
        />
      )}
      <SearchBenefits />
    </div>
  )
}
