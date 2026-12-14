import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { OptionGroup } from '../../../design-system/components/option-group/OptionGroup'
import { MilesCounter } from '../../search/components/controls/MilesCounter'
import { ZipCodeField } from '../../search/components/controls/ZipCodeField'
import { BudgetSlider } from '../../search/components/controls/BudgetSlider'
import { carePriorityLabels } from '../data/priority-preferences'
import { isValidTravelZipCode, type CarePreferences } from '../data/preferences'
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
  const body = useRef<HTMLDivElement>(null)
  const [validationAttempts, setValidationAttempts] = useState(0)
  const careMissing = step === 1 && values.careKinds.length === 0
  const zipInvalid = step === 1 && !isValidTravelZipCode(values.zipCode)
  const datesMissing = step === 3 && values.children.some(({ month, year }) => !month || !year)
  const prioritiesMissing = step === 6 && carePriorityLabels.some(([key]) => !values.priorities[key])
  const showErrors = validationAttempts > 0

  useLayoutEffect(() => {
    if (!validationAttempts) return
    const control = body.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
    if (control) {
      control.focus({ preventScroll: true })
      const anchor = control.closest('label') ?? control
      anchor.scrollIntoView({ block: 'center', inline: 'nearest' })
    }
  }, [validationAttempts])

  function next() {
    if (careMissing || zipInvalid || datesMissing || prioritiesMissing) {
      setValidationAttempts((count) => count + 1)
      return
    }
    onNext()
  }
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

  return (
    <WizardLayout
      hasExternalHeader
      fitViewport
      step={step}
      phase={phase}
      flow={member ? 'member' : 'guest'}
      headingId={heading}
      actions={<WizardActions
        step={step}
        flow={member ? 'member' : 'guest'}
        back={onCancel ? { label: 'Cancel', onActivate: onCancel, cancel: true } : { label: 'Back', onActivate: onBack }}
        next={{ label: nextLabel ?? (member && step === 6 ? 'View my caregiver matches' : 'Next'), onActivate: next }}
      />}
    >
      <div className={styles.body} ref={body} data-child-count={values.children.length}>
        {step !== 3 && <WizardStepHeading
          id={heading}
          title={titles[step]}
          align={step === 6 ? 'start' : 'center'}
          description={step === 6 ? 'We use these ratings to find your best fit. You can change them later.' : undefined}
        />}
        {step === 1 && <>
          <OptionGroup
            label={titles[step]}
            labelHidden
            options={kinds}
            multiple
            value={values.careKinds}
            onValueChange={(careKinds) => onChange({ careKinds })}
            error={showErrors && careMissing ? 'Select at least one type of care.' : undefined}
          />
          <WizardStepHeading as="h2" title="How far are you willing to travel?" />
          <MilesCounter value={values.radius} onValueChange={(radius) => onChange({ radius })} />
          <div className={styles.travelOrigin}>
            <ZipCodeField
              appearance="from"
              label="From"
              aria-label="From ZIP code"
              name="zipCode"
              placeholder="Zip code"
              value={values.zipCode}
              onValueChange={(zipCode) => onChange({ zipCode })}
              required
              aria-invalid={showErrors && zipInvalid ? true : undefined}
              description={showErrors && zipInvalid ? 'Enter a five-digit ZIP code.' : undefined}
            />
          </div>
        </>}
        {step === 2 && <OptionGroup label={titles[step]} labelHidden options={startTimes} value={values.careStart} onValueChange={(careStart) => onChange({ careStart })} />}
        {step === 3 && <ChildBirthDateGroup
          headingId={heading}
          records={values.children}
          showErrors={showErrors}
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
        {step === 6 && <PriorityRatingGroup
          values={values.priorities}
          showScale
          error={showErrors && prioritiesMissing ? 'Select a rating for every priority.' : undefined}
          onValueChange={(key, value) => onChange({ priorities: { ...values.priorities, [key]: value } })}
        />}
      </div>
    </WizardLayout>
  )
}
