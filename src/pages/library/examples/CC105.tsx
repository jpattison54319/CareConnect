import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '../../../design-system/components/button/Button'
import { OptionGroup } from '../../../design-system/components/option-group/OptionGroup'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import { ChildBirthDateGroup } from '../../../features/preferences/components/ChildBirthDateGroup'
import type { BirthDateField, ChildBirthDate } from '../../../features/preferences/components/ChildBirthDateRow'
import { PriorityRatingGroup, type PriorityRatings } from '../../../features/preferences/components/PriorityRatingGroup'
import { WizardActions } from '../../../features/preferences/components/WizardActions'
import { WizardLayout } from '../../../features/preferences/components/WizardLayout'
import { WizardProgress, type WizardProgressPhase, type WizardStep } from '../../../features/preferences/components/WizardProgress'
import { WizardStepHeading } from '../../../features/preferences/components/WizardStepHeading'
import { BudgetSlider, type BudgetValue } from '../../../features/search/components/controls/BudgetSlider'
import { MilesCounter } from '../../../features/search/components/controls/MilesCounter'
import { ZipCodeField } from '../../../features/search/components/controls/ZipCodeField'
import styles from './CC105.module.css'

const careKinds = [
  { value: 'center', label: 'Daycare centers' },
  { value: 'home', label: 'In-home daycare' },
  { value: 'sitter', label: 'Nannies or recurring sitters' },
]
const careTimes = [
  { value: 'now', label: 'Right now' },
  { value: 'week', label: 'Within a week' },
  { value: 'months', label: 'In 1-2 months' },
  { value: 'planning', label: 'Just planning ahead' },
]
const schedules = [
  { value: 'weekdays', label: 'Monday - Friday' },
  { value: 'weekend', label: 'Weekends' },
  { value: 'part-time', label: 'Part-time (3 or less days per week)', className: styles.partTime },
]
const memberLinks = [
  { id: 'matches', href: '/components/CC-107?canvas', label: 'My matches' },
  { id: 'board', href: '/components/CC-111?canvas', label: 'My board' },
  { id: 'find', href: '/components/CC-103?canvas', label: 'Find childcare' },
]
const steps: readonly WizardStep[] = [1, 2, 3, 4, 5, 6]
const phases: readonly WizardProgressPhase[] = [1, 2, 3]
const examples = steps.flatMap((step) => [
  ...(step > 1 ? phases.map((phase) => ({ step, phase, label: `${step - 1}–${step} ${'abc'[phase - 1]}` })) : []),
  { step, phase: undefined, label: `Step ${step}` },
])

type Flow = 'guest' | 'member'

function ProgressExamples() {
  const [index, setIndex] = useState(0)
  const { step, phase } = examples[index]

  return (
    <details className={styles.references}>
      <summary>Progress markers</summary>
      <div className={styles.specimens}>
        <label className={styles.stage}>
          Progress state
          <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
            {examples.map(({ label }, i) => <option key={label} value={i}>{label}</option>)}
          </select>
        </label>
        <WizardProgress step={step} phase={phase} />
        <WizardProgress tone="light" />
        <WizardProgress tone="dark" />
      </div>
    </details>
  )
}

