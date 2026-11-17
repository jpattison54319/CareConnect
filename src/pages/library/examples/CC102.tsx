import { useState, type FormEvent } from 'react'
import { Button, IconButton, type ButtonVariant } from '../../../design-system/components/button/Button'
import { ContextBackLink } from '../../../design-system/components/context-back-link/ContextBackLink'
import { Dialog, type DialogCloseReason } from '../../../design-system/components/dialog/Dialog'
import type { DialogVariant } from '../../../design-system/components/dialog/DialogHeader'
import { TabGroup, type TabItem } from '../../../design-system/components/tabs/Tabs'
import { TextField } from '../../../design-system/components/text-field/TextField'
import styles from './CC102.module.css'

const treatments: Array<{ variant: ButtonVariant; label: string }> = [
  { variant: 'primary', label: 'Primary' },
  { variant: 'secondary', label: 'Secondary' },
  { variant: 'tertiary', label: 'Tertiary' },
]
const contents = ['Text', 'Leading icon', 'Icon only'] as const
type ButtonContent = (typeof contents)[number]

const tabs: TabItem[] = [1, 2, 3, 4].map((number) => ({
  id: String(number),
  label: 'Tab1',
  accessibleLabel: `Tab ${number}`,
  panel: <p className={styles.panelMessage}>Tab {number} selected.</p>,
}))

const dialogCopy = {
  search: { title: 'Search', description: 'Refine your childcare criteria to find the best fit.' },
  inquiry: { title: 'Request info', description: 'Ask Primrose School of Canal Winchester about openings, tours, or tuition.' },
  confirmation: {
    title: 'Request sent!',
    description: 'Primrose School of Canal Winchester has received your message and will reach out to you soon.',
  },
}
const closeMessages: Record<DialogCloseReason, string> = {
  closeButton: 'Closed with X.',
  escape: 'Closed with Escape.',
  outside: 'Closed by clicking outside.',
}

interface ButtonSpecimenProps {
  variant: ButtonVariant
  content: ButtonContent
  pressed?: boolean
  onActivate: (label: string) => void
}

function ButtonSpecimen({ variant, content, pressed = false, onActivate }: ButtonSpecimenProps) {
  const icon = <span className={styles.addIcon} />
  const state = pressed ? 'pressed example' : 'default example'
  const label = `${variant}, ${content.toLowerCase()}, ${state}`
  const activate = () => onActivate(`Activated the ${label}.`)

  if (content === 'Icon only') {
    return (
      <IconButton
        variant={variant}
        icon={icon}
        label={`Add, ${label}`}
        data-preview-pressed={pressed ? '' : undefined}
        onClick={activate}
      />
    )
  }

  return (
    <Button
      variant={variant}
      leadingIcon={content === 'Leading icon' ? icon : undefined}
      aria-label={`Button, ${label}`}
      data-preview-pressed={pressed ? '' : undefined}
      onClick={activate}
    >
      Button
    </Button>
  )
}

export default function CC102() {
  const [activeTab, setActiveTab] = useState('1')
  const [activation, setActivation] = useState('')
  const [dialog, setDialog] = useState<DialogVariant | null>(null)
  const [dialogStatus, setDialogStatus] = useState('')
  const variant = dialog ?? 'search'

  function dismiss(message: string) {
    setDialog(null)
    setDialogStatus(message)
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    dismiss('Search submitted.')
  }

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setDialog('confirmation')
  }

  return (
    <div className={styles.example}>
      <h1>Buttons, links, tabs and dialogs</h1>

      <section id="cc102-buttons">
        <h2>Buttons</h2>
        <div className={styles.treatments}>
          {treatments.map(({ variant: treatment, label }) => (
            <div key={treatment} role="group" aria-label={`${label} buttons`} className={styles.treatment}>
              <h3>{label}</h3>
              {contents.map((content) => (
                <div role="group" aria-label={content} key={content} className={styles.buttonPair}>
                  <ButtonSpecimen variant={treatment} content={content} onActivate={setActivation} />
                  <ButtonSpecimen variant={treatment} content={content} pressed onActivate={setActivation} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <output className={styles.message}>{activation}</output>
      </section>

      <section id="cc102-links">
        <h2>Return links</h2>
        <div className={styles.links}>
          <ContextBackLink href="#cc102-buttons">Back to homepage</ContextBackLink>
          <ContextBackLink href="#cc102-tabs" variant="profile">Back to matches</ContextBackLink>
          <ContextBackLink href="#cc102-tabs" variant="comparison">Back to matches</ContextBackLink>
        </div>
      </section>

      <section id="cc102-tabs">
        <h2>Tabs</h2>
        <TabGroup label="Example tabs" items={tabs} activeId={activeTab} onChange={setActiveTab} />
      </section>

      <section id="cc102-dialogs">
        <h2>Dialogs</h2>
        <div className={styles.triggers}>
          <Button variant="primary" onClick={() => setDialog('search')}>Advanced search</Button>
          <Button onClick={() => setDialog('inquiry')}>Request info</Button>
        </div>
        <output className={styles.message}>{dialogStatus}</output>
      </section>

      <Dialog
        open={dialog !== null}
        variant={variant}
        {...dialogCopy[variant]}
        onClose={(reason) => dismiss(closeMessages[reason])}
      >
        {dialog === 'search' && (
          <form className={styles.searchForm} onSubmit={submitSearch}>
            <TextField name="zipcode" label="Zip code" placeholder="Enter your zip code" inputMode="numeric" />
            <TextField name="distance" label="Distance" placeholder="Select distance" />
            <TextField name="childAge" label="Child's age" placeholder="Select child's age" />
            <TextField name="careStart" label="Care start" placeholder="When do you need care?" />
            <TextField name="careType" label="Care type" placeholder="Daycare center, nanny, etc." />
            <TextField name="schedule" label="Schedule" placeholder="Select schedule" />
            <TextField
              name="tuition"
              label="Maximum weekly tuition"
              placeholder="Enter max weekly budget"
              inputMode="decimal"
              fieldClassName={styles.wide}
            />
            <div className={styles.searchActions}>
              <Button onClick={() => dismiss('Returned to the search entry.')}>Go back</Button>
              <Button type="submit" variant="primary">Search</Button>
            </div>
          </form>
        )}
        {dialog === 'inquiry' && (
          <form className={styles.inquiryForm} onSubmit={submitInquiry}>
            <TextField name="name" label="Your name" placeholder="Enter your full name" />
            <TextField name="email" type="email" label="Email address" placeholder="Enter your email address" />
            <TextField name="phone" type="tel" label="Phone number" placeholder="Enter your phone number" />
            <TextField
              multiline
              name="message"
              label="Message"
              placeholder="Ask about availability, tours, or rates..."
              fieldClassName={styles.inquiryMessage}
            />
            <Button type="submit" variant="primary" size="compact">Send request</Button>
          </form>
        )}
        {dialog === 'confirmation' && (
          <Button variant="primary" size="compact" onClick={() => dismiss('Returned to the inquiry entry.')}>
            Back to provider
          </Button>
        )}
      </Dialog>
    </div>
  )
}
