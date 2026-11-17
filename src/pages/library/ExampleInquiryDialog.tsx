import { useState } from 'react'
import type { DialogCloseReason } from '../../design-system/components/dialog/Dialog'
import { InquiryDialog } from '../../features/programs/components/inquiry/InquiryDialog'
import type { InquiryRecipient, InquiryValues } from '../../features/programs/components/inquiry/InquiryForm'

type ExampleInquiryDialogProps = {
  recipient: InquiryRecipient
  onDismiss: (reason: DialogCloseReason) => void
  onReturn: () => void
}

export function ExampleInquiryDialog({ recipient, onDismiss, onReturn }: ExampleInquiryDialogProps) {
  const [sent, setSent] = useState(false)
  const [values, setValues] = useState<InquiryValues>({ name: '', email: '', phone: '', message: '' })
  const stage = sent
    ? { stage: 'confirmation' as const, onReturn }
    : {
        stage: 'form' as const,
        values,
        onFieldChange: (_id: string, field: keyof InquiryValues, value: string) =>
          setValues(previous => ({ ...previous, [field]: value })),
        onSubmit: () => setSent(true),
      }
  return <InquiryDialog open recipient={recipient} {...stage} onDismiss={({ reason }) => onDismiss(reason)} />
}
