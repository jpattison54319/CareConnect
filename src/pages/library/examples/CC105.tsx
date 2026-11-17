import { useId, useRef, useState } from 'react'
import { ChildBirthDateGroup } from '../../../features/preferences/components/ChildBirthDateGroup'
import type { ChildBirthDate } from '../../../features/preferences/components/ChildBirthDateRow'
import { PriorityRatingGroup, type PriorityRatings } from '../../../features/preferences/components/PriorityRatingGroup'
import { WizardActions } from '../../../features/preferences/components/WizardActions'
import { WizardLayout } from '../../../features/preferences/components/WizardLayout'
import { WizardProgress, type WizardProgressPhase, type WizardStep } from '../../../features/preferences/components/WizardProgress'
import { WizardStepHeading } from '../../../features/preferences/components/WizardStepHeading'
import styles from './CC105.module.css'

const specimens = [
  ['progress', 'Progress'],
  ['children', 'Child birth dates'],
  ['priorities', 'Priority ratings'],
  ['layout', 'Wizard layout and actions'],
] as const
type Specimen = (typeof specimens)[number][0]
type ProgressTone = 'steps' | 'light' | 'dark'

const steps: readonly WizardStep[] = [1, 2, 3, 4, 5, 6]
const headings: Record<WizardStep, string> = {
  1: 'What kind of care?',
  2: 'When do you need care?',
  3: 'Who needs care?',
  4: 'What is your budget?',
  5: 'How often do you need care?',
  6: 'Rate what matters most',
}

function ProgressSpecimen() {
  const [tone, setTone] = useState<ProgressTone>('steps')
  const [step, setStep] = useState<WizardStep>(1)
  const [phase, setPhase] = useState<WizardProgressPhase>()
  return (
    <>
      <div className={styles.controls}>
        <label>
          Appearance
          <select value={tone} onChange={(event) => setTone(event.target.value as ProgressTone)}>
            <option value="steps">Step progress</option>
            <option value="light">Light markers</option>
            <option value="dark">Dark markers</option>
          </select>
        </label>
        {tone === 'steps' && (
          <>
            <label>
              Progress step
              <select value={step} onChange={(event) => setStep(Number(event.target.value) as WizardStep)}>
                {steps.map((number) => <option value={number} key={number}>Step {number}</option>)}
              </select>
            </label>
            <label>
              Transition phase
              <select
                value={step === 1 ? '' : phase ?? ''}
                disabled={step === 1}
                onChange={(event) => setPhase(event.target.value ? Number(event.target.value) as WizardProgressPhase : undefined)}
              >
                <option value="">Settled</option>
                <option value={1}>Phase A</option>
                <option value={2}>Phase B</option>
                <option value={3}>Phase C</option>
              </select>
            </label>
          </>
        )}
      </div>
      <div className={styles.specimen}>
        {tone === 'steps'
          ? <WizardProgress step={step} phase={step === 1 ? undefined : phase} />
          : <WizardProgress tone={tone} />}
      </div>
    </>
  )
}

function ChildSpecimen() {
  const [records, setRecords] = useState<ChildBirthDate[]>([{ id: 'child-1', month: '', year: '' }])
  const nextId = useRef(2)

  function setCount(count: number) {
    const additions = Array.from({ length: Math.max(0, count - records.length) }, () => ({
      id: `child-${nextId.current++}`, month: '', year: '', canRemove: true,
    }))
    setRecords([...records.slice(0, count), ...additions])
  }

  return (
    <>
      <div className={styles.controls}>
        <label>
          Child count
          <select value={records.length} onChange={(event) => setCount(Number(event.target.value))}>
            <option value={1}>1 child</option>
            <option value={2}>2 children</option>
            <option value={3}>3 children</option>
          </select>
        </label>
      </div>
      <div className={styles.specimen}>
        <div className={styles.birthdates} data-count={records.length}>
          <ChildBirthDateGroup
            records={records}
            onDateChange={(id, field, value) => setRecords((current) => current.map((record) => (
              record.id === id ? { ...record, [field]: value } : record
            )))}
            onAdd={records.length < 3 ? () => setCount(records.length + 1) : undefined}
            onRemove={(id) => setRecords((current) => current.filter((record) => record.id !== id))}
          />
        </div>
      </div>
    </>
  )
}

function PrioritySpecimen() {
  const [ratings, setRatings] = useState<PriorityRatings>({})
  return (
    <div className={styles.specimen}>
      <PriorityRatingGroup
        values={ratings}
        onValueChange={(key, value) => setRatings((current) => ({ ...current, [key]: value }))}
      />
    </div>
  )
}

function LayoutSpecimen() {
  const [flow, setFlow] = useState<'guest' | 'member'>('guest')
  const [step, setStep] = useState<WizardStep>(1)
  const [action, setAction] = useState('')
  const headingId = useId()
  const nextLabel = step === 6 && flow === 'member' ? 'View my caregiver matches' : 'Next'

  return (
    <>
      <div className={styles.controls}>
        <label>
          Layout variant
          <select value={flow} onChange={(event) => {
            setFlow(event.target.value === 'member' ? 'member' : 'guest')
            setAction('')
          }}>
            <option value="guest">Guest</option>
            <option value="member">Member</option>
          </select>
        </label>
        <label>
          Layout step
          <select value={step} onChange={(event) => {
            setStep(Number(event.target.value) as WizardStep)
            setAction('')
          }}>
            {steps.map((number) => <option value={number} key={number}>Step {number}</option>)}
          </select>
        </label>
      </div>
      <WizardLayout
        className={styles.layout}
        flow={flow}
        step={step}
        headingId={headingId}
        actions={
          <>
            <WizardActions
              step={step}
              flow={flow}
              back={step > 1 ? { label: 'Back', onActivate: () => setAction('Back activated.') } : undefined}
              next={{ label: nextLabel, onActivate: () => setAction(`${nextLabel} activated.`) }}
            />
            <output className={styles.report}>{action}</output>
          </>
        }
      >
        <WizardStepHeading
          title={headings[step]}
          id={headingId}
          align={step === 6 ? 'start' : 'center'}
          description={step === 6 ? 'We use these ratings to find your best fit. You can change them later.' : undefined}
          className={styles.layoutHeading}
        />
      </WizardLayout>
    </>
  )
}

export default function CC105() {
  const [specimen, setSpecimen] = useState<Specimen>('progress')
  return (
    <>
      <div className={styles.controls} role="group" aria-label="Guided preferences specimen">
        <label>
          Component
          <select value={specimen} onChange={(event) => setSpecimen(event.target.value as Specimen)}>
            {specimens.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          </select>
        </label>
      </div>
      {specimen === 'progress' && <ProgressSpecimen />}
      {specimen === 'children' && <ChildSpecimen />}
      {specimen === 'priorities' && <PrioritySpecimen />}
      {specimen === 'layout' && <LayoutSpecimen />}
    </>
  )
}
