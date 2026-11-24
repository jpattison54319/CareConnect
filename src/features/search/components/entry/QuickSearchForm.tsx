import type { FormEvent } from 'react'
import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { MilesCounter } from '../controls/MilesCounter'
import { ZipCodeField } from '../controls/ZipCodeField'
import styles from './QuickSearchForm.module.css'

export type QuickSearchSelection = {
  zipCode: string
  radius?: number
}

export type QuickSearchFormProps = {
  zipCode: string
  onZipCodeChange: (zipCode: string) => void
  onSubmit: (selection: QuickSearchSelection) => void
  zipRequired?: boolean
  className?: string
} & (
  | { variant?: 'guest' }
  | { variant: 'member' | 'advanced-background'; onAdvancedSearch: () => void }
  | { variant: 'skip-signup'; radius: number; onRadiusChange: (radius: number) => void }
)

const actions = {
  guest: { main: 'Find your matches' },
  member: { main: 'View my matches', secondary: 'Find childcare' },
  'advanced-background': { main: 'Personalize your matches', secondary: 'Advanced Search' },
}

export function QuickSearchForm(props: QuickSearchFormProps) {
  const { zipCode, onZipCodeChange, onSubmit, className = '' } = props
  const zipRequired = props.zipRequired ?? props.variant !== 'member'

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (props.variant === 'skip-signup') {
      onSubmit({ zipCode, radius: props.radius })
    } else {
      onSubmit({ zipCode })
    }
  }

  if (props.variant === 'skip-signup') {
    return (
      <form className={`${styles.skipSearch} ${className}`} aria-label="Find caregivers without an account" onSubmit={submit}>
        <div className={styles.skipIntro}>
          <Text as="h1" variant="heading-1" tone="inherit">No account needed.</Text>
          <Text as="p" variant="caption" tone="inherit">View caregivers near a specific zip code.</Text>
        </div>
        <div className={styles.skipPanel}>
          <Text as="h2" variant="heading-1" tone="inherit">How far are you willing to travel?</Text>
          <MilesCounter
            className={styles.miles}
            value={props.radius}
            onValueChange={props.onRadiusChange}
          />
          <ZipCodeField
            appearance="from"
            className={styles.from}
            label="From"
            aria-label="Zip code"
            name="zipCode"
            value={zipCode}
            onValueChange={onZipCodeChange}
            required={zipRequired}
          />
        </div>
        <Button variant="primary" size="compact" type="submit" className={styles.skipButton}>View caregivers</Button>
      </form>
    )
  }

  const variant = props.variant ?? 'guest'
  if (props.variant === 'member') {
    return (
      <div className={styles.actions}>
        <Button variant="primary" className={styles.mainAction} onClick={() => onSubmit({ zipCode })}>
          {actions.member.main}
        </Button>
        <Button variant="secondary" className={styles.advancedAction} onClick={props.onAdvancedSearch}>
          {actions.member.secondary}
        </Button>
      </div>
    )
  }
  return (
    <form className={`${styles.quickSearch} ${className}`} data-variant={variant} aria-label="Search by zip code" onSubmit={submit}>
      <ZipCodeField
        appearance={variant === 'guest' ? 'hero-guest' : 'hero'}
        className={styles.zip}
        name="zipCode"
        value={zipCode}
        onValueChange={onZipCodeChange}
        required={zipRequired}
      />
      <div className={styles.actions}>
        <Button variant="primary" type="submit" className={styles.mainAction}>{actions[variant].main}</Button>
        {props.variant === 'advanced-background' && (
          <Button className={styles.advancedAction} onClick={props.onAdvancedSearch}>
            {actions[props.variant].secondary}
          </Button>
        )}
      </div>
    </form>
  )
}
