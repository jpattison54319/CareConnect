import { Text } from '../../../../design-system/components/text/Text'
import styles from './CompareSelection.module.css'

export type CompareSelectionProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  providerName?: string
  disabled?: boolean
}

export function CompareSelection({ checked, onChange, providerName, disabled }: CompareSelectionProps) {
  return (
    <label className={styles.selection}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={providerName ? `Compare ${providerName}` : undefined}
        onChange={event => onChange(event.currentTarget.checked)}
      />
      <Text variant="body-s" weight="semibold">Compare</Text>
    </label>
  )
}
