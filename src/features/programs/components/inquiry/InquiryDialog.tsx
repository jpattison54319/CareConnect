import { Dialog, type DialogCloseReason } from '../../../../design-system/components/dialog/Dialog'
import { InquiryConfirmation, type InquiryConfirmationProps } from './InquiryConfirmation'
import { InquiryForm, type InquiryFormProps, type InquiryRecipient } from './InquiryForm'

type InquiryStage = 'form' | 'confirmation'

export interface InquiryDismissal {
  recipient: InquiryRecipient
  stage: InquiryStage
  reason: DialogCloseReason
}

export type InquiryDialogProps = {
  open: boolean
  onDismiss: (dismissal: InquiryDismissal) => void
  dismissOnOutside?: boolean
  dismissOnEscape?: boolean
  className?: string
} & (
  | ({ stage: 'form' } & InquiryFormProps)
  | ({ stage: 'confirmation' } & InquiryConfirmationProps)
)

/* Inquiry and confirmation share one modal so changing stage retains the original focus return target. */
export function InquiryDialog(props: InquiryDialogProps) {
  const { open, onDismiss, stage, recipient, dismissOnOutside, dismissOnEscape, className } = props
  const form = stage === 'form'

  return (
    <Dialog
      open={open}
      variant={form ? 'inquiry' : 'confirmation'}
      title={form ? 'Request info' : 'Request sent!'}
      description={form
        ? `Ask ${recipient.name} about openings, tours, or tuition.`
        : `${recipient.name} has received your message and will reach out to you soon.`}
      onClose={(reason) => onDismiss({ recipient, stage, reason })}
      dismissOnOutside={dismissOnOutside}
      dismissOnEscape={dismissOnEscape}
      className={className}
    >
      {props.stage === 'form' ? (
        <InquiryForm {...props} />
      ) : (
        <InquiryConfirmation recipient={recipient} onReturn={props.onReturn} />
      )}
    </Dialog>
  )
}
