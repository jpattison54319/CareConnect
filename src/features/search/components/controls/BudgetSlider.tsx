import type { CSSProperties } from 'react'
import styles from './BudgetSlider.module.css'

// Discrete values from 404:3842, 404:3856, 404:3871, 404:3887 and 404:3903.
const stops = [100, 250, 400, 550, 700] as const

export type BudgetValue = (typeof stops)[number]

type BudgetSliderProps = {
  label?: string
  value: BudgetValue
  onValueChange: (value: BudgetValue) => void
  name?: string
  disabled?: boolean
  className?: string
}

function formatAmount(value: BudgetValue) {
  if (value === 100) return '≤$100'
  if (value === 700) return '$700+'
  return `$${value}`
}

export function BudgetSlider({
  label = 'Weekly budget',
  value,
  onValueChange,
  name,
  disabled,
  className = '',
}: BudgetSliderProps) {
  const position = stops.indexOf(value)
  const index = Math.max(0, position)
  const amount = stops[index]
  const amountText = amount === 100 ? '100 dollars or less'
    : amount === 700 ? '700 dollars or more' : `${amount} dollars`

  return (
    <div className={`${styles.slider} ${className}`} style={{ '--position': `${index * 25}%` } as CSSProperties}>
      <div className={styles.amount} aria-hidden="true">
        <span className={styles.value}>{formatAmount(amount)}</span>
        <span>/ week</span>
      </div>
      <div className={styles.rail}>
        <input
          className={styles.input}
          type="range"
          name={name}
          aria-label={label}
          aria-valuetext={amountText + ' per week'}
          min={100}
          max={700}
          step={150}
          value={amount}
          disabled={disabled}
          onChange={(event) => {
            const next = stops.find((entry) => entry === event.target.valueAsNumber)
            if (next) onValueChange(next)
          }}
        />
        <div className={styles.positions} aria-hidden="true">
          <span className={styles.track} />
          {stops.map((stop, stopIndex) => (
            <span key={stop} className={styles.tick} style={{ insetInlineStart: `${stopIndex * 25}%` }}>
              <span>{formatAmount(stop)}</span>
            </span>
          ))}
          <span className={styles.thumb} />
        </div>
      </div>
    </div>
  )
}
