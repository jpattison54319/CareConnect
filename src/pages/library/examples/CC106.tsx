import { useState } from 'react'
import { Button } from '../../../design-system/components/button/Button'
import { Text } from '../../../design-system/components/text/Text'
import { AccountCompletion } from '../../../features/account/components/access/AccountCompletion'
import {
  AccountForm,
  type AccountField,
  type AccountValues,
} from '../../../features/account/components/access/AccountForm'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import { InquiryDialog, type InquiryDismissal } from '../../../features/programs/components/inquiry/InquiryDialog'
import type {
  InquiryField,
  InquiryRecipient,
  InquirySubmission,
  InquiryValues,
} from '../../../features/programs/components/inquiry/InquiryForm'
import { libraryProviders } from '../providers'
import styles from './CC106.module.css'

const views = [
  ['direct-signup', 'Direct sign-up'],
  ['direct-login', 'Direct sign-in'],
  ['direct-complete', 'Direct completion'],
  ['guided-signup', 'Guided sign-up'],
  ['guided-login', 'Guided sign-in'],
  ['guided-complete', 'Guided completion'],
  ['inquiry', 'Provider inquiries'],
] as const
type View = (typeof views)[number][0]

const blankAccount: AccountValues = { email: '', password: '', confirmPassword: '' }
const blankInquiry: InquiryValues = { name: '', email: '', phone: '', message: '' }
const signupRequired: readonly AccountField[] = ['email', 'password', 'confirmPassword']
const loginRequired: readonly AccountField[] = ['email', 'password']
const inquiryRequired: readonly InquiryField[] = ['name', 'email', 'phone', 'message']

type ActiveInquiry = { recipient: InquiryRecipient; stage: 'form' | 'confirmation' }

