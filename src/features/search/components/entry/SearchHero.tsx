import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { QuickSearchForm, type QuickSearchSelection } from './QuickSearchForm'
import styles from './SearchHero.module.css'

const compareSummary = 'Explore tuition, openings, and parent experiences as you compare childcare options.'
const caregiverSrc = `${import.meta.env.BASE_URL}assets/search/caregiver.webp`

export type SearchHeroProps = {
  onAdvancedSearch: () => void
  className?: string
} & (
  | { variant: 'guest'; onFindMatches: () => void }
  | {
    variant?: 'guest' | 'member' | 'advanced-background'
    onFindMatches?: never
    zipCode: string
    onZipCodeChange: (zipCode: string) => void
    onSubmit: (selection: QuickSearchSelection) => void
    zipRequired?: boolean
  }
)

export function SearchHero(props: SearchHeroProps) {
  const { variant = 'guest', onAdvancedSearch, className = '' } = props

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
          {props.onFindMatches ? (
            <Button variant="primary" className={styles.findMatches} onClick={props.onFindMatches}>Find your matches</Button>
          ) : (
            <QuickSearchForm
              {...(variant === 'guest' ? { variant } : { variant, onAdvancedSearch })}
              zipCode={props.zipCode}
              onZipCodeChange={props.onZipCodeChange}
              onSubmit={props.onSubmit}
              zipRequired={props.zipRequired}
            />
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
