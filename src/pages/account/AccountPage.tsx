import { useEffect, useRef, useState } from 'react'
import { useApp } from '../../app/routing/useApp'
import { AccountForm, type AccountValues } from '../../features/account/components/access/AccountForm'
import { AccountCompletion } from '../../features/account/components/access/AccountCompletion'
import { authenticateLocalAccount, registerLocalAccount } from '../../features/account/data/local-credentials'
import { getMatchedProviders } from '../../features/programs/data/providers'

const emptyValues: AccountValues = { email: '', password: '', confirmPassword: '' }
const signupFields = ['email', 'password', 'confirmPassword'] as const
const loginFields = ['email', 'password'] as const

export function AccountPage() {
  const { currentLocation, preferences, navigate, startSession } = useApp()
  const path = currentLocation.accountPath ?? 'direct'
  const mode = currentLocation.accountMode ?? 'signup'
  const guided = path === 'guided'
  const matchCount = guided ? getMatchedProviders().length : undefined
  const [values, setValues] = useState(emptyValues)
  const [error, setError] = useState('')
  const [confirmationError, setConfirmationError] = useState('')
  const [pending, setPending] = useState(false)
  const request = useRef<AbortController | null>(null)

  useEffect(() => () => request.current?.abort(), [])

  async function submit(input: AccountValues) {
    if (request.current) return
    setError('')
    setConfirmationError('')
    if (mode === 'signup' && input.password !== input.confirmPassword) {
      setConfirmationError('Passwords must match.')
      return
    }
    const activeRequest = new AbortController()
    request.current = activeRequest
    setPending(true)
    try {
      const account = mode === 'signup'
        ? await registerLocalAccount(input.email, input.password, activeRequest.signal)
        : await authenticateLocalAccount(input.email, input.password)
      if (activeRequest.signal.aborted) return
      if (!account) {
        setError(mode === 'signup' ? 'An account with this email already exists. Log in to continue.' : 'The email or password is incorrect.')
        return
      }
      startSession(account, guided)
      if (mode === 'signup') {
        navigate({ route: 'account-complete', accountPath: path, origin: null })
      } else {
        navigate({ route: currentLocation.afterSignIn ?? 'matches', origin: null })
      }
    } catch {
      if (!activeRequest.signal.aborted) setError('Your account could not be accessed in this browser. Try again.')
    } finally {
      request.current = null
      if (!activeRequest.signal.aborted) setPending(false)
    }
  }

  return (
    <AccountForm
      path={path}
      mode={mode}
      values={values}
      onFieldChange={(field, value) => {
        setValues((previous) => ({ ...previous, [field]: value }))
        setError('')
        if (field !== 'email') setConfirmationError('')
      }}
      onSubmit={(input) => { void submit(input) }}
      onBack={() => {
        if (guided) navigate({ route: 'onboarding', step: 6, origin: currentLocation.origin?.origin })
        else navigate(currentLocation.afterSignIn && currentLocation.origin
          ? currentLocation.origin : { route: 'guest-home', origin: null })
      }}
      onLogin={() => navigate({ ...currentLocation, accountMode: 'login' })}
      onSkip={() => navigate(guided
        ? { route: 'map', searchZip: preferences.zipCode, radius: preferences.radius, origin: null }
        : { route: 'guest-search' })}
      matchCount={matchCount}
      pending={pending}
      requiredFields={mode === 'signup' ? signupFields : loginFields}
      fieldErrors={confirmationError ? { confirmPassword: confirmationError } : undefined}
      submitError={error || undefined}
    />
  )
}

export function AccountCompletionPage() {
  const { currentLocation, navigate } = useApp()
  const path = currentLocation.accountPath ?? 'direct'
  return (
    <AccountCompletion
      path={path}
      matchCount={path === 'guided' ? getMatchedProviders().length : undefined}
      onContinue={() => navigate(path === 'guided'
        ? { route: 'loading', loadTarget: 'matches', origin: null }
        : { route: 'onboarding', step: 1, origin: null })}
    />
  )
}
