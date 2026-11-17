import { Button } from '../../../design-system/components/button/Button'
import type { WizardStep } from './WizardProgress'
import styles from './WizardActions.module.css'

type WizardAction = {
  label: string
  onActivate: () => void
  disabled?: boolean
}

type WizardActionsProps = {
  next: WizardAction
  back?: WizardAction
  step: WizardStep
  flow?: 'guest' | 'member'
}

export function WizardActions({ next, back, step, flow = 'guest' }: WizardActionsProps) {
  return (
    <div className={styles.actions} role="group" aria-label="Step actions" data-step={step} data-flow={flow} data-back={!!back}>
      {back && (
        <Button
          size="compact"
          className={`${styles.action} ${styles.back}`}
          disabled={back.disabled}
          onClick={back.onActivate}
        >
          {back.label}
        </Button>
      )}
      <Button
        size="compact"
        variant="primary"
        className={`${styles.action} ${styles.next}`}
        disabled={next.disabled}
        onClick={next.onActivate}
      >
        {next.label}
      </Button>
    </div>
  )
}
