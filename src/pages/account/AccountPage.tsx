import { useState } from 'react'
import { useApp } from '../../app/routing/useApp'
import { AccountForm, type AccountField, type AccountValues } from '../../features/account/components/access/AccountForm'
import { AccountCompletion } from '../../features/account/components/access/AccountCompletion'
import { readAccountSession } from '../../features/account/data/account-session'
import { readDemoAccount, type DemoAccount } from '../../features/account/data/demo-account-storage'
import { getMatchedProviders } from '../../features/programs/data/providers'

const emptyValues: AccountValues = { email: '', password: '', confirmPassword: '' }
const requiredFields = ['email', 'password'] as const
const googleProfile = { name: 'Google demo user', email: 'google-demo@example.test' }

export function AccountPage() {
  const { currentLocation, preferences, navigate, startSession } = useApp()
  const path = currentLocation.accountPath ?? 'direct'
  const mode = currentLocation.accountMode ?? 'signup'
  const guided = path === 'guided'
  const matchCount = guided ? getMatchedProviders().length : undefined
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState<Partial<Record<AccountField, string>>>({})
  const [submitError, setSubmitError] = useState('')

  function signIn(profile: DemoAccount) {
    try {
      startSession(profile)
      navigate(mode === 'signup'
        ? { route: 'account-complete', accountPath: path, origin: null }
        : { route: currentLocation.afterSignIn ?? 'matches', origin: null })
    } catch {
      setSubmitError('Your account could not be accessed in this browser. Try again.')
    }
  }

  function submit(input: AccountValues) {
    const email = input.email.trim().toLowerCase()
    const nextErrors: Partial<Record<AccountField, string>> = {}
    if (!email) nextErrors.email = 'Enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.'
    if (!input.password.trim()) nextErrors.password = 'Enter a password.'
    setErrors(nextErrors)
    setSubmitError('')
    if (Object.keys(nextErrors).length) return
    const existing = readAccountSession() ?? readDemoAccount()
    signIn(existing?.email.toLowerCase() === email ? existing : { email, name: email.split('@')[0] })
  }

  return (
    <AccountForm
      path={path}
      mode={mode}
      values={values}
      onFieldChange={(field, value) => {
        setValues((previous) => ({ ...previous, [field]: value }))
        setErrors((previous) => ({ ...previous, [field]: undefined }))
        setSubmitError('')
      }}
      onSubmit={submit}
      onGoogle={() => signIn(googleProfile)}
      onBack={() => {
        if (guided) navigate({ route: 'onboarding', step: 6, origin: currentLocation.origin?.origin })
        else navigate(currentLocation.afterSignIn && currentLocation.origin
          ? currentLocation.origin : { route: 'guest-home', origin: null })
      }}
      onLogin={() => navigate({ ...currentLocation, accountMode: 'login' })}
      onSkip={() => navigate(guided
        ? { route: 'loading', loadTarget: 'matches', searchZip: preferences.zipCode, origin: null }
        : { route: 'onboarding', step: 1 })}
      matchCount={matchCount}
      showConfirmation={false}
      requiredFields={requiredFields}
      fieldErrors={errors}
      submitError={submitError || undefined}
      noValidate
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
