import { useId } from 'react'
import { PriorityRatingOption, type PriorityRating } from './PriorityRatingOption'
import styles from './PriorityRating.module.css'

const values: readonly PriorityRating[] = [1, 2, 3, 4, 5]

type PriorityRatingRowProps = {
  label: string
  value: PriorityRating | null
  onValueChange: (value: PriorityRating | null) => void
  disabled?: boolean
  errorId?: string
}

export function PriorityRatingRow({ label, value, onValueChange, disabled, errorId }: PriorityRatingRowProps) {
  const id = useId()

  return (
    <div className={styles.row} role="group" aria-labelledby={id}>
      <span id={id} className={styles.label}>{label}</span>
      <div className={styles.choices}>
        {values.map((rating) => (
          <PriorityRatingOption
            key={rating}
            value={rating}
            label={label}
            selected={rating === value}
            disabled={disabled}
            errorId={errorId}
            onToggle={() => onValueChange(rating === value ? null : rating)}
          />
        ))}
      </div>
    </div>
  )
}