export default function CC106() {
  const params = new URLSearchParams(window.location.search)
  const canvas = params.has('canvas')
  const startView = views.find(([id]) => id === params.get('view'))?.[0] ?? 'direct-signup'
  const count = Number(params.get('count') ?? 78)
  const matchCount = Number.isInteger(count) && count >= 0 ? count : 78
  const [view, setView] = useState<View>(startView)
  const [values, setValues] = useState(blankAccount)
  const [confirmError, setConfirmError] = useState<string>()
  const [profileOpen, setProfileOpen] = useState(false)
  const [destination, setDestination] = useState<string>()
  const [status, setStatus] = useState('')
  const [inquiry, setInquiry] = useState<ActiveInquiry | null>(null)
  const [drafts, setDrafts] = useState<Partial<Record<string, InquiryValues>>>({})
  const guided = view.startsWith('guided-')
  const login = view.endsWith('-login')
  const completion = view.endsWith('-complete')
  const member = view === 'direct-complete'
  const requests = view === 'inquiry'
  const path = guided ? 'guided' : 'direct'

  const link = (target: View) => `?view=${target}${canvas ? '&canvas' : ''}`

  function changeView(next: View) {
    setValues((previous) => ({ ...blankAccount, email: previous.email }))
    setConfirmError(undefined)
    setStatus('')
    setDestination(undefined)
    setView(next)
    window.scrollTo(0, 0)
  }

  function showDestination(name: string) {
    setDestination(name)
    setStatus('')
    window.scrollTo(0, 0)
  }

  function submitAccount(account: AccountValues) {
    if (!login && account.password !== account.confirmPassword) {
      setConfirmError('Passwords must match.')
      return
    }

    if (login) {
      setValues(blankAccount)
      showDestination('My matches')
    } else {
      changeView(guided ? 'guided-complete' : 'direct-complete')
      setValues(blankAccount)
    }
  }

  function updateDraft(recipientId: string, field: InquiryField, value: string) {
    setDrafts((current) => ({
      ...current,
      [recipientId]: { ...(current[recipientId] ?? blankInquiry), [field]: value },
    }))
  }

  function confirmInquiry({ recipient }: InquirySubmission) {
    setDrafts((current) => ({ ...current, [recipient.id]: undefined }))
    setInquiry({ recipient, stage: 'confirmation' })
  }

  function dismissInquiry({ recipient, stage, reason }: InquiryDismissal) {
    setInquiry(null)
    setStatus(`Closed the ${stage === 'form' ? 'inquiry' : 'confirmation'} for ${recipient.name}${reason === 'outside' ? ' by clicking outside' : ''}.`)
  }

  function returnToProvider(recipient: InquiryRecipient) {
    setInquiry(null)
    setStatus(`Returned to ${recipient.name}.`)
  }

  return (
    <div className={`${styles.story} ${canvas ? styles.canvas : ''}`}>
      <nav className={styles.views} aria-label="Account and inquiry examples">
        {views.map(([id, label]) => (
          <a href={link(id)} key={id} aria-current={view === id ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
      <div className={styles.preview}>
        <SiteHeader
          variant={member ? 'member' : 'guest-light'}
          className={guided ? styles.guidedHeader : undefined}
          homeHref="/components/CC-103?canvas"
          items={member ? [
            { id: 'matches', label: 'My matches', href: '/components/CC-107?canvas' },
            { id: 'board', label: 'My board', href: '/components/CC-111?canvas' },
            { id: 'find', label: 'Find childcare', href: '/components/CC-103?canvas&view=member' },
          ] : []}
          activeId={member ? 'find' : undefined}
          profile={member ? {
            displayName: 'James P',
            open: profileOpen,
            onOpenChange: setProfileOpen,
            onLogout: () => changeView('direct-login'),
          } : undefined}
          onLogin={guided || requests ? undefined : () => changeView('direct-login')}
          onJoin={guided || requests ? undefined : () => changeView('direct-signup')}
        />
        {requests ? (
          <section className={styles.requests}>
            <Text as="h1" variant="heading-1">Provider inquiries</Text>
            <ul>
              {libraryProviders.map((recipient) => (
                <li key={recipient.id}>
                  <Text as="h2" variant="heading-3">{recipient.name}</Text>
                  <Button
                    variant="primary"
                    aria-label={`Request info from ${recipient.name}`}
                    onClick={() => {
                      setStatus('')
                      setInquiry({ recipient, stage: 'form' })
                    }}
                  >
                    Request info
                  </Button>
                </li>
              ))}
            </ul>
          </section>
        ) : destination ? (
          <section className={styles.destination}>
            <Text as="h1" variant="heading-1">{destination}</Text>
            <Button onClick={() => changeView(guided ? 'guided-signup' : 'direct-signup')}>Return to account examples</Button>
          </section>
        ) : completion ? (
          <AccountCompletion
            path={path}
            matchCount={matchCount}
            onContinue={() => showDestination(guided ? 'My matches' : 'Care preferences')}
          />
        ) : (
          <AccountForm
            path={path}
            mode={login ? 'login' : 'signup'}
            values={values}
            onFieldChange={(field, value) => {
              setValues((current) => ({ ...current, [field]: value }))
              if (field !== 'email') setConfirmError(undefined)
            }}
            onSubmit={submitAccount}
            onBack={() => showDestination(guided ? 'Care priorities' : 'Guest home')}
            onLogin={() => changeView(guided ? 'guided-login' : 'direct-login')}
            onSkip={() => showDestination(guided ? 'Search Results' : 'No account needed.')}
            onGoogle={() => setStatus('Google sign-in is unavailable in this prototype.')}
            matchCount={matchCount}
            requiredFields={login ? loginRequired : signupRequired}
            fieldErrors={confirmError ? { confirmPassword: confirmError } : undefined}
          />
        )}
        <output className={styles.status}>{status}</output>
      </div>

      {inquiry && (inquiry.stage === 'form' ? (
        <InquiryDialog
          open
          stage="form"
          recipient={inquiry.recipient}
          values={drafts[inquiry.recipient.id] ?? blankInquiry}
          onFieldChange={updateDraft}
          onSubmit={confirmInquiry}
          onDismiss={dismissInquiry}
          requiredFields={inquiryRequired}
        />
      ) : (
        <InquiryDialog
          open
          stage="confirmation"
          recipient={inquiry.recipient}
          onReturn={returnToProvider}
          onDismiss={dismissInquiry}
        />
      ))}
    </div>
  )
}
