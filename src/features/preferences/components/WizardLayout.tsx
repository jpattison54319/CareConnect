import type { ReactNode } from 'react'
import { WizardProgress, type WizardProgressPhase, type WizardStep } from './WizardProgress'
import styles from './WizardLayout.module.css'

type WizardLayoutProps = {
  children: ReactNode
  header?: ReactNode
  hasExternalHeader?: boolean
  actions?: ReactNode
  step: WizardStep
  phase?: WizardProgressPhase
  flow?: 'guest' | 'member'
  headingId?: string
  className?: string
}

export function WizardLayout({
  children,
  header,
  hasExternalHeader = false,
  actions,
  step,
  phase,
  flow = 'guest',
  headingId,
  className = '',
}: WizardLayoutProps) {
  return (
    <div className={`${styles.layout} ${className}`} data-wizard-layout={flow} data-step={step} data-header={!!header || hasExternalHeader}>
      {header}
      <div className={styles.progress}>
        <WizardProgress step={step} phase={phase} />
      </div>
      <section className={styles.panel} aria-labelledby={headingId}>
        {children}
      </section>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  )
}
