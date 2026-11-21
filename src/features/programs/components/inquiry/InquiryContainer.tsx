import { useState } from 'react'
import { useApp } from '../../../../app/routing/useApp'
import {
  getProviderById,
  providers,
} from '../../data/providers'
import { saveInquiry } from '../../data/inquiry-storage'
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
  const [error, setError] = useState('')

  const providerId =
    currentLocation.overlayProviderId || currentLocation.providerId || 'primrose'
  const provider = getProviderById(providerId) ?? providers[0]

  const recipient: InquiryRecipient = {
    id: provider.id,
    name: provider.name,
  }

  const [values, setValues] = useState<InquiryValues>(() => ({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    message: '',
  }))

  const handleFieldChange = (
    _recipientId: string,
    field: InquiryField,
    val: string
  ) => {
    setError('')
    setValues((prev) => ({ ...prev, [field]: val }))
  }

  const handleSubmit = (submission: InquirySubmission) => {
    try {
      saveInquiry({
        recipientId: submission.recipient.id,
        name: submission.values.name,
        email: submission.values.email,
        phone: submission.values.phone,
        message: submission.values.message,
        sentAt: new Date().toISOString(),
      })
      setStage('confirmation')
    } catch {
      setError('Your request could not be saved in this browser. Try again.')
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
      submitError={error || undefined}
      onReturn={handleReturn}
      onDismiss={handleDismiss}
      dismissOnOutside={isForm}
      dismissOnEscape={true}
    />
  )
}
