import type { PriorityRating } from './PriorityRatingOption'
import { PriorityRatingRow } from './PriorityRatingRow'
import styles from './PriorityRating.module.css'

const priorities = [
  ['cost', 'Cost'],
  ['distance', 'Distance'],
  ['safety', 'Safety and inspections'],
  ['staff', 'Staff stability'],
  ['hours', 'Hours and schedule'],
  ['openings', 'Openings and wait time'],
  ['style', 'Program style'],
  ['experience', 'Parent experience'],
] as const

export type PriorityPreference = (typeof priorities)[number][0]
export type PriorityRatings = Partial<Record<PriorityPreference, PriorityRating | null>>

type PriorityRatingGroupProps = {
  values: PriorityRatings
  onValueChange: (preference: PriorityPreference, value: PriorityRating | null) => void
  disabled?: boolean
}

export function PriorityRatingGroup({ values, onValueChange, disabled }: PriorityRatingGroupProps) {
  return (
    <div className={styles.group} role="group" aria-label="Care priorities">
      {priorities.map(([key, label]) => (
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
