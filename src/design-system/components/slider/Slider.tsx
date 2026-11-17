import type { CSSProperties } from 'react'
import styles from './Slider.module.css'

type RangeValue = readonly [number, number]

type SliderProps = {
  label: string
  min: number
  max: number
  step?: number
  stops?: readonly number[]
  value: RangeValue
  onValueChange: (value: [number, number]) => void
  formatValue?: (value: number) => string
  disabled?: boolean
  className?: string
}

// S15 places the three authored handle centers at x=42, 174 and 315 in a 360px frame.
function handlePosition(fraction: number) {
  const center = fraction <= 0.5
    ? 42 + fraction * 264
    : 174 + (fraction - 0.5) * 282
  return `${(center / 360) * 100}%`
}

export function Slider({
  label,
  min,
  max,
  step = 1,
  stops,
  value,
  onValueChange,
  formatValue = String,
  disabled,
  className = '',
}: SliderProps) {
  const hasStops = stops && stops.length > 1
  const inputMin = hasStops ? 0 : min
  const inputMax = hasStops ? stops.length - 1 : max
  const [low, high] = value
  const start = hasStops ? Math.max(0, stops.indexOf(low)) : low
  const end = hasStops ? Math.max(start, stops.indexOf(high)) : high
  const merged = start === end
  const complete = start === inputMin && end === inputMax
  const denominator = inputMax - inputMin || 1
  const geometry = {
    '--cc-range-min-position': handlePosition((start - inputMin) / denominator),
    '--cc-range-max-position': handlePosition((end - inputMin) / denominator),
  } as CSSProperties

  function change(next: number, side: 'min' | 'max') {
    const actual = hasStops ? stops[next] : next
    if (side === 'min') onValueChange([Math.min(actual, high), high])
    else onValueChange([low, Math.max(actual, low)])
  }

  return (
    <div
      className={`${styles.slider} ${className}`}
      role="group"
      aria-label={label}
      style={geometry}
      data-complete={complete}
      data-merged={merged}
      data-merged-max={merged && end === inputMax}
    >
      <span className={styles.track} aria-hidden="true" />
      <span className={styles.activeTrack} aria-hidden="true" />
      <input
        className={`${styles.control} ${styles.minimum}`}
        type="range"
        aria-label={`${label} minimum`}
        aria-valuetext={formatValue(low)}
        min={inputMin}
        max={inputMax}
        step={hasStops ? 1 : step}
        value={start}
        disabled={disabled}
        onChange={(event) => change(event.target.valueAsNumber, 'min')}
      />
      <input
        className={`${styles.control} ${styles.maximum}`}
        type="range"
        aria-label={`${label} maximum`}
        aria-valuetext={formatValue(high)}
        min={inputMin}
        max={inputMax}
        step={hasStops ? 1 : step}
        value={end}
        disabled={disabled}
        onChange={(event) => change(event.target.valueAsNumber, 'max')}
      />
      <span className={`${styles.handle} ${styles.lower}`} aria-hidden="true">
        {!merged && <span className={styles.amount}>{formatValue(low)}</span>}
        <span className={styles.thumb} />
      </span>
      <span className={`${styles.handle} ${styles.upper}`} aria-hidden="true">
        {!merged && <span className={styles.amount}>{formatValue(high)}</span>}
        <span className={styles.thumb} />
      </span>
    </div>
  )
}
