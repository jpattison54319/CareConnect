import minus from './miles-minus.svg'
import plus from './miles-plus.svg'
import styles from './MilesCounter.module.css'

const MIN_MILES = 0
const MAX_MILES = 25

type MilesCounterProps = {
  value: number
  onValueChange: (value: number) => void
  label?: string
  disabled?: boolean
  className?: string
}

export function MilesCounter({
  value,
  onValueChange,
  label = 'Travel distance',
  disabled,
  className = '',
}: MilesCounterProps) {
  const miles = Math.min(MAX_MILES, Math.max(MIN_MILES, Math.round(value)))

  return (
    <div className={`${styles.counter} ${className}`} role="group" aria-label={label}>
      <button
        className={styles.control}
        type="button"
        aria-label="Decrease travel distance by one mile"
        disabled={disabled || miles === MIN_MILES}
        onClick={() => onValueChange(miles - 1)}
      >
        <img src={minus} alt="" />
      </button>
      <output className={styles.value}>
        <span className={styles.number}>{miles}</span>
        <span>Miles</span>
      </output>
      <button
        className={styles.control}
        type="button"
        aria-label="Increase travel distance by one mile"
        disabled={disabled || miles === MAX_MILES}
        onClick={() => onValueChange(miles + 1)}
      >
        <img src={plus} alt="" />
      </button>
    </div>
  )
}
