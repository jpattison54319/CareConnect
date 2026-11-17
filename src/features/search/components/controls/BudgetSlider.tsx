import type { CSSProperties } from 'react'
import styles from './BudgetSlider.module.css'

// 404:3842, 404:3856, 404:3871, 404:3887 and 404:3903.
const stops = [
  { value: 100, thumb: 8, fill: 4 },
  { value: 250, thumb: 149, fill: 150 },
  { value: 400, thumb: 300, fill: 300 },
  { value: 550, thumb: 446, fill: 450 },
  { value: 700, thumb: 588, fill: 600 },
] as const

export type BudgetValue = (typeof stops)[number]['value']

type BudgetSliderProps = {
  label?: string
  value: BudgetValue
  onValueChange: (value: BudgetValue) => void
  name?: string
  disabled?: boolean
  className?: string
}

export function BudgetSlider({
  label = 'Weekly budget',
  value,
  onValueChange,
  name,
  disabled,
  className = '',
}: BudgetSliderProps) {
  const stop = stops.find((entry) => entry.value === value) ?? stops[0]
  const amount = stop.value === 700 ? '$700+' : `$${stop.value}`
  const geometry = {
    '--cc-budget-thumb-position': `${stop.thumb / 6}%`,
    '--cc-budget-fill-position': `${stop.fill / 6}%`,
  } as CSSProperties

  return (
    <div className={`${styles.slider} ${className}`} style={geometry} data-amount={stop.value}>
      <div className={styles.amount} aria-hidden="true">
        <span className={styles.value}>{amount}</span>
        <span>/ week</span>
      </div>
      <div className={styles.rail}>
        <input
          className={styles.input}
          type="range"
          name={name}
          aria-label={label}
          aria-valuetext={stop.value === 700 ? '700 dollars or more per week' : `${stop.value} dollars per week`}
          min={100}
          max={700}
          step={150}
          value={stop.value}
          disabled={disabled}
          onChange={(event) => {
            const next = stops.find((entry) => entry.value === event.target.valueAsNumber)
            if (next) onValueChange(next.value)
          }}
        />
        <span className={styles.track} aria-hidden="true" />
        <span className={styles.thumb} aria-hidden="true" />
      </div>
      <div className={styles.bounds} aria-hidden="true">
        <span>$100</span>
        <span>$700+</span>
      </div>
    </div>
  )
}
