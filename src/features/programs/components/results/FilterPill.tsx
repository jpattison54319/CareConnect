import { Text } from '../../../../design-system/components/text/Text'
import removeIcon from './assets/filter-remove.svg'
import styles from './FilterPill.module.css'

export type FilterPillProps = {
  label: string
  onRemove?: () => void
  disabled?: boolean
}

export function FilterPill({ label, onRemove, disabled }: FilterPillProps) {
  const body = (
    <>
      <Text variant="body-s" weight="semibold">{label}</Text>
      <img src={removeIcon} alt="" width={16} height={16} />
    </>
  )

  return onRemove ? (
    <button type="button" className={styles.pill} aria-label={`Remove ${label}`} disabled={disabled} onClick={onRemove}>
      {body}
    </button>
  ) : <span className={styles.pill}>{body}</span>
}
