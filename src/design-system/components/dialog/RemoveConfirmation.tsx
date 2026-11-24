import { Button } from '../button/Button'
import { Dialog } from './Dialog'
import styles from './RemoveConfirmation.module.css'

type RemoveConfirmationProps = {
  title: string
  description: string
  onCancel: () => void
  onConfirm: () => void
}

export function RemoveConfirmation({ title, description, onCancel, onConfirm }: RemoveConfirmationProps) {
  return (
    <Dialog open title={title} description={description} onClose={onCancel}>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" className={styles.remove} onClick={onConfirm}>Remove</Button>
      </div>
    </Dialog>
  )
}
