import { useId } from 'react'
import { Text } from '../../../design-system/components/text/Text'
import type { PriorityRating } from './PriorityRatingOption'
import { carePriorityLabels } from '../data/priority-preferences'
import { PriorityRatingRow } from './PriorityRatingRow'
import styles from './PriorityRating.module.css'

export type PriorityPreference = (typeof carePriorityLabels)[number][0]
export type PriorityRatings = Partial<Record<PriorityPreference, PriorityRating | null>>

type PriorityRatingGroupProps = {
  values: PriorityRatings
  onValueChange: (preference: PriorityPreference, value: PriorityRating | null) => void
  disabled?: boolean
  showScale?: boolean
  error?: string
}

export function PriorityRatingGroup({ values, onValueChange, disabled, showScale, error }: PriorityRatingGroupProps) {
  const scaleId = useId()
  const errorId = useId()
  return (
    <div className={styles.group} role="group" aria-label="Care priorities" aria-describedby={showScale ? scaleId : undefined}>
      {error && <Text as="p" id={errorId} variant="body-s" tone="inherit" className={styles.error} role="alert">{error}</Text>}
      {showScale && (
        <Text as="p" id={scaleId} variant="caption" tone="inherit" className={styles.scale}>
          <span>1 = Lowest priority</span>
          <span>5 = Highest priority</span>
        </Text>
      )}
      {carePriorityLabels.map(([key, label]) => (
        <PriorityRatingRow
          key={key}
          label={label}
          value={values[key] ?? null}
          disabled={disabled}
          errorId={error && !values[key] ? errorId : undefined}
          onValueChange={(rating) => onValueChange(key, rating)}
        />
      ))}
    </div>
  )
}
