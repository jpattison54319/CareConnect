import { ContextBackLink } from '../../../../design-system/components/context-back-link/ContextBackLink'
import type { InquiryRecipient } from './InquiryForm'

export interface InquiryConfirmationProps {
  recipient: InquiryRecipient
  onReturn: (recipient: InquiryRecipient) => void
}

export function InquiryConfirmation({ recipient, onReturn }: InquiryConfirmationProps) {
  return (
    <ContextBackLink onClick={() => onReturn(recipient)}>Back to provider</ContextBackLink>
  )
}
