import { useState } from 'react'
import { SearchHero } from '../../features/search/components/entry/SearchHero'
import { SearchBenefits } from '../../features/search/components/entry/SearchBenefits'
import { useApp } from '../../app/routing/useApp'
import styles from './HomePage.module.css'

export function HomePage() {
  const { session, currentLocation, preferences, navigate, updatePreferences } = useApp()
  const [zip, setZip] = useState(currentLocation.searchZip ?? preferences.zipCode)
  const isMember = session === 'member'

  return (
    <div className={styles.page}>
      <SearchHero
        variant={isMember ? 'member' : 'guest'}
        zipCode={zip}
        onZipCodeChange={setZip}
        onSubmit={({ zipCode }) => {
          if (isMember) {
            navigate({ route: 'matches', searchZip: zipCode, origin: null })
            return
          }
          updatePreferences({ zipCode })
          navigate({ route: 'onboarding', step: 1, searchZip: zipCode })
        }}
        onAdvancedSearch={() => {
          navigate({ ...currentLocation, searchZip: zip, overlay: 'criteria' })
        }}
      />
      <SearchBenefits />
    </div>
  )
}
