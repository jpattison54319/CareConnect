import { useId } from 'react'
import { BirthMonthSelect } from '../../search/components/controls/BirthMonthSelect'
import { BirthYearSelect } from '../../search/components/controls/BirthYearSelect'
import styles from './ChildBirthDate.module.css'

export type ChildBirthDate = {
  id: string
  month: string
  year: string
  canRemove?: boolean
}

export type BirthDateField = 'month' | 'year'

type ChildBirthDateRowProps = {
  child: ChildBirthDate
  number: number
  onDateChange: (id: string, field: BirthDateField, value: string) => void
  onRemove?: (id: string) => void
}

export function ChildBirthDateRow({ child, number, onDateChange, onRemove }: ChildBirthDateRowProps) {
  const id = useId()
  const label = `Child ${number}`

  return (
    <div className={styles.row} role="group" aria-labelledby={id}>
      <h2 id={id} className={styles.label}>{label}</h2>
      <div className={styles.dates}>
        <BirthMonthSelect value={child.month} onValueChange={(month) => onDateChange(child.id, 'month', month)} />
        <BirthYearSelect value={child.year} onValueChange={(year) => onDateChange(child.id, 'year', year)} />
      </div>
      {child.canRemove && onRemove && (
        <button
          type="button"
          aria-label={`Remove child ${number}`}
          className={styles.remove}
          onClick={() => onRemove(child.id)}
        >
          Remove child
        </button>
      )}
    </div>
  )
}
