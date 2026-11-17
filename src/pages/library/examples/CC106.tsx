import { useState } from 'react'
import { Button } from '../../../design-system/components/button/Button'
import type { DialogCloseReason } from '../../../design-system/components/dialog/Dialog'
import { AccountCompletion } from '../../../features/account/components/access/AccountCompletion'
import {
  AccountForm,
  type AccountField,
  type AccountMode,
  type AccountPath,
  type AccountValues,
} from '../../../features/account/components/access/AccountForm'
import { GuidedMatchNotice } from '../../../features/account/components/access/GuidedMatchNotice'
import { InquiryDialog, type InquiryDismissal } from '../../../features/programs/components/inquiry/InquiryDialog'
import type {
  InquiryField,
  InquiryRecipient,
  InquiryValues,
} from '../../../features/programs/components/inquiry/InquiryForm'
import { libraryProviders } from '../providers'
import styles from './CC106.module.css'

const views = [
  ['direct-signup', 'AccountForm · Direct sign-up'],
  ['direct-login', 'AccountForm · Direct sign-in'],
  ['direct-complete', 'AccountCompletion · Direct'],
  ['guided-signup', 'AccountForm · Guided sign-up'],
  ['guided-login', 'AccountForm · Guided sign-in'],
  ['guided-complete', 'AccountCompletion · Guided'],
  ['notice', 'GuidedMatchNotice'],
  ['inquiry', 'InquiryDialog · Form'],
  ['inquiry-confirmation', 'InquiryDialog · Confirmation'],
] as const
type View = (typeof views)[number][0]

const blankAccount: AccountValues = { email: '', password: '', confirmPassword: '' }
const blankInquiry: InquiryValues = { name: '', email: '', phone: '', message: '' }
const signupRequired: readonly AccountField[] = ['email', 'password', 'confirmPassword']
const loginRequired: readonly AccountField[] = ['email', 'password']
const inquiryRequired: readonly InquiryField[] = ['name', 'email', 'phone', 'message']

const dismissalLabels: Record<DialogCloseReason, string> = {
  closeButton: 'with X',
  escape: 'with Escape',
  outside: 'by clicking outside',
}

function AccountExample({ path, mode, count }: {
  path: AccountPath
  mode: AccountMode | 'completion'
  count: number
}) {
  const [values, setValues] = useState(blankAccount)
  const [confirmError, setConfirmError] = useState<string>()
  const [status, setStatus] = useState('')
  const login = mode === 'login'

  function submitAccount(account: AccountValues) {
    if (!login && account.password !== account.confirmPassword) {
      setConfirmError('Passwords must match.')
      setStatus('')
      return
    }
    setValues({ ...blankAccount, email: account.email })
    setStatus(login ? 'Sign-in form submitted.' : 'Sign-up form submitted.')
  }

  return (
    <div className={styles.specimen}>
      {mode === 'completion' ? (
        <AccountCompletion
          className={styles.account}
          path={path}
          matchCount={count}
          onContinue={() => setStatus(path === 'guided' ? 'View your matches selected.' : 'Find caregivers near you selected.')}
        />
      ) : (
        <AccountForm
          className={styles.account}
          path={path}
          mode={mode}
          matchCount={count}
          values={values}
          onFieldChange={(field, value) => {
            setValues(current => ({ ...current, [field]: value }))
            if (field !== 'email') setConfirmError(undefined)
          }}
          onSubmit={submitAccount}
          onBack={() => setStatus('Back selected.')}
          onLogin={() => setStatus('Log in selected.')}
          onSkip={() => setStatus('Skip sign up selected.')}
          onGoogle={() => setStatus('Google sign-in selected.')}
          requiredFields={login ? loginRequired : signupRequired}
          fieldErrors={confirmError ? { confirmPassword: confirmError } : undefined}
        />
      )}
      <output className={styles.status}>{status}</output>
    </div>
  )
}

