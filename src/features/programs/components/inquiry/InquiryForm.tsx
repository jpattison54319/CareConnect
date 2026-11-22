import { useEffect, useRef, type FormEvent } from 'react'
import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { TextField } from '../../../../design-system/components/text-field/TextField'
import styles from './InquiryForm.module.css'

export interface InquiryRecipient {
  id: string
  name: string
}

export interface InquiryValues {
  name: string
  email: string
  phone: string
  message: string
}

export type InquiryField = keyof InquiryValues

export interface InquirySubmission {
  recipient: InquiryRecipient
  values: InquiryValues
}

export interface InquiryFormProps {
  recipient: InquiryRecipient
  values: InquiryValues
  onFieldChange: (recipientId: string, field: InquiryField, value: string) => void
  onSubmit: (submission: InquirySubmission) => void
  requiredFields?: readonly InquiryField[]
  fieldErrors?: Partial<Record<InquiryField, string>>
  submitError?: string
  noValidate?: boolean
  pending?: boolean
}

const contactFields = [
  { name: 'name', label: 'Your name', placeholder: 'Enter your full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email address', placeholder: 'Enter your email address', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone number', placeholder: 'Enter your phone number', type: 'tel', autoComplete: 'tel' },
] as const

export function InquiryForm({
  recipient,
  values,
  onFieldChange,
  onSubmit,
  requiredFields,
  fieldErrors,
  submitError,
  noValidate,
  pending,
}: InquiryFormProps) {
  const form = useRef<HTMLFormElement>(null)
  const focusInvalid = useRef(false)
  useEffect(() => {
    if (!focusInvalid.current) return
    focusInvalid.current = false
    const first = Object.keys(fieldErrors ?? {}).find((field) => fieldErrors?.[field as InquiryField])
    const input = first ? form.current?.elements.namedItem(first) : null
    if (input instanceof HTMLElement) input.focus()
  }, [fieldErrors])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    focusInvalid.current = true
    onSubmit({ recipient, values })
  }

  return (
    <form ref={form} className={styles.form} aria-busy={pending || undefined} noValidate={noValidate} onSubmit={submit}>
      {contactFields.map((field) => {
        const error = fieldErrors?.[field.name]
        return (
          <TextField
            key={field.name}
            {...field}
            value={values[field.name]}
            onChange={(event) => onFieldChange(recipient.id, field.name, event.target.value)}
            required={requiredFields?.includes(field.name)}
            description={error}
            aria-invalid={error ? true : undefined}
          />
        )
      })}
      <TextField
        multiline
        name="message"
        label="Message"
        value={values.message}
        onChange={(event) => onFieldChange(recipient.id, 'message', event.target.value)}
        placeholder="Ask about availability, tours, or rates..."
        fieldClassName={styles.message}
        required={requiredFields?.includes('message')}
        description={fieldErrors?.message}
        aria-invalid={fieldErrors?.message ? true : undefined}
      />
      <Button variant="primary" size="compact" type="submit" disabled={pending}>Send request</Button>
      {submitError && <Text as="p" variant="body-s" role="alert" className={styles.error}>{submitError}</Text>}
    </form>
  )
}
