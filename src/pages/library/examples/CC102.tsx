import { useState } from 'react'
import { Button, IconButton, type ButtonVariant } from '../../../design-system/components/button/Button'
import { ContextBackLink } from '../../../design-system/components/context-back-link/ContextBackLink'
import type { DialogCloseReason } from '../../../design-system/components/dialog/Dialog'
import { TabGroup, type TabItem } from '../../../design-system/components/tabs/Tabs'
import { SearchCriteriaDialog } from '../../../features/search/components/criteria/SearchCriteriaDialog'
import { createCriteriaExampleValues, criteriaExampleOptions } from '../criteria-demo'
import { ExampleInquiryDialog } from '../ExampleInquiryDialog'
import { libraryProviders } from '../providers'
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
  const [dialog, setDialog] = useState<'search' | 'inquiry' | null>(null)
  const [criteria, setCriteria] = useState(createCriteriaExampleValues)
  const [dialogStatus, setDialogStatus] = useState('')

  function dismiss(message: string) {
    setDialog(null)
    setDialogStatus(message)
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

      <SearchCriteriaDialog
        open={dialog === 'search'}
        context="guest"
        values={criteria}
        options={criteriaExampleOptions}
        onFieldChange={(field, value) => setCriteria(previous => ({ ...previous, [field]: value }))}
        onSubmit={() => dismiss('Search submitted.')}
        onBack={() => dismiss('Returned to the search entry.')}
        onDismiss={reason => dismiss(closeMessages[reason])}
      />
      {dialog === 'inquiry' && (
        <ExampleInquiryDialog
          recipient={libraryProviders[0]}
          onDismiss={reason => dismiss(closeMessages[reason])}
          onReturn={() => dismiss('Returned to the inquiry entry.')}
        />
      )}
    </div>
  )
}
