import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { QuickSearchForm, type QuickSearchSelection } from './QuickSearchForm'
import styles from './SearchHero.module.css'

const compareSummary = 'Explore tuition, openings, and parent experiences as you compare childcare options.'
const caregiverSrc = `${import.meta.env.BASE_URL}assets/search/caregiver.webp`

export interface SearchHeroProps {
  variant?: 'guest' | 'member' | 'advanced-background'
  zipCode: string
  onZipCodeChange: (zipCode: string) => void
  onSubmit: (selection: QuickSearchSelection) => void
  onAdvancedSearch: () => void
  zipRequired?: boolean
  className?: string
}

export function SearchHero({
  variant = 'guest',
  zipCode,
  onZipCodeChange,
  onSubmit,
  onAdvancedSearch,
  zipRequired,
  className = '',
}: SearchHeroProps) {
  const form = { zipCode, onZipCodeChange, onSubmit, zipRequired }

  return (
    <section className={`${styles.hero} ${className}`} data-variant={variant}>
      <div className={styles.body}>
        <div className={styles.intro}>
          <Text as="h1" variant="display-l" tone="inherit" className={styles.title}>
            Find childcare that fits your family.
          </Text>
          <Text as="p" tone="inherit" className={styles.summary}>
            {variant === 'guest'
              ? 'Personalize your childcare search and manage your application process.'
              : compareSummary}
          </Text>
          {variant === 'guest' ? (
            <QuickSearchForm {...form} />
          ) : (
            <QuickSearchForm {...form} variant={variant} onAdvancedSearch={onAdvancedSearch} />
          )}
        </div>
        {variant === 'guest' && (
          <div className={styles.discover}>
            <Text as="h2" variant="display-s" tone="inherit">Discover what’s available</Text>
            <Text as="p" tone="inherit">{compareSummary}</Text>
            <Button className={styles.browse} onClick={onAdvancedSearch}>Search Daycares</Button>
          </div>
        )}
      </div>
      <div className={styles.media}>
        <img
          className={styles.photo}
          src={caregiverSrc}
          width={1938}
          height={811}
          alt=""
        />
      </div>
    </section>
  )
}
