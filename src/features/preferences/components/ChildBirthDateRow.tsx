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
  showErrors?: boolean
  onRemove?: (id: string) => void
}

export function ChildBirthDateRow({ child, number, onDateChange, onRemove, showErrors }: ChildBirthDateRowProps) {
  const id = useId()
  const label = `Child ${number}`

  return (
    <div className={styles.row} data-child-row="" role="group" aria-labelledby={id}>
      <h2 id={id} className={styles.label}>{label}</h2>
      <div className={styles.dates}>
        <BirthMonthSelect
          value={child.month}
          required
          error={showErrors && !child.month ? 'Select a birth month.' : undefined}
          onValueChange={(month) => onDateChange(child.id, 'month', month)}
        />
        <BirthYearSelect
          value={child.year}
          required
          error={showErrors && !child.year ? 'Select a birth year.' : undefined}
          onValueChange={(year) => onDateChange(child.id, 'year', year)}
        />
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
