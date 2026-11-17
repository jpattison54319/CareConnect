import { Button } from '../../../../design-system/components/button/Button'
import type { InquiryRecipient } from './InquiryForm'

export interface InquiryConfirmationProps {
  recipient: InquiryRecipient
  onReturn: (recipient: InquiryRecipient) => void
}

export function InquiryConfirmation({ recipient, onReturn }: InquiryConfirmationProps) {
  return (
    <Button variant="primary" size="compact" onClick={() => onReturn(recipient)}>Back to provider</Button>
  )
}
