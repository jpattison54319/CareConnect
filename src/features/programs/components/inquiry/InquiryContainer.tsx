import { useState } from 'react'
import { useApp } from '../../../../app/routing/useApp'
import {
  getProviderById,
  providers,
} from '../../data/providers'
import {
  clearInquiryDraft,
  getInquiryDraft,
  saveInquiry,
  saveInquiryDraft,
} from '../../data/inquiry-storage'
import {
  InquiryDialog,
  type InquiryDismissal,
} from './InquiryDialog'
import type {
  InquiryField,
  InquiryRecipient,
  InquirySubmission,
  InquiryValues,
} from './InquiryForm'

export function InquiryContainer() {
  const { user, currentLocation, closeOverlay } = useApp()
  const [stage, setStage] = useState<'form' | 'confirmation'>('form')
  const [submitError, setSubmitError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<InquiryField, string>>>({})

  const providerId =
    currentLocation.overlayProviderId || currentLocation.providerId || 'primrose'
  const provider = getProviderById(providerId) ?? providers[0]

  const recipient: InquiryRecipient = {
    id: provider.id,
    name: provider.name,
  }

  const [values, setValues] = useState<InquiryValues>(() => {
    const draft = getInquiryDraft(provider.id)
    if (draft) return draft
    return {
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      message: '',
    }
  })

  const handleFieldChange = (
    _recipientId: string,
    field: InquiryField,
    val: string
  ) => {
    setSubmitError('')
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }))
    const next = { ...values, [field]: val }
    setValues(next)
    saveInquiryDraft(provider.id, next)
  }

  const validate = (): boolean => {
    const errors: Partial<Record<InquiryField, string>> = {}
    if (!values.name.trim()) {
      errors.name = 'Please enter your name.'
    }
    if (!values.email.trim()) {
      errors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }
    if (!values.message.trim()) {
      errors.message = 'Please enter a message.'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (submission: InquirySubmission) => {
    if (!validate()) {
      return
    }

    try {
      saveInquiry({
        recipientId: submission.recipient.id,
        name: submission.values.name.trim(),
        email: submission.values.email.trim(),
        phone: submission.values.phone.trim(),
        message: submission.values.message.trim(),
        sentAt: new Date().toISOString(),
      })
      clearInquiryDraft(submission.recipient.id)
      setStage('confirmation')
    } catch {
      setSubmitError('Your request could not be saved in this browser. Try again.')
    }
  }

  const handleDismiss = (dismissal: InquiryDismissal) => {
    if (stage === 'form') {
      closeOverlay()
    } else {
      // In confirmation: reason can be 'close-button' (X) or 'escape'
      if (dismissal.reason !== 'outside') {
        closeOverlay()
      }
    }
  }

  const handleReturn = () => {
    closeOverlay()
  }

  const isForm = stage === 'form'

  return (
    <InquiryDialog
      open={true}
      stage={stage}
      recipient={recipient}
      values={values}
      onFieldChange={handleFieldChange}
      onSubmit={handleSubmit}
      requiredFields={['name', 'email', 'message']}
      fieldErrors={fieldErrors}
      noValidate
      submitError={submitError || undefined}
      onReturn={handleReturn}
      onDismiss={handleDismiss}
      dismissOnOutside={isForm}
      dismissOnEscape={true}
    />
  )
}
