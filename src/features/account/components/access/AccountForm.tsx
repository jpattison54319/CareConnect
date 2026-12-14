import { ContextBackLink } from '../../../../design-system/components/context-back-link/ContextBackLink'
import { useEffect, useId, useRef, type FormEvent } from 'react'
import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { TextField } from '../../../../design-system/components/text-field/TextField'
import { GuidedMatchNotice } from './GuidedMatchNotice'
import styles from './AccountForm.module.css'

export type AccountPath = 'direct' | 'guided'
export type AccountMode = 'signup' | 'login'

export interface AccountValues {
  email: string
  password: string
  confirmPassword: string
}

export type AccountField = keyof AccountValues

export interface AccountFormProps {
  path: AccountPath
  mode: AccountMode
  values: AccountValues
  onFieldChange: (field: AccountField, value: string) => void
  onSubmit: (values: AccountValues) => void
  onBack: () => void
  onLogin?: () => void
  onSkip?: () => void
  onGoogle?: () => void
  matchCount?: number
  showConfirmation?: boolean
  requiredFields?: readonly AccountField[]
  fieldErrors?: Partial<Record<AccountField, string>>
  submitError?: string
  noValidate?: boolean
  pending?: boolean
  className?: string
}

const fieldSpecs = {
  email: { label: 'Email address', placeholder: 'Enter your email', type: 'email' },
  password: { label: 'Password', placeholder: 'Create a password', type: 'password' },
  confirmPassword: { label: 'Confirm password', placeholder: 'Confirm password', type: 'password' },
} as const

const signupFields = ['email', 'password', 'confirmPassword'] as const
const loginFields = ['email', 'password'] as const

export function AccountForm({
  path,
  mode,
  values,
  onFieldChange,
  onSubmit,
  onBack,
  onLogin,
  onSkip,
  onGoogle,
  matchCount,
  showConfirmation = true,
  requiredFields,
  fieldErrors,
  submitError,
  noValidate,
  pending,
  className = '',
}: AccountFormProps) {
  const id = useId()
  const signup = mode === 'signup'
  const guidedCount = path === 'guided' ? matchCount : undefined
  const fields = signup && showConfirmation ? signupFields : loginFields
  const form = useRef<HTMLFormElement>(null)
  const focusInvalid = useRef(false)
  const invalidField = fields.find((field) => fieldErrors?.[field])

  useEffect(() => {
    if (!focusInvalid.current) return
    focusInvalid.current = false
    const input = invalidField ? form.current?.elements.namedItem(invalidField) : null
    if (input instanceof HTMLElement) input.focus()
  }, [fieldErrors, invalidField])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    focusInvalid.current = true
    onSubmit(values)
  }

  return (
    <section className={`${styles.stage} ${className}`} data-path={path} data-mode={mode} data-notice={guidedCount != null}>
      <ContextBackLink className={styles.back} onClick={onBack}>Back</ContextBackLink>
      {guidedCount != null && <GuidedMatchNotice count={guidedCount} className={styles.notice} />}
      <div className={styles.intro}>
        <Text as="h1" variant="heading-1" tone="inherit" id={id}>
          {signup ? 'What’s your email?' : 'Welcome back! Sign in.'}
        </Text>
        {signup && (
          <Text as="p" variant="body-s" tone="inherit">
            Almost there! See the providers who meet your criteria..
          </Text>
        )}
      </div>
      <form ref={form} className={styles.panel} aria-labelledby={id} aria-busy={pending || undefined} noValidate={noValidate} onSubmit={submit}>
        <Button variant="primary" onClick={onGoogle} disabled={pending || !onGoogle}>
          {signup ? 'Continue with Google' : 'Sign in with Google'}
        </Button>
        <div className={styles.divider}><span>or</span></div>
        {fields.map((field) => {
          const autoComplete = field === 'email' ? 'email' : signup ? 'new-password' : 'current-password'
          const error = fieldErrors?.[field]
          return (
            <TextField
              key={field}
              name={field}
              {...fieldSpecs[field]}
              autoComplete={autoComplete}
              value={values[field]}
              onChange={(event) => onFieldChange(field, event.target.value)}
              required={requiredFields?.includes(field)}
              description={error}
              aria-invalid={error ? true : undefined}
            />
          )
        })}
        <Button variant="primary" type="submit" disabled={pending}>
          {signup ? 'Create account' : 'Sign in'}
        </Button>
        {submitError && <Text as="p" variant="body-s" role="alert" className={styles.error}>{submitError}</Text>}
        {signup && onLogin && (
          <Text as="p" variant="body-s" tone="inherit" className={styles.accountLink}>
            Already have an account? <button type="button" onClick={onLogin}>Log in</button>.
          </Text>
        )}
        {signup && onSkip && (
          <div className={styles.skip}>
            <button type="button" onClick={onSkip}>Skip sign up</button>
          </div>
        )}
      </form>
    </section>
  )
}
