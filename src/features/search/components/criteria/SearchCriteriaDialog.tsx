import { Dialog, type DialogCloseReason } from '../../../../design-system/components/dialog/Dialog'
import { SearchCriteriaForm, type CriteriaOverlayContext, type SearchCriteriaFormProps } from './SearchCriteriaForm'

export type SearchCriteriaDialogProps = SearchCriteriaFormProps<CriteriaOverlayContext> & {
  open: boolean
  onDismiss: (reason: DialogCloseReason, context: CriteriaOverlayContext) => void
  dismissOnOutside?: boolean
  dismissOnEscape?: boolean
}

export function SearchCriteriaDialog({
  open,
  onDismiss,
  dismissOnOutside,
  dismissOnEscape,
  ...form
}: SearchCriteriaDialogProps) {
  return (
    <Dialog
      open={open}
      variant="search"
      title="Search"
      description="Refine your childcare criteria to find the best fit."
      onClose={(reason) => onDismiss(reason, form.context)}
      dismissOnOutside={dismissOnOutside}
      dismissOnEscape={dismissOnEscape}
    >
      <SearchCriteriaForm {...form} />
    </Dialog>
  )
}
