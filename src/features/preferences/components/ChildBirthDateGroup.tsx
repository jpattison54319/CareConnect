import { useLayoutEffect, useRef, useState } from 'react'
import { IconButton } from '../../../design-system/components/button/Button'
import { RemoveConfirmation } from '../../../design-system/components/dialog/RemoveConfirmation'
import { Icon } from '../../../design-system/components/icon/Icon'
import { ChildBirthDateRow, type BirthDateField, type ChildBirthDate } from './ChildBirthDateRow'
import { WizardStepHeading } from './WizardStepHeading'
import styles from './ChildBirthDate.module.css'

type ChildBirthDateGroupProps = {
  records: readonly ChildBirthDate[]
  onDateChange: (id: string, field: BirthDateField, value: string) => void
  onAdd?: () => void
  onRemove?: (id: string) => void
  headingId?: string
  showErrors?: boolean
}

export function ChildBirthDateGroup({ records, onDateChange, onAdd, onRemove, headingId, showErrors }: ChildBirthDateGroupProps) {
  const [pendingRemoval, setPendingRemoval] = useState<string | null>(null)
  const group = useRef<HTMLDivElement>(null)
  const add = useRef<HTMLButtonElement>(null)
  const focusAfterChange = useRef<'added' | 'removed' | null>(null)

  useLayoutEffect(() => {
    if (focusAfterChange.current === 'added') {
      group.current?.querySelector<HTMLElement>('[data-child-row]:last-child [role="combobox"]')?.focus()
    }
    if (focusAfterChange.current === 'removed') {
      add.current?.focus()
    }
    focusAfterChange.current = null
  }, [records.length])

  return (
    <div className={styles.group} data-child-count={records.length} ref={group}>
      <WizardStepHeading title="Who needs care?" id={headingId} />
      <div className={styles.rows}>
        {records.map((child, index) => (
          <ChildBirthDateRow
            key={child.id}
            child={child}
            number={index + 1}
            showErrors={showErrors}
            onDateChange={onDateChange}
            onRemove={onRemove && setPendingRemoval}
          />
        ))}
      </div>
      {onAdd && (
        <IconButton
          className={styles.add}
          size="compact"
          icon={<Icon name="add" />}
          label="Add another child"
          title="Add another child"
          ref={add}
          onClick={() => {
            focusAfterChange.current = 'added'
            onAdd()
          }}
        />
      )}
      {pendingRemoval && (
        <RemoveConfirmation
          title="Are you sure you want to remove this child?"
          description="Their birth month and year will be removed from your care needs."
          onCancel={() => setPendingRemoval(null)}
          onConfirm={() => {
            focusAfterChange.current = 'removed'
            onRemove?.(pendingRemoval)
            setPendingRemoval(null)
          }}
        />
      )}
    </div>
  )
}
