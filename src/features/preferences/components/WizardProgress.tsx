import type { CSSProperties } from 'react'
import whereIcon from './assets/wizard-where.svg'
import startIcon from './assets/wizard-start-date.svg'
import childIcon from './assets/wizard-child.svg'
import budgetIcon from './assets/wizard-budget.svg'
import scheduleIcon from './assets/wizard-schedule.svg'
import ratingIcon from './assets/wizard-rating.svg'
import styles from './WizardProgress.module.css'

export type WizardStep = 1 | 2 | 3 | 4 | 5 | 6
export type WizardProgressPhase = 1 | 2 | 3

type WizardProgressProps = {
  className?: string
} & (
  { step: WizardStep; phase?: WizardProgressPhase; tone?: never }
  | { tone: 'light' | 'dark'; step?: never; phase?: never }
)

const steps = [
  { label: 'Care type and distance', icon: whereIcon, box: [15.5, 10.5, 44] },
  { label: 'Start date', icon: startIcon, box: [16, 15, 44] },
  { label: 'Children', icon: childIcon, box: [25, 13, 26] },
  { label: 'Budget', icon: budgetIcon, box: [26, 16, 22] },
  { label: 'Schedule', icon: scheduleIcon, box: [21, 19, 34] },
  { label: 'Priorities', icon: ratingIcon, box: [15, 23, 47] },
]

export function WizardProgress({ step = 1, phase, tone, className = '' }: WizardProgressProps) {
  const animating = phase !== undefined && step > 1
  const reached = animating ? step - 1 : step
  const label = tone ? `${tone === 'dark' ? 'Dark' : 'Light'} progress markers` : 'Care preferences progress'

  return (
    <ol
      className={`${styles.progress} ${className}`}
      aria-label={label}
      data-progress={tone ?? 'steps'}
      data-phase={phase}
    >
      {steps.map(({ label: name, icon, box: [left, top, width] }, index) => {
        const number = index + 1
        const active = tone === 'dark' || (!tone && number <= reached)
        // The 5–6 c frame 556:3956 keeps the third dot hidden until Step 6.
        const enteringDots = step === 6 && phase === 3 ? 2 : phase
        const dots = number < reached ? 3 : animating && number === reached ? enteringDots : 0
        const glyphStyle = {
          '--cc-wizard-icon-left': `${left / 75 * 100}%`,
          '--cc-wizard-icon-top': `${top / 75 * 100}%`,
          '--cc-wizard-icon-width': `${width / 75 * 100}%`,
        } as CSSProperties

        return (
          <li key={name} className={styles.item} aria-current={!tone && number === step ? 'step' : undefined}>
            <span className={styles.label}>{name}</span>
            <span className={styles.marker} data-active={active} aria-hidden="true">
              <img className={styles.glyph} src={icon} style={glyphStyle} alt="" />
            </span>
            {index < steps.length - 1 && (
              <span className={styles.connector} aria-hidden="true">
                {[1, 2, 3].map((dot) => <span key={dot} data-visible={!tone && dot <= (dots ?? 0)} />)}
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