export default function CC105() {
  const [flow, setFlow] = useState<Flow>('guest')
  const [step, setStep] = useState<WizardStep>(1)
  const [phase, setPhase] = useState<WizardProgressPhase>()
  const [profileOpen, setProfileOpen] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [kinds, setKinds] = useState<string[]>([])
  const [time, setTime] = useState('')
  const [miles, setMiles] = useState(1)
  const [zip, setZip] = useState('')
  const [children, setChildren] = useState<ChildBirthDate[]>([{ id: 'child-1', month: '', year: '' }])
  const [budget, setBudget] = useState<BudgetValue>(100)
  const [schedule, setSchedule] = useState<string[]>([])
  const [ratings, setRatings] = useState<PriorityRatings>({})
  const nextChild = useRef(2)
  const focusNavigation = useRef(false)
  const headingId = useId()

  useEffect(() => {
    if (phase === undefined) return
    // The Figma phases wait 200ms before a 200ms ease-out transition.
    const timer = window.setTimeout(() => setPhase(phase === 3 ? undefined : phases[phase]), 400)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (!focusNavigation.current) return
    focusNavigation.current = false
    document.getElementById(headingId)?.focus()
  }, [flow, headingId, step])

  function showFlow(next: Flow) {
    setFlow(next)
    setStep(1)
    setPhase(undefined)
    setProfileOpen(false)
    setCompleted(false)
  }

  function moveStep(direction: -1 | 1) {
    const next = steps[step - 1 + direction]
    if (!next) {
      if (direction === 1) setCompleted(true)
      return
    }
    focusNavigation.current = true
    setCompleted(false)
    setStep(next)
    setPhase(direction === 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : undefined)
  }

  function changeBirthDate(id: string, field: BirthDateField, value: string) {
    setChildren((current) => current.map((child) => child.id === id ? { ...child, [field]: value } : child))
  }

  function addChild() {
    const id = `child-${nextChild.current++}`
    setChildren((current) => [...current, { id, month: '', year: '', canRemove: true }])
  }

  const member = flow === 'member'
  const header = (
    <SiteHeader
      variant={member ? 'member' : 'guest-light'}
      homeHref="/"
      items={member ? memberLinks : []}
      activeId={member ? 'find' : undefined}
      profile={member ? {
        displayName: 'James P',
        open: profileOpen,
        onOpenChange: setProfileOpen,
        onLogout: () => showFlow('guest'),
      } : undefined}
    />
  )
  const actions = (
    <WizardActions
      step={step}
      flow={flow}
      back={step > 1 ? { label: 'Back', onActivate: () => moveStep(-1) } : undefined}
      next={{ label: step === 6 && member ? 'View my caregiver matches' : 'Next', onActivate: () => moveStep(1) }}
    />
  )

  return (
    <>
      <div className={styles.examples}>
        <div className={styles.flowChoices} role="group" aria-label="Guided flow">
          <Button size="compact" variant={member ? 'secondary' : 'primary'} aria-pressed={!member} onClick={() => showFlow('guest')}>
            Guest guided search
          </Button>
          <Button size="compact" variant={member ? 'primary' : 'secondary'} aria-pressed={member} onClick={() => showFlow('member')}>
            Account-first preferences
          </Button>
        </div>
        <ProgressExamples />
      </div>
      <WizardLayout flow={flow} step={step} phase={phase} header={header} actions={actions} headingId={headingId}>
        {step === 1 && (
          <div className={styles.kind} data-flow={flow}>
            <WizardStepHeading title="What kind of care?" id={headingId} />
            <OptionGroup label="What kind of care?" labelHidden options={careKinds} value={kinds} onValueChange={setKinds} multiple />
            <WizardStepHeading title="How far are you willing to travel?" as="h2" className={styles.travel} />
            <MilesCounter value={miles} onValueChange={setMiles} className={styles.miles} />
            {member && (
              <div className={styles.origin}>
                <span>From:</span>
                <ZipCodeField appearance="input" label="Search ZIP code" labelHidden className={styles.originZip} value={zip} onValueChange={setZip} />
              </div>
            )}
          </div>
        )}
        {step === 2 && (
          <div className={styles.choices}>
            <WizardStepHeading title="When do you need care?" id={headingId} />
            <OptionGroup label="When do you need care?" labelHidden options={careTimes} value={time} onValueChange={setTime} />
          </div>
        )}
        {step === 3 && (
          <ChildBirthDateGroup
            records={children}
            headingId={headingId}
            onDateChange={changeBirthDate}
            onAdd={children.length < 3 ? addChild : undefined}
            onRemove={(id) => setChildren((current) => current.filter((child) => child.id !== id))}
          />
        )}
        {step === 4 && (
          <div className={styles.budget}>
            <WizardStepHeading title="What is your budget?" id={headingId} />
            <BudgetSlider value={budget} onValueChange={setBudget} />
          </div>
        )}
        {step === 5 && (
          <div className={`${styles.choices} ${styles.schedule}`}>
            <WizardStepHeading title="How often do you need care?" id={headingId} />
            <OptionGroup label="How often do you need care?" labelHidden options={schedules} value={schedule} onValueChange={setSchedule} multiple />
          </div>
        )}
        {step === 6 && (
          <div className={styles.priorities}>
            <WizardStepHeading
              title="Rate what matters most"
              description="We use these ratings to find your best fit. You can change them later."
              align="start"
              id={headingId}
            />
            <PriorityRatingGroup values={ratings} onValueChange={(key, value) => setRatings((current) => ({ ...current, [key]: value }))} />
            {completed && <p role="status" className={styles.complete}>Preferences captured for this example.</p>}
          </div>
        )}
      </WizardLayout>
    </>
  )
}
