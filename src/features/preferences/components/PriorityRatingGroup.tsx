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
}

export function PriorityRatingGroup({ values, onValueChange, disabled }: PriorityRatingGroupProps) {
  return (
    <div className={styles.group} role="group" aria-label="Care priorities">
      {carePriorityLabels.map(([key, label]) => (
        <PriorityRatingRow
          key={key}
          label={label}
          value={values[key] ?? null}
          disabled={disabled}
          onValueChange={(rating) => onValueChange(key, rating)}
        />
      ))}
    </div>
  )
}
