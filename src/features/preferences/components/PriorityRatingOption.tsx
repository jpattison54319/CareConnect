import styles from './PriorityRating.module.css'

export type PriorityRating = 1 | 2 | 3 | 4 | 5

type PriorityRatingOptionProps = {
  value: PriorityRating
  label: string
  selected: boolean
  onToggle: () => void
  disabled?: boolean
  errorId?: string
}

export function PriorityRatingOption({ value, label, selected, onToggle, disabled, errorId }: PriorityRatingOptionProps) {
  return (
    <button
      type="button"
      className={styles.option}
      aria-label={`${label}, ${value} of 5`}
      aria-pressed={selected}
      aria-invalid={!!errorId || undefined}
      aria-describedby={errorId}
      onClick={onToggle}
      disabled={disabled}
    >
      {value}
    </button>
  )
}
