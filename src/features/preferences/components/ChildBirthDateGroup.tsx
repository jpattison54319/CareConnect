import { Button } from '../../../design-system/components/button/Button'
import { ChildBirthDateRow, type BirthDateField, type ChildBirthDate } from './ChildBirthDateRow'
import { WizardStepHeading } from './WizardStepHeading'
import styles from './ChildBirthDate.module.css'

type ChildBirthDateGroupProps = {
  records: readonly ChildBirthDate[]
  onDateChange: (id: string, field: BirthDateField, value: string) => void
  onAdd?: () => void
  onRemove?: (id: string) => void
  headingId?: string
}

export function ChildBirthDateGroup({ records, onDateChange, onAdd, onRemove, headingId }: ChildBirthDateGroupProps) {
  return (
    <div className={styles.group} data-child-count={records.length}>
      <WizardStepHeading title="Who needs care?" id={headingId} />
      <div className={styles.rows}>
        {records.map((child, index) => (
          <ChildBirthDateRow key={child.id} child={child} number={index + 1} onDateChange={onDateChange} onRemove={onRemove} />
        ))}
      </div>
      {onAdd && (
        <Button className={styles.add} size="compact" onClick={onAdd}>
          Add another child
        </Button>
      )}
    </div>
  )
}