function InquiryExample({ confirmation, recipient }: { confirmation: boolean; recipient: InquiryRecipient }) {
  const [open, setOpen] = useState(false)
  const [drafts, setDrafts] = useState<Partial<Record<string, InquiryValues>>>({})
  const [status, setStatus] = useState('')

  function finish(message: string) {
    setOpen(false)
    setStatus(message)
  }

  function dismiss({ recipient, stage, reason }: InquiryDismissal) {
    const name = stage === 'form' ? 'inquiry' : 'confirmation'
    finish(`Closed the ${name} for ${recipient.name} ${dismissalLabels[reason]}.`)
  }

  function updateDraft(recipientId: string, field: InquiryField, value: string) {
    setDrafts(current => ({
      ...current,
      [recipientId]: { ...(current[recipientId] ?? blankInquiry), [field]: value },
    }))
  }

  return (
    <div className={styles.launcher}>
      <Button variant="primary" onClick={() => {
        setStatus('')
        setOpen(true)
      }}>
        {confirmation ? 'Open confirmation' : 'Request info'}
      </Button>
      <output className={styles.status}>{status}</output>
      {confirmation ? (
        <InquiryDialog
          open={open}
          stage="confirmation"
          recipient={recipient}
          onReturn={selected => finish(`Back to provider selected for ${selected.name}.`)}
          onDismiss={dismiss}
        />
      ) : (
        <InquiryDialog
          open={open}
          stage="form"
          recipient={recipient}
          values={drafts[recipient.id] ?? blankInquiry}
          onFieldChange={updateDraft}
          onSubmit={({ recipient: selected }) => {
            setDrafts(current => ({ ...current, [selected.id]: undefined }))
            finish(`Inquiry form submitted for ${selected.name}.`)
          }}
          onDismiss={dismiss}
          requiredFields={inquiryRequired}
        />
      )}
    </div>
  )
}

export default function CC106() {
  const params = new URLSearchParams(window.location.search)
  const [view, setView] = useState<View>(() => views.find(([id]) => id === params.get('view'))?.[0] ?? 'direct-signup')
  const [countInput, setCountInput] = useState(() => params.get('count') ?? '78')
  const [recipientId, setRecipientId] = useState(() => params.get('recipient') ?? libraryProviders[0].id)
  const count = countInput === '' ? 78 : Number(countInput)
  const matchCount = Number.isSafeInteger(count) && count >= 0 ? count : 78
  const recipient = libraryProviders.find(provider => provider.id === recipientId) ?? libraryProviders[0]
  const guided = view.startsWith('guided-')
  const inquiry = view === 'inquiry' || view === 'inquiry-confirmation'
  const mode = view.endsWith('-complete') ? 'completion' : view.endsWith('-login') ? 'login' : 'signup'

  function updateParam(key: 'view' | 'count' | 'recipient', value: string) {
    const url = new URL(window.location.href)
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
    window.history.replaceState(null, '', url)
  }

  return (
    <div>
      <div className={styles.controls}>
        <label htmlFor="cc106-view">Specimen</label>
        <select id="cc106-view" value={view} onChange={event => {
          const next = event.currentTarget.value as View
          updateParam('view', next)
          setView(next)
        }}>
          {views.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
        {(guided || view === 'notice') && (
          <div className={styles.setting}>
            <label htmlFor="cc106-count">Caregiver count</label>
            <input
              id="cc106-count"
              type="number"
              min={0}
              step={1}
              value={countInput}
              onChange={event => {
                const input = event.currentTarget
                setCountInput(input.value)
                if (input.validity.valid) updateParam('count', input.value)
              }}
            />
          </div>
        )}
        {inquiry && (
          <div className={styles.setting}>
            <label htmlFor="cc106-recipient">Provider</label>
            <select id="cc106-recipient" value={recipient.id} onChange={event => {
              const next = event.currentTarget.value
              updateParam('recipient', next)
              setRecipientId(next)
            }}>
              {libraryProviders.map(provider => <option key={provider.id} value={provider.id}>{provider.name}</option>)}
            </select>
          </div>
        )}
      </div>

      {inquiry ? (
        <InquiryExample key={view} confirmation={view === 'inquiry-confirmation'} recipient={recipient} />
      ) : view === 'notice' ? (
        <div className={styles.notice}><GuidedMatchNotice count={matchCount} /></div>
      ) : (
        <AccountExample key={view} path={guided ? 'guided' : 'direct'} mode={mode} count={matchCount} />
      )}
    </div>
  )
}
