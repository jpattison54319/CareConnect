import { Button } from '../../../../design-system/components/button/Button'
import { Icon } from '../../../../design-system/components/icon/Icon'
import removeGlyph from './assets/profile-remove.svg'
import styles from './AddToBoard.module.css'

export type AddToBoardProps = {
  saved: boolean
  onAdd: () => void
  onRemove?: () => void
  className?: string
}

export function AddToBoard({ saved, onAdd, onRemove, className = '' }: AddToBoardProps) {
  return (
    <Button
      className={className}
      leadingIcon={saved ? (
        <span className={styles.minus}><img src={removeGlyph} alt="" width={16} height={2} /></span>
      ) : <Icon name="add" />}
      onClick={saved ? onRemove : onAdd}
      disabled={saved && !onRemove}
    >
      {saved ? 'Remove from board' : 'Add to board'}
    </Button>
  )
}
