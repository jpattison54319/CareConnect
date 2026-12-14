import { ContextBackLink } from '../../../design-system/components/context-back-link/ContextBackLink'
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
  back?: WizardAction & { cancel?: boolean }
  step: WizardStep
  flow?: 'guest' | 'member'
}

export function WizardActions({ next, back, step, flow = 'guest' }: WizardActionsProps) {
  return (
    <div className={styles.actions} role="group" aria-label="Step actions" data-step={step} data-flow={flow} data-back={!!back}>
      {back && (back.cancel ? (
        <Button
          size="compact"
          className={`${styles.action} ${styles.back}`}
          disabled={back.disabled}
          onClick={back.onActivate}
        >
          {back.label}
        </Button>
      ) : (
        <ContextBackLink disabled={back.disabled} onClick={back.onActivate}>{back.label}</ContextBackLink>
      ))}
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
