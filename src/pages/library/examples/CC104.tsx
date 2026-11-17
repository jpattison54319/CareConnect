import { useState } from 'react'
import { OptionGroup } from '../../../design-system/components/option-group/OptionGroup'
import { Slider } from '../../../design-system/components/slider/Slider'
import { Text } from '../../../design-system/components/text/Text'
import { TextField } from '../../../design-system/components/text-field/TextField'
import { BirthMonthSelect } from '../../../features/search/components/controls/BirthMonthSelect'
import { BirthYearSelect } from '../../../features/search/components/controls/BirthYearSelect'
import { BudgetSlider, type BudgetValue } from '../../../features/search/components/controls/BudgetSlider'
import { CareTypeField } from '../../../features/search/components/controls/CareTypeField'
import { MilesCounter } from '../../../features/search/components/controls/MilesCounter'
import { ZipCodeField } from '../../../features/search/components/controls/ZipCodeField'
import styles from './CC104.module.css'

const kinds = [
  { value: 'center', label: 'Daycare centers' },
  { value: 'home', label: 'In-home daycare' },
  { value: 'sitter', label: 'Nannies or recurring sitters' },
]
const timings = [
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
const rangeStops = [100, 500, 1000]

export default function CC104() {
  const [standaloneZip, setStandaloneZip] = useState('')
  const [guestZip, setGuestZip] = useState('')
  const [memberZip, setMemberZip] = useState('')
  const [careType, setCareType] = useState('any')
  const [month, setMonth] = useState('')
  const [year, setYear] = useState('')
  const [kind, setKind] = useState<string[]>([])
  const [timing, setTiming] = useState('now')
  const [schedule, setSchedule] = useState<string[]>([])
  const [miles, setMiles] = useState(1)
  const [budget, setBudget] = useState<BudgetValue>(100)
  const [range, setRange] = useState<[number, number]>([100, 1000])

  return (
    <div className={styles.example}>
      <Text as="h1" variant="heading-1">Text, select, choice, distance and budget controls</Text>

      <section className={styles.section} aria-labelledby="cc104-text">
        <Text as="h2" variant="heading-2" id="cc104-text">Text fields</Text>
        <div className={`${styles.fieldGrid} ${styles.textFields}`}>
          <TextField type="email" label="Email address" autoComplete="email" placeholder="Enter your email" />
          <TextField type="email" label="Email address" autoComplete="email" defaultValue="parentname@email.com" />
          <TextField type="password" label="Password" autoComplete="new-password" placeholder="Create a password" />
          <TextField label="Message" placeholder="Ask about availability, tours, or rates..." multiline />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="cc104-zip">
        <Text as="h2" variant="heading-2" id="cc104-zip">ZIP code fields</Text>
        <div className={styles.zipGrid}>
          <div role="group" aria-labelledby="cc104-zip-standalone">
            <Text as="h3" variant="heading-3" id="cc104-zip-standalone">Standalone</Text>
            <ZipCodeField value={standaloneZip} onValueChange={setStandaloneZip} />
          </div>
          <div role="group" aria-labelledby="cc104-zip-guest">
            <Text as="h3" variant="heading-3" id="cc104-zip-guest">Guest homepage</Text>
            <ZipCodeField appearance="hero-guest" value={guestZip} onValueChange={setGuestZip} />
          </div>
          <div role="group" aria-labelledby="cc104-zip-member">
            <Text as="h3" variant="heading-3" id="cc104-zip-member">Member homepage</Text>
            <ZipCodeField appearance="hero" value={memberZip} onValueChange={setMemberZip} />
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="cc104-select">
        <Text as="h2" variant="heading-2" id="cc104-select">Care type and birth date</Text>
        <div className={styles.fieldGrid}>
          <CareTypeField value={careType} onValueChange={setCareType} />
          <div className={styles.birthDate}>
            <BirthMonthSelect value={month} onValueChange={setMonth} />
            <BirthYearSelect value={year} onValueChange={setYear} />
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="cc104-options">
        <Text as="h2" variant="heading-2" id="cc104-options">Care preferences</Text>
        <div className={styles.choiceGrid}>
          <OptionGroup label="What kind of care?" className={styles.kind} multiple options={kinds} value={kind} onValueChange={setKind} />
          <OptionGroup label="When do you need care?" options={timings} value={timing} onValueChange={setTiming} />
          <OptionGroup label="How often do you need care?" className={styles.schedule} multiple options={schedules} value={schedule} onValueChange={setSchedule} />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="cc104-distance">
        <Text as="h2" variant="heading-2" id="cc104-distance">Travel distance</Text>
        <MilesCounter value={miles} onValueChange={setMiles} />
      </section>

      <section className={styles.section} aria-labelledby="cc104-budget">
        <Text as="h2" variant="heading-2" id="cc104-budget">Weekly budget</Text>
        <BudgetSlider value={budget} onValueChange={setBudget} />
      </section>

      <section className={styles.section} aria-labelledby="cc104-range">
        <Text as="h2" variant="heading-2" id="cc104-range">Price range</Text>
        <Slider
          label="Price range"
          min={100}
          max={1000}
          stops={rangeStops}
          value={range}
          onValueChange={setRange}
          formatValue={(value) => value === 1000 ? '$1000+' : `$${value}`}
        />
      </section>
    </div>
  )
}
