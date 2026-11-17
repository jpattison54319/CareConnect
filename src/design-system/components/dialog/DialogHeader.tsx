import type { ReactNode, Ref } from 'react'
import confirmationCheck from './check-confirmation.svg'
import styles from './Dialog.module.css'

export type DialogVariant = 'search' | 'inquiry' | 'confirmation'

export interface DialogHeaderProps {
  title: ReactNode
  description?: ReactNode
  titleId?: string
  descriptionId?: string
  variant?: DialogVariant
  onClose?: () => void
  closeLabel?: string
  closeButtonRef?: Ref<HTMLButtonElement>
}

export function DialogHeader({
  title,
  description,
  titleId,
  descriptionId,
  variant = 'search',
  onClose,
  closeLabel = 'Close',
  closeButtonRef,
}: DialogHeaderProps) {
  return (
    <header className={`${styles.header} ${styles[variant]}`}>
      {onClose && (
        <button type="button" className={styles.close} aria-label={closeLabel} ref={closeButtonRef} onClick={onClose}>
          X
        </button>
      )}
      {variant === 'confirmation' && <img src={confirmationCheck} width={56} height={56} alt="" />}
      <h2 id={titleId} className={styles.title}>{title}</h2>
      {description != null && <p id={descriptionId} className={styles.description}>{description}</p>}
    </header>
  )
}
