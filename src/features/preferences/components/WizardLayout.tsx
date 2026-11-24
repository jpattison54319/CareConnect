import type { ReactNode } from 'react'
import { WizardProgress, type WizardProgressPhase, type WizardStep } from './WizardProgress'
import styles from './WizardLayout.module.css'

type WizardLayoutProps = {
  children: ReactNode
  header?: ReactNode
  hasExternalHeader?: boolean
  fitViewport?: boolean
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
  fitViewport = false,
  actions,
  step,
  phase,
  flow = 'guest',
  headingId,
  className = '',
}: WizardLayoutProps) {
  const body = <>

      <div className={styles.progress}>
        <WizardProgress step={step} phase={phase} />
      </div>
      <section className={styles.panel} aria-labelledby={headingId}>
        {children}
      </section>
  </>

  return (
    <div
      className={`${styles.layout} ${className}`}
      data-wizard-layout={flow}
      data-step={step}
      data-header={!!header || hasExternalHeader}
      data-fit={fitViewport || undefined}
    >
      {header}
      {fitViewport ? <div className={styles.scroll} data-wizard-scroll="">{body}</div> : body}
      {actions && <footer className={styles.actions}>{actions}</footer>}
    </div>
  )
}
