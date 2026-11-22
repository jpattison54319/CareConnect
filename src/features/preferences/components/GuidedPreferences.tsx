import { useEffect, useId, useState } from 'react'
import { OptionGroup } from '../../../design-system/components/option-group/OptionGroup'
import { MilesCounter } from '../../search/components/controls/MilesCounter'
import { ZipCodeField } from '../../search/components/controls/ZipCodeField'
import { BudgetSlider } from '../../search/components/controls/BudgetSlider'
import type { CarePreferences } from '../data/preferences'
import { ChildBirthDateGroup } from './ChildBirthDateGroup'
import { PriorityRatingGroup } from './PriorityRatingGroup'
import { WizardActions } from './WizardActions'
import { WizardLayout } from './WizardLayout'
import type { WizardProgressPhase, WizardStep } from './WizardProgress'
import { WizardStepHeading } from './WizardStepHeading'
import styles from './GuidedPreferences.module.css'

const options = (labels: string[]) => labels.map((label) => ({ label, value: label }))
const kinds = options(['Daycare centers', 'In-home daycare', 'Nannies or recurring sitters'])
const startTimes = options(['Right now', 'Within a week', 'In 1-2 months', 'Just planning ahead'])
const schedules = options(['Monday - Friday', 'Weekends', 'Part-time (3 or less days per week)'])

const titles: Record<WizardStep, string> = {
  1: 'What kind of care?',
  2: 'When do you need care?',
  3: 'Who needs care?',
  4: 'What is your budget?',
  5: 'How often do you need care?',
  6: 'Rate what matters most',
}

interface GuidedPreferencesProps {
  step: WizardStep
  member: boolean
  values: CarePreferences
  onChange: (changes: Partial<CarePreferences>) => void
  onNext: () => void
  onBack: () => void
  onCancel?: () => void
  nextLabel?: string
  animate: boolean
}

export function GuidedPreferences({ step, member, values, onChange, onNext, onBack, onCancel, nextLabel, animate }: GuidedPreferencesProps) {
  const heading = useId()
  const [phase, setPhase] = useState<WizardProgressPhase | undefined>(() =>
    animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : undefined,
  )

  useEffect(() => {
    document.getElementById(heading)?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [heading])

  useEffect(() => {
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timers = [
      window.setTimeout(() => setPhase(2), 80),
      window.setTimeout(() => setPhase(3), 160),
      window.setTimeout(() => setPhase(undefined), 240),
    ]
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [animate])

  const nextDisabled = step === 1 && member && values.zipCode.length > 0 && !/^\d{5}$/.test(values.zipCode)

  return (
    <WizardLayout
      className={styles.screen}
      hasExternalHeader
      step={step}
      phase={phase}
      flow={member ? 'member' : 'guest'}
      headingId={heading}
      actions={<WizardActions
        step={step}
        flow={member ? 'member' : 'guest'}
        back={onCancel ? { label: 'Cancel', onActivate: onCancel } : step > 1 ? { label: 'Back', onActivate: onBack } : undefined}
        next={{ label: nextLabel ?? (member && step === 6 ? 'View my caregiver matches' : 'Next'), onActivate: onNext, disabled: nextDisabled }}
      />}
    >
      <div className={styles.body} data-child-count={values.children.length}>
        {step !== 3 && <WizardStepHeading
          id={heading}
          title={titles[step]}
          align={step === 6 ? 'start' : 'center'}
          description={step === 6 ? 'We use these ratings to find your best fit. You can change them later.' : undefined}
        />}
        {step === 1 && <>
          <OptionGroup label={titles[step]} labelHidden options={kinds} multiple value={values.careKinds} onValueChange={(careKinds) => onChange({ careKinds })} />
          <WizardStepHeading as="h2" title="How far are you willing to travel?" />
          <MilesCounter value={values.radius} onValueChange={(radius) => onChange({ radius })} />
          {member && <ZipCodeField appearance="input" label="From:" aria-label="From ZIP code" value={values.zipCode} onValueChange={(zipCode) => onChange({ zipCode })} />}
        </>}
        {step === 2 && <OptionGroup label={titles[step]} labelHidden options={startTimes} value={values.careStart} onValueChange={(careStart) => onChange({ careStart })} />}
        {step === 3 && <ChildBirthDateGroup
          headingId={heading}
          records={values.children}
          onDateChange={(id, field, value) => onChange({
            children: values.children.map((child) => child.id === id ? { ...child, [field]: value } : child),
          })}
          onAdd={values.children.length < 3 ? () => onChange({
            children: [...values.children, { id: crypto.randomUUID(), month: '', year: '', canRemove: true }],
          }) : undefined}
          onRemove={(id) => onChange({ children: values.children.filter((child) => child.id !== id) })}
        />}
        {step === 4 && <BudgetSlider value={values.weeklyBudget} onValueChange={(weeklyBudget) => onChange({ weeklyBudget })} />}
        {step === 5 && <OptionGroup label={titles[step]} labelHidden options={schedules} value={values.schedule} onValueChange={(schedule) => onChange({ schedule })} />}
        {step === 6 && <PriorityRatingGroup values={values.priorities} onValueChange={(key, value) => onChange({
          priorities: { ...values.priorities, [key]: value },
        })} />}
      </div>
    </WizardLayout>
  )
}
